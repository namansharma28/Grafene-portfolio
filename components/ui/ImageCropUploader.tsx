"use client";

import React, { useEffect, useRef, useState } from "react";
import { Loader2, X, ZoomIn, ZoomOut, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface ImageCropUploaderProps {
  /** Fixed aspect ratio (width / height), e.g. 1 for square, 16/9 for banner */
  aspectRatio: number;
  /** Render circular mask guide (visual only; output remains rectangular at aspectRatio) */
  circularCrop?: boolean;
  /** Maximum output width in pixels */
  maxOutputWidth?: number;
  /** Modal title */
  title?: string;
  /** Accepted file types */
  accept?: string;
  /** Called with the cropped File; modal closes once the promise resolves */
  onUpload: (file: File) => Promise<void> | void;
  /** Trigger element (clicked to open file picker) */
  children: React.ReactNode;
}

const FRAME_MAX_W = 320;
const FRAME_MAX_H = 280;

export const ImageCropUploader: React.FC<ImageCropUploaderProps> = ({
  aspectRatio,
  circularCrop = false,
  maxOutputWidth = 800,
  title = "Crop Image",
  accept = "image/jpeg,image/png,image/webp,image/gif",
  onUpload,
  children,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({ w: 1, h: 1 });
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; ox: number; oy: number }>({
    x: 0,
    y: 0,
    ox: 0,
    oy: 0,
  });
  const [isUploading, setIsUploading] = useState(false);

  // Compute fixed crop frame dimensions inside modal
  const frameW =
    aspectRatio >= 1
      ? FRAME_MAX_W
      : Math.round(FRAME_MAX_H * aspectRatio);
  const frameH =
    aspectRatio >= 1
      ? Math.round(FRAME_MAX_W / aspectRatio)
      : FRAME_MAX_H;

  useEffect(() => {
    return () => {
      if (imageSrc) URL.revokeObjectURL(imageSrc);
    };
  }, [imageSrc]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (imageSrc) URL.revokeObjectURL(imageSrc);
    const url = URL.createObjectURL(file);
    setImageSrc(url);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    imgRef.current = img;
    setNaturalSize({ w: img.naturalWidth || 1, h: img.naturalHeight || 1 });
  };

  // Base scale so the image always covers the crop frame at zoom = 1
  const baseScale = Math.max(frameW / naturalSize.w, frameH / naturalSize.h);
  const totalScale = baseScale * zoom;
  const renderedW = naturalSize.w * totalScale;
  const renderedH = naturalSize.h * totalScale;

  const clampOffset = (x: number, y: number, scaleFactor = totalScale) => {
    const rW = naturalSize.w * scaleFactor;
    const rH = naturalSize.h * scaleFactor;
    const maxX = Math.max(0, (rW - frameW) / 2);
    const maxY = Math.max(0, (rH - frameH) / 2);
    return {
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    setOffset(clampOffset(dragStart.current.ox + dx, dragStart.current.oy + dy));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleZoomChange = (nextZoom: number) => {
    const clamped = Math.min(3, Math.max(1, nextZoom));
    setZoom(clamped);
    setOffset((prev) => clampOffset(prev.x, prev.y, baseScale * clamped));
  };

  const closeModal = () => {
    if (isUploading) return;
    if (imageSrc) URL.revokeObjectURL(imageSrc);
    setImageSrc(null);
  };

  const handleConfirmCrop = async () => {
    const img = imgRef.current;
    if (!img) return;

    setIsUploading(true);
    try {
      const outW = Math.min(maxOutputWidth, Math.round(frameW / totalScale));
      const finalW = Math.max(256, outW);
      const finalH = Math.max(1, Math.round(finalW / aspectRatio));

      const canvas = document.createElement("canvas");
      canvas.width = finalW;
      canvas.height = finalH;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable");

      // Map crop frame center + offset back into natural image coordinates
      const imgLeftInFrame = frameW / 2 + offset.x - renderedW / 2;
      const imgTopInFrame = frameH / 2 + offset.y - renderedH / 2;

      const srcX = -imgLeftInFrame / totalScale;
      const srcY = -imgTopInFrame / totalScale;
      const srcW = frameW / totalScale;
      const srcH = frameH / totalScale;

      ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, finalW, finalH);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.9)
      );
      if (!blob) throw new Error("Failed to export cropped image");

      const croppedFile = new File([blob], "cropped-image.jpg", { type: "image/jpeg" });
      await onUpload(croppedFile);
      closeModal();
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
      <span
        onClick={() => {
          if (!isUploading) inputRef.current?.click();
        }}
        className="inline-flex"
      >
        {children}
      </span>

      {imageSrc && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
          <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#121215] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-sm tracking-wider text-[#FF4B33] uppercase">
                  GRAFENE CDN // CROP
                </p>
                <h3 className="text-lg font-bold text-white">{title}</h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                disabled={isUploading}
                className="rounded-full border border-zinc-800 bg-[#09090b] p-1.5 text-zinc-400 hover:text-white cursor-pointer"
                aria-label="Close cropper"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Crop Viewport */}
            <div className="flex justify-center">
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{ width: frameW, height: frameH }}
                className={`relative overflow-hidden border-2 border-[#FF4B33]/80 bg-[#09090b] touch-none select-none ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                } ${circularCrop ? "rounded-full" : "rounded-xl"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageSrc}
                  alt="Crop preview"
                  onLoad={handleImageLoad}
                  draggable={false}
                  style={{
                    width: renderedW,
                    height: renderedH,
                    transform: `translate(${frameW / 2 + offset.x - renderedW / 2}px, ${
                      frameH / 2 + offset.y - renderedH / 2
                    }px)`,
                  }}
                  className="pointer-events-none max-w-none select-none"
                />
              </div>
            </div>

            {/* Zoom Control */}
            <div className="flex items-center gap-3 px-2">
              <ZoomOut className="h-4 w-4 text-zinc-500 shrink-0" />
              <input
                type="range"
                min={1}
                max={3}
                step={0.05}
                value={zoom}
                onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
                className="w-full accent-[#FF4B33] cursor-pointer"
              />
              <ZoomIn className="h-4 w-4 text-zinc-500 shrink-0" />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-zinc-800">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isUploading}
                onClick={closeModal}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={isUploading}
                onClick={handleConfirmCrop}
              >
                {isUploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Check className="h-4 w-4" />
                    Crop &amp; Upload
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import clientPromise from "@/lib/mongodb";

const DB_NAME = process.env.MONGODB_DB || "gravitas";
const CDN_URL = (process.env.CDN_URL || "https://cdn.grafene.in").replace(/\/+$/, "");

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cdnKey = process.env.GRAFENE_CDN_KEY;
    if (!cdnKey) {
      return NextResponse.json(
        { error: "CDN upload is not configured (missing GRAFENE_CDN_KEY)" },
        { status: 500 }
      );
    }

    const incoming = await request.formData();
    const file = incoming.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing 'file' upload" }, { status: 400 });
    }

    const outgoing = new FormData();
    outgoing.append("folder", "avatars");
    outgoing.append("file", file);

    const cdnRes = await fetch(`${CDN_URL}/upload`, {
      method: "POST",
      headers: {
        "X-Grafene-Key": cdnKey,
      },
      body: outgoing,
    });

    const cdnData = await cdnRes.json().catch(() => ({}));
    if (!cdnRes.ok || !cdnData.url) {
      return NextResponse.json(
        { error: cdnData.error || "Failed to upload avatar to CDN" },
        { status: cdnRes.status >= 400 ? cdnRes.status : 502 }
      );
    }

    const email = session.user.email.toLowerCase().trim();
    const client = await clientPromise;
    const db = client.db(DB_NAME);

    // Fetch existing user to clean up previous CDN avatar if any
    const existing = await db.collection("users").findOne(
      { email },
      { projection: { image: 1 } }
    );

    await db.collection("users").updateOne(
      { email },
      {
        $set: {
          image: cdnData.url,
          updatedAt: new Date(),
        },
      }
    );

    const oldImage = typeof existing?.image === "string" ? existing.image : "";
    if (oldImage.startsWith(`${CDN_URL}/`) && oldImage !== cdnData.url) {
      const oldKey = oldImage.slice(`${CDN_URL}/`.length).split("?")[0];
      if (oldKey) {
        fetch(`${CDN_URL}/${oldKey}`, {
          method: "DELETE",
          headers: { "X-Grafene-Key": cdnKey },
        }).catch((err) => console.warn("Failed to delete old CDN avatar:", err));
      }
    }

    return NextResponse.json({ url: cdnData.url });
  } catch (error) {
    console.error("POST /api/profile/avatar error:", error);
    return NextResponse.json({ error: "Failed to upload avatar" }, { status: 500 });
  }
}

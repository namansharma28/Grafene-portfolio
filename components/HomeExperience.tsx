"use client";

import React, { useCallback, useState } from "react";
import { LogoIntro } from "@/components/ui/LogoIntro";

let introHasPlayed = false;

interface HomeExperienceProps {
  children: React.ReactNode;
}

export const HomeExperience: React.FC<HomeExperienceProps> = ({ children }) => {
  const [introComplete, setIntroComplete] = useState(introHasPlayed);
  const completeIntro = useCallback(() => {
    introHasPlayed = true;
    setIntroComplete(true);
  }, []);

  return (
    <>
      <div
        aria-hidden={!introComplete}
        inert={!introComplete}
        className={`transition-opacity duration-300 ${
          introComplete ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {children}
      </div>
      {!introComplete && <LogoIntro onComplete={completeIntro} />}
    </>
  );
};

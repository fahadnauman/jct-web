"use client";

import { useState } from "react";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { BranchShowcase } from "@/components/sections/BranchShowcase";
import { ConstructionJourney } from "@/components/sections/ConstructionJourney";
import { CorePillarsSection } from "@/components/sections/CorePillarsSection";
import { CorridorMap3D } from "@/components/sections/CorridorMap3D";
import { JotunColorStudio } from "@/components/sections/JotunColorStudio";
import type { JctBranchId } from "@/lib/i18n";

export default function Home() {
  const [selectedBranchId, setSelectedBranchId] =
    useState<JctBranchId>("jubail-main");

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <CorePillarsSection />
        <ConstructionJourney />
        <JotunColorStudio />
        <BranchShowcase
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
        />
        <CorridorMap3D
          selectedBranchId={selectedBranchId}
          onSelectBranch={setSelectedBranchId}
        />
      </main>
      <Footer onSelectBranch={setSelectedBranchId} />
    </>
  );
}

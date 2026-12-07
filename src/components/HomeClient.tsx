"use client";

import { useCallback, useState } from "react";
import { BranchesHub } from "@/components/BranchesHub";
import { Footer } from "@/components/Footer";
import { HeroCarousel } from "@/components/HeroCarousel";
import { MobileStickyRfqBar } from "@/components/MobileStickyRfqBar";
import { Navbar } from "@/components/Navbar";
import { PaintRollerDivisions } from "@/components/PaintRollerDivisions";
import { ProductCatalog } from "@/components/ProductCatalog";
import { ProfileModal } from "@/components/ProfileModal";
import { RfqDrawer } from "@/components/RfqDrawer";
import { WhatsAppLauncher } from "@/components/WhatsAppLauncher";
import type { BrandFilter, CategoryFilter } from "@/lib/data";

export function HomeClient() {
  const [activeBrand, setActiveBrand] = useState<BrandFilter>("All");
  const [activeCat, setActiveCat] = useState<CategoryFilter>("All");
  const [profileOpen, setProfileOpen] = useState(false);

  const jumpToBrand = useCallback((brand: BrandFilter) => {
    setActiveBrand(brand);
    setActiveCat("All");
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <Navbar onOpenProfile={() => setProfileOpen(true)} />

      <main className="flex flex-1 flex-col gap-6 lg:gap-0">
        <HeroCarousel onSelectBrand={setActiveBrand} />
        <PaintRollerDivisions onSelectBrand={jumpToBrand} />
        <ProductCatalog
          activeBrand={activeBrand}
          onBrandChange={setActiveBrand}
          activeCat={activeCat}
          onCatChange={setActiveCat}
        />
        <BranchesHub />
      </main>

      <Footer />

      <WhatsAppLauncher />
      <MobileStickyRfqBar />
      <RfqDrawer />
      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
}

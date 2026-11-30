import * as React from "react";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Navbar } from "@/components/sections/navbar";
import { HeroSection } from "@/components/sections/hero";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { MenuShowcase } from "@/components/sections/menu-showcase";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";
import {
  contactData,
  navItems,
  heroData,
  featuresData,
  menuCategories,
  menuItems,
  galleryItems,
} from "@/data/soyuqbulaq.example";

export function RestaurantLandingExample() {
  const bookingUrl = buildWhatsAppUrl(
    contactData.whatsappPhone,
    contactData.whatsappDefaultMessage
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#18181B]">
      <Navbar
        brandName={contactData.brandName}
        navItems={navItems}
        ctaLabel="Masa bron et"
        ctaHref={bookingUrl}
      />

      <main>
        <HeroSection content={heroData} />

        <FeatureGrid
          title="Təbiətin içində sakit və səliqəli istirahət"
          subtitle="Qəbələyə gələn qonaqlar və ailələr üçün rahat atmosfer, təzə mətbəx və sürətli xidmət."
          features={featuresData}
        />

        <MenuShowcase
          title="Seçilmiş menyu kateqoriyaları"
          subtitle="Əsas təamlarımızla tanış olun. Mövsümi menyu və xüsusi sifarişlər üçün WhatsApp ilə yaza bilərsiniz."
          categories={menuCategories}
          items={menuItems}
          whatsappPhone={contactData.whatsappPhone}
        />

        <GalleryGrid
          title="Məkandan görüntülər"
          subtitle="Restoranın açıq hava zonaları və süfrə təqdimatı."
          items={galleryItems}
        />

        <ContactSection contact={contactData} />
      </main>

      <Footer contact={contactData} navItems={navItems} />
    </div>
  );
}

"use client";

import { EditableSection } from "@/components/admin/editable-section";
import { NavbarSection } from "@/components/admin/sections/NavbarSection";
import { HeaderSection } from "@/components/admin/sections/HeaderSection";
import { MainPortalSection } from "@/components/admin/sections/MainPortalSection";
import { ServicesSection } from "@/components/admin/sections/ServicesSection";
import { FooterSection } from "@/components/admin/sections/FooterSection";
import { ExternalLink } from "lucide-react";

const sectionNav = [
  { id: "section-navbar", label: "Navbar" },
  { id: "section-header", label: "Header" },
  { id: "section-main-portal", label: "Main Portal" },
  { id: "section-services", label: "Services" },
  { id: "section-footer", label: "Footer" },
];

export default function AdminLandingPage() {
  return (
    <div className="space-y-8 scroll-smooth">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Landing Page</h1>
          <p className="text-sm text-gray-500">
            Kelola semua bagian halaman depan — urutannya sama seperti tampilan publik.
          </p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start sm:self-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-[#D83F3F] hover:bg-red-50 hover:text-[#D83F3F] shrink-0"
        >
          <ExternalLink className="w-4 h-4" /> Lihat Halaman Publik
        </a>
      </div>

      {/* Sticky section nav */}
      <nav className="sticky top-14 z-20 flex flex-wrap gap-1.5 rounded-xl border border-gray-200 bg-white/90 p-1.5 backdrop-blur shadow-sm">
        {sectionNav.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <span className="text-[#D83F3F]">{i + 1}</span> {s.label}
          </a>
        ))}
      </nav>

      {/* Sections — urutan mengikuti halaman publik */}
      <EditableSection
        number={1}
        label="Navbar"
        description="Logo dan nama brand pada bilah navigasi paling atas."
        anchorId="section-navbar"
      >
        <NavbarSection />
      </EditableSection>

      <EditableSection
        number={2}
        label="Header"
        description="Judul, subtitle, dan background gambar pada bagian hero."
        anchorId="section-header"
      >
        <HeaderSection />
      </EditableSection>

      <EditableSection
        number={3}
        label="Main Portal"
        description="Grid portal utama beserta item-itemnya yang tampil di beranda."
        anchorId="section-main-portal"
      >
        <MainPortalSection />
      </EditableSection>

      <EditableSection
        number={4}
        label="Services"
        description="Daftar layanan digital yang ditampilkan di beranda."
        anchorId="section-services"
      >
        <ServicesSection />
      </EditableSection>

      <EditableSection
        number={5}
        label="Footer"
        description="Informasi perusahaan, alamat, kontak, dan tautan di bagian bawah."
        anchorId="section-footer"
      >
        <FooterSection />
      </EditableSection>
    </div>
  );
}

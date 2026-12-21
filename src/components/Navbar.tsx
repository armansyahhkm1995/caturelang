"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ShieldCheck, Download, ChevronDown } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE_CONFIG } from "@/data/content";

interface NavItem {
  href: string;
  label: { id: string; en: string };
  children?: { href: string; label: { id: string; en: string } }[];
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/about-us",
    label: { id: "Tentang Kami", en: "About Us" },
    children: [
      { href: "/about-us/company-overview", label: { id: "Ikhtisar Perusahaan", en: "Company Overview" } },
      { href: "/about-us/team-structure", label: { id: "Struktur Tim", en: "Team Structure" } },
      { href: "/about-us/csr", label: { id: "CSR", en: "CSR" } },
      { href: "/about-us/whistleblowing-system", label: { id: "Whistleblowing System", en: "Whistleblowing System" } },
    ],
  },
  {
    href: "/services",
    label: { id: "Layanan", en: "Services" },
    children: [
      { href: "/services/epc", label: { id: "EPC", en: "EPC" } },
      { href: "/services/construction", label: { id: "Konstruksi", en: "Construction" } },
      { href: "/services/operation-maintenance", label: { id: "Operasi & Pemeliharaan", en: "Operation & Maintenance" } },
      { href: "/services/investment", label: { id: "Investasi", en: "Investment" } },
    ],
  },
  {
    href: "/projects",
    label: { id: "Proyek", en: "Projects" },
    children: [
      { href: "/projects/experiences", label: { id: "Pengalaman Proyek", en: "Experiences" } },
      { href: "/projects/ongoing-projects", label: { id: "Proyek Berjalan", en: "Ongoing Projects" } },
    ],
  },
  { href: "/careers", label: { id: "Karier", en: "Careers" } },
  { href: "/blog", label: { id: "Blog", en: "Blog" } },
  { href: "/contact-us", label: { id: "Kontak", en: "Contact" } },
];

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label={lang === "id" ? "Pilih Bahasa" : "Select Language"}
      className="inline-flex items-center rounded-full bg-white/15 p-0.5 border border-white/25 lg:border-gray-300 lg:bg-white"
    >
      <button
        type="button"
        onClick={() => setLang("id")}
        aria-pressed={lang === "id"}
        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
          lang === "id"
            ? "bg-white text-[#1b2d6b] lg:bg-[#294295] lg:text-white shadow-sm"
            : "text-white/80 hover:text-white lg:text-gray-600 lg:hover:text-[#1b2d6b]"
        }`}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
          lang === "en"
            ? "bg-white text-[#1b2d6b] lg:bg-[#294295] lg:text-white shadow-sm"
            : "text-white/80 hover:text-white lg:text-gray-600 lg:hover:text-[#1b2d6b]"
        }`}
      >
        EN
      </button>
    </div>
  );
}

export default function Navbar() {
  const { lang } = useLang();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Corporate Bar */}
      <div className="hidden md:block bg-[#f3f4f6] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between text-xs text-gray-700">
          <div className="flex items-center gap-6">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1b2d6b] hover:text-[#294295]"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-gray-600">
              <ShieldCheck className="w-3.5 h-3.5 text-[#294295]" />
              <span>
                {lang === "id"
                  ? "Tersertifikasi ISO 9001 • 14001 • 45001 • 37001"
                  : "ISO 9001 • 14001 • 45001 • 37001 Certified"}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <LangToggle />
            <Link
              href="/contact-us?topic=company-profile"
              className="inline-flex items-center gap-1.5 font-semibold text-[#294295] hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === "id" ? "Profil Perusahaan" : "Company Profile"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation — NO Home link (logo links to /) */}
      <nav aria-label="Main navigation" className="bg-[#294295] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label={lang === "id" ? "Beranda PT Catur Elang Perkasa" : "PT Catur Elang Perkasa Home"}
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/logo-cep-white.webp"
              alt="PT Catur Elang Perkasa Logo"
              width={140}
              height={42}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links with Hover Dropdowns */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.href} className="relative group">
                <Link
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors inline-flex items-center gap-1 ${
                    isActive(item.href)
                      ? "bg-white/15 text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label[lang]}</span>
                  {item.children && <ChevronDown className="w-3.5 h-3.5 opacity-80" />}
                </Link>
                {item.children && (
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1 w-60 z-50">
                    <div className="rounded-lg bg-white text-gray-800 shadow-xl border border-gray-200 py-1.5">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block px-4 py-2 text-sm font-medium transition-colors ${
                            pathname === sub.href
                              ? "bg-[#eef2ff] text-[#294295] font-semibold"
                              : "hover:bg-gray-50 hover:text-[#294295]"
                          }`}
                        >
                          {sub.label[lang]}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              {lang === "id" ? "Ajukan Tender / Penawaran" : "Request Tender / Quote"}
            </Link>
          </div>

          {/* Mobile Actions: ID | EN Toggle + Always-Visible Hamburger */}
          <div className="flex lg:hidden items-center gap-2.5">
            <LangToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="primary-mobile-menu"
              aria-label={
                mobileOpen
                  ? lang === "id" ? "Tutup menu" : "Close menu"
                  : lang === "id" ? "Buka menu" : "Open menu"
              }
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Single Unique Mobile Drawer */}
        {mobileOpen && (
          <div
            id="primary-mobile-menu"
            className="lg:hidden bg-[#1b2d6b] border-t border-white/10 px-4 pt-3 pb-5 space-y-1 max-h-[80vh] overflow-y-auto"
          >
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                {item.children ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileGroup((cur) => (cur === item.href ? null : item.href))
                      }
                      aria-expanded={openMobileGroup === item.href}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md text-sm font-semibold text-white/95 hover:bg-white/10 flex items-center justify-between cursor-pointer"
                    >
                      <span>{item.label[lang]}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openMobileGroup === item.href ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openMobileGroup === item.href && (
                      <div className="pl-4 space-y-1 pb-1">
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block min-h-[40px] px-3 py-2 rounded text-xs font-bold text-blue-200 hover:bg-white/10"
                        >
                          {lang === "id" ? `Semua ${item.label.id}` : `All ${item.label.en}`}
                        </Link>
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block min-h-[40px] px-3 py-2 rounded text-sm text-white/85 hover:bg-white/10"
                          >
                            {sub.label[lang]}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block w-full min-h-[44px] px-3.5 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                      isActive(item.href)
                        ? "bg-white/15 text-white"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    {item.label[lang]}
                  </Link>
                )}
              </div>
            ))}
            <div className="pt-3 border-t border-white/15 flex flex-col gap-2">
              <Link
                href="/contact-us?topic=company-profile"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md border border-white/30 text-white text-sm font-semibold hover:bg-white/10"
              >
                <Download className="w-4 h-4" />
                {lang === "id" ? "Unduh Profil Perusahaan" : "Download Company Profile"}
              </Link>
              <Link
                href="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white text-sm font-semibold"
              >
                {lang === "id" ? "Ajukan Tender / Penawaran" : "Request Tender / Quote"}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ShieldCheck, Download, Globe, ChevronDown } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE_CONFIG } from "@/data/content";

export default function Navbar() {
  const { lang, toggleLang } = useLang();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: { en: "Home", id: "Beranda" } },
    {
      href: "/about-us/team-structure",
      label: { en: "Team Structure", id: "Struktur Tim" },
      group: { en: "About Us", id: "Tentang Kami" },
    },
    {
      href: "/services/epc",
      label: { en: "EPC Services", id: "Layanan EPC" },
    },
    {
      href: "/projects/solar-power-plant-575kw-sun-energy",
      label: { en: "Projects", id: "Proyek" },
    },
    { href: "/careers", label: { en: "Careers", id: "Karier" } },
    { href: "/contact-us", label: { en: "Contact", id: "Kontak" } },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("/").slice(0, 2).join("/"));

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Corporate Bar — hidden on very small mobile to maximize above-the-fold clarity */}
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
                {lang === "en"
                  ? "ISO 9001 • 14001 • 45001 • 37001 Certified"
                  : "Tersertifikasi ISO 9001 • 14001 • 45001 • 37001"}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white border border-gray-300 font-semibold text-[#1b2d6b] hover:bg-[#eef2ff] transition-colors cursor-pointer"
              aria-label={lang === "en" ? "Switch to Indonesian" : "Ganti ke Bahasa Inggris"}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "EN / ID" : "ID / EN"}</span>
            </button>
            <Link
              href="/download-company-profile"
              className="inline-flex items-center gap-1.5 font-semibold text-[#294295] hover:underline"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "Company Profile" : "Profil Perusahaan"}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Single Navigation Bar — fixes duplicate id="navbar-collapse" & always shows hamburger at y=0 */}
      <nav aria-label="Main navigation" className="bg-[#294295] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center shrink-0" onClick={() => setMobileOpen(false)}>
            <Image
              src="/images/logo-cep-white.webp"
              alt="PT Catur Elang Perkasa Logo"
              width={140}
              height={42}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors inline-flex items-center gap-1 ${
                  isActive(item.href)
                    ? "bg-white/15 text-white"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{item.label[lang]}</span>
                {item.group && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              {lang === "en" ? "Request Tender / Quote" : "Ajukan Tender / Penawaran"}
            </Link>
          </div>

          {/* Mobile Actions: Language Switcher + Always-Visible Hamburger at scrollY=0 */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="min-h-[44px] px-3 rounded-md bg-white/10 hover:bg-white/20 text-xs font-bold tracking-wide inline-flex items-center gap-1.5 cursor-pointer"
              aria-label={lang === "en" ? "Switch language to Indonesian" : "Ganti bahasa ke Inggris"}
            >
              <Globe className="w-4 h-4" />
              <span>{lang.toUpperCase()}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="primary-mobile-menu"
              aria-label={
                mobileOpen
                  ? lang === "en" ? "Close menu" : "Tutup menu"
                  : lang === "en" ? "Open menu" : "Buka menu"
              }
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Single Unique Mobile Collapse Drawer */}
        {mobileOpen && (
          <div
            id="primary-mobile-menu"
            className="lg:hidden bg-[#1b2d6b] border-t border-white/10 px-4 pt-3 pb-5 space-y-1.5"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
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
            ))}
            <div className="pt-2 border-t border-white/15 flex flex-col gap-2">
              <Link
                href="/download-company-profile"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-md border border-white/30 text-white text-sm font-semibold hover:bg-white/10"
              >
                <Download className="w-4 h-4" />
                {lang === "en" ? "Download Company Profile" : "Unduh Profil Perusahaan"}
              </Link>
              <Link
                href="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] inline-flex items-center justify-center rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white text-sm font-semibold"
              >
                {lang === "en" ? "Request Tender / Quote" : "Ajukan Tender / Penawaran"}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

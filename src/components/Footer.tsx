"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Download } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SITE_CONFIG } from "@/data/content";

export default function Footer() {
  const { lang } = useLang();

  return (
    <footer className="bg-[#121f4d] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Summary */}
        <div>
          <Image
            src="/images/logo-cep-white.webp"
            alt="PT Catur Elang Perkasa"
            width={150}
            height={45}
            className="h-10 w-auto mb-4"
          />
          <p className="text-sm text-white/75 leading-relaxed mb-5">
            {lang === "en"
              ? "National Engineering, Procurement, Construction (EPC), and Operation & Maintenance (O&M) partner serving energy and industrial clients since 1994."
              : "Mitra nasional Engineering, Procurement, Construction (EPC), serta Operasi & Pemeliharaan (O&M) untuk sektor energi dan industri sejak 1994."}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn PT Catur Elang Perkasa"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#294295] flex items-center justify-center transition-colors text-xs font-bold"
            >
              in
            </a>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram PT Catur Elang Perkasa"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#294295] flex items-center justify-center transition-colors text-xs font-bold"
            >
              IG
            </a>
            <a
              href={SITE_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube PT Catur Elang Perkasa"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#294295] flex items-center justify-center transition-colors text-xs font-bold"
            >
              YT
            </a>
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            {lang === "en" ? "Company" : "Perusahaan"}
          </h3>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li>
              <Link href="/" className="hover:text-white hover:underline">
                {lang === "en" ? "Home" : "Beranda"}
              </Link>
            </li>
            <li>
              <Link href="/about-us/team-structure" className="hover:text-white hover:underline">
                {lang === "en" ? "Team Structure" : "Struktur Tim"}
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-white hover:underline">
                {lang === "en" ? "Careers" : "Karier"}
              </Link>
            </li>
            <li>
              <Link href="/download-company-profile" className="inline-flex items-center gap-1.5 hover:text-white hover:underline">
                <Download className="w-3.5 h-3.5" />
                {lang === "en" ? "Download Company Profile" : "Unduh Profil Perusahaan"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Services & Projects */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            {lang === "en" ? "Solutions & Proof" : "Solusi & Portofolio"}
          </h3>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li>
              <Link href="/services/epc" className="hover:text-white hover:underline">
                {lang === "en" ? "EPC Services" : "Layanan EPC"}
              </Link>
            </li>
            <li>
              <Link href="/projects/solar-power-plant-575kw-sun-energy" className="hover:text-white hover:underline">
                {lang === "en" ? "Solar Power Plant 575 kW" : "PLTS Atap 575 kW"}
              </Link>
            </li>
            <li>
              <Link href="/projects/pln-gas-receiving-metering-station-senoro" className="hover:text-white hover:underline">
                {lang === "en" ? "PLN Gas Metering Station" : "Stasiun Metering Gas PLN"}
              </Link>
            </li>
            <li>
              <Link href="/projects/tank-repair-services-heavy-oil-chevron-duri" className="hover:text-white hover:underline">
                {lang === "en" ? "Heavy Oil Tank Repair" : "Perbaikan Tangki Minyak Berat"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Official Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            {lang === "en" ? "Head Office" : "Kantor Pusat"}
          </h3>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-blue-300" />
              <a href={SITE_CONFIG.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {SITE_CONFIG.address}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 shrink-0 text-blue-300" />
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white font-medium">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 shrink-0 text-blue-300" />
              <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white font-medium">
                {SITE_CONFIG.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>
            © 2026 {SITE_CONFIG.companyName}.{" "}
            {lang === "en" ? "All rights reserved." : "Hak cipta dilindungi."}
          </p>
          <p>
            {lang === "en"
              ? "CRO & UX Optimization Prototype"
              : "Prototipe Optimasi CRO & UX"}
          </p>
        </div>
      </div>
    </footer>
  );
}

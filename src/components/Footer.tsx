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
          <Link href="/" aria-label="PT Catur Elang Perkasa">
            <Image
              src="/images/logo-cep-white.webp"
              alt="PT Catur Elang Perkasa"
              width={150}
              height={45}
              className="h-10 w-auto mb-4"
            />
          </Link>
          <p className="text-sm text-white/75 leading-relaxed mb-5">
            {lang === "id"
              ? "Mitra nasional Engineering, Procurement, Construction (EPC), serta Operasi & Pemeliharaan (O&M) untuk sektor energi dan industri sejak 1994."
              : "National Engineering, Procurement, Construction (EPC), and Operation & Maintenance (O&M) partner serving energy and industrial clients since 1994."}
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
            {lang === "id" ? "Perusahaan" : "Company"}
          </h3>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li>
              <Link href="/about-us/company-overview" className="hover:text-white hover:underline">
                {lang === "id" ? "Ikhtisar Perusahaan" : "Company Overview"}
              </Link>
            </li>
            <li>
              <Link href="/about-us/team-structure" className="hover:text-white hover:underline">
                {lang === "id" ? "Struktur Tim" : "Team Structure"}
              </Link>
            </li>
            <li>
              <Link href="/about-us/csr" className="hover:text-white hover:underline">
                CSR
              </Link>
            </li>
            <li>
              <Link href="/about-us/whistleblowing-system" className="hover:text-white hover:underline">
                Whistleblowing System
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-white hover:underline">
                {lang === "id" ? "Karier" : "Careers"}
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white hover:underline">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Services & Projects */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            {lang === "id" ? "Layanan & Proyek" : "Services & Projects"}
          </h3>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li>
              <Link href="/services/epc" className="hover:text-white hover:underline">
                EPC
              </Link>
            </li>
            <li>
              <Link href="/services/construction" className="hover:text-white hover:underline">
                {lang === "id" ? "Konstruksi" : "Construction"}
              </Link>
            </li>
            <li>
              <Link href="/services/operation-maintenance" className="hover:text-white hover:underline">
                {lang === "id" ? "Operasi & Pemeliharaan" : "Operation & Maintenance"}
              </Link>
            </li>
            <li>
              <Link href="/services/investment" className="hover:text-white hover:underline">
                {lang === "id" ? "Investasi" : "Investment"}
              </Link>
            </li>
            <li>
              <Link href="/projects/experiences" className="hover:text-white hover:underline">
                {lang === "id" ? "Pengalaman Proyek" : "Experiences"}
              </Link>
            </li>
            <li>
              <Link href="/projects/ongoing-projects" className="hover:text-white hover:underline">
                {lang === "id" ? "Proyek Berjalan" : "Ongoing Projects"}
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Official Contact */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
            {lang === "id" ? "Kantor Pusat" : "Head Office"}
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
            <li className="pt-1">
              <Link
                href="/contact-us?topic=company-profile"
                className="inline-flex items-center gap-1.5 text-blue-200 hover:text-white font-semibold hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                {lang === "id" ? "Unduh Profil Perusahaan" : "Download Company Profile"}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>
            © 2026 {SITE_CONFIG.companyName}.{" "}
            {lang === "id" ? "Hak cipta dilindungi." : "All rights reserved."}
          </p>
          <div className="flex items-center gap-4">
            <Link href="/terms-of-service" className="hover:text-white hover:underline">
              {lang === "id" ? "Ketentuan Layanan" : "Terms of Service"}
            </Link>
            <span>•</span>
            <span>
              {lang === "id" ? "Prototipe Optimasi CRO & UX" : "CRO & UX Optimization Prototype"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

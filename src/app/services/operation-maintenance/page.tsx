"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function OmServicePage() {
  const { lang } = useLang();
  const scopes = [
    { id: "Perbaikan tangki & pemulihan integritas aset", en: "Tank repair & asset integrity restoration" },
    { id: "Pemeliharaan peralatan statis & perpipaan", en: "Static equipment & piping maintenance" },
    { id: "Perencanaan jadwal turnaround & shutdown", en: "Turnaround & shutdown schedule execution" },
    { id: "Dukungan blanket service contract migas", en: "Oil & gas blanket service contract support" },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Layanan • Operasi & Pemeliharaan" : "Home • Services • Operation & Maintenance"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Operasi & Pemeliharaan (O&M)" : "Operation & Maintenance (O&M)"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Menjaga keandalan aset industri dan fasilitas energi dengan downtime minimal dan kepatuhan HSE ketat."
              : "Maintaining industrial and energy asset reliability with minimal downtime and strict HSE compliance."}
          </p>
        </div>
      </section>
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {scopes.map((s) => (
              <div key={s.en} className="p-5 rounded-xl border border-gray-200 bg-[#f8fafc] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#294295] shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-gray-800">{s[lang]}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects/tank-repair-services-heavy-oil-chevron-duri" className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white font-bold text-sm">
              <span>{lang === "id" ? "Lihat Studi Kasus Tank Repair" : "View Tank Repair Case Study"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact-us" className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#294295] text-[#294295] hover:bg-[#eef2ff] font-bold text-sm">
              <span>{lang === "id" ? "Hubungi Tim O&M" : "Contact O&M Team"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

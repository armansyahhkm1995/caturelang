"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function ConstructionServicePage() {
  const { lang } = useLang();
  const scopes = [
    { id: "Konstruksi sipil, pondasi industri, dan jembatan", en: "Civil works, industrial foundations, and bridges" },
    { id: "Struktur baja, gedung operasional, dan workshop", en: "Steel structures, operations buildings, and workshops" },
    { id: "Pekerjaan mekanikal, perpipaan, dan elektrikal", en: "Mechanical, piping, and electrical installation" },
    { id: "Pengawasan mutu ISO 9001 & K3 ISO 45001", en: "ISO 9001 quality & ISO 45001 HSE supervision" },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Layanan • Konstruksi" : "Home • Services • Construction"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Konstruksi Umum & Industri" : "General & Industrial Construction"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Eksekusi konstruksi sipil, mekanikal, dan elektrikal dengan standar keamanan dan kualitas tinggi di berbagai sektor industri."
              : "Civil, mechanical, and electrical construction execution delivered to rigorous safety and quality benchmarks."}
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
          <Link href="/contact-us" className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white font-bold text-sm">
            <span>{lang === "id" ? "Diskusikan Proyek Konstruksi" : "Discuss Your Construction Project"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

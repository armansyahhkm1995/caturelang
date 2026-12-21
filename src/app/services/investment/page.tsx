"use client";

import React from "react";
import Link from "next/link";
import { Sun, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function InvestmentServicePage() {
  const { lang } = useLang();
  const points = [
    { id: "Kemitraan Pembangkit Listrik Tenaga Surya (PLTS Atap)", en: "Commercial Rooftop Solar (PLTS) partnerships" },
    { id: "Peluang energi terbarukan skala industri & komersial", en: "Industrial & commercial renewable energy initiatives" },
    { id: "Struktur investasi bersama yang transparan & terukur", en: "Transparent and measurable co-investment structures" },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Layanan • Investasi" : "Home • Services • Investment"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Investasi Energi & Infrastruktur" : "Energy & Infrastructure Investment"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Mendorong transisi energi bersih Indonesia melalui pengembangan aset energi surya dan kemitraan infrastruktur jangka panjang."
              : "Advancing Indonesia's clean energy transition through solar energy development and long-term infrastructure partnerships."}
          </p>
        </div>
      </section>
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3">
            {points.map((p) => (
              <div key={p.en} className="p-4 rounded-xl border border-gray-200 bg-[#f8fafc] flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <p className="text-sm font-medium text-gray-800">{p[lang]}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/projects/solar-power-plant-575kw-sun-energy" className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white font-bold text-sm">
              <Sun className="w-4 h-4" />
              <span>{lang === "id" ? "Lihat Proyek PLTS 575 kW" : "View 575 kW Solar Case Study"}</span>
            </Link>
            <Link href="/contact-us" className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-md border border-[#294295] text-[#294295] hover:bg-[#eef2ff] font-bold text-sm">
              <span>{lang === "id" ? "Ajukan Diskusi Investasi" : "Discuss Investment"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

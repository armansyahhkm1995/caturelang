"use client";

import React from "react";
import Link from "next/link";
import { HardHat, Building2, Wrench, TrendingUp, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function ServicesHubPage() {
  const { lang } = useLang();

  const items = [
    {
      href: "/services/epc",
      icon: HardHat,
      title: { id: "EPC", en: "EPC" },
      desc: {
        id: "Solusi terintegrasi Engineering, Procurement, dan Construction untuk sektor migas, energi, dan industri.",
        en: "Integrated Engineering, Procurement, and Construction for oil & gas, power, and industrial sectors.",
      },
    },
    {
      href: "/services/construction",
      icon: Building2,
      title: { id: "Konstruksi", en: "Construction" },
      desc: {
        id: "Pekerjaan konstruksi sipil, struktur baja, mekanikal, elektrikal, dan infrastruktur pendukung.",
        en: "Civil, structural steel, mechanical, electrical, and supporting infrastructure construction.",
      },
    },
    {
      href: "/services/operation-maintenance",
      icon: Wrench,
      title: { id: "Operasi & Pemeliharaan (O&M)", en: "Operation & Maintenance (O&M)" },
      desc: {
        id: "Turnaround, perbaikan tangki, pemeliharaan peralatan statis, dan dukungan keandalan operasi.",
        en: "Turnaround, tank repair, static equipment maintenance, and operational reliability support.",
      },
    },
    {
      href: "/services/investment",
      icon: TrendingUp,
      title: { id: "Investasi", en: "Investment" },
      desc: {
        id: "Pengembangan aset energi bersih termasuk PLTS atap komersial & proyek kemitraan strategis.",
        en: "Clean energy asset development including commercial rooftop solar and strategic partnerships.",
      },
    },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Layanan" : "Home • Services"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Solusi & Layanan Kami" : "Our Services & Solutions"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Empat pilar layanan utama yang terintegrasi untuk mendukung siklus penuh aset energi dan industri Anda."
              : "Four integrated service pillars supporting the full lifecycle of your energy and industrial assets."}
          </p>
        </div>
      </section>
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <Link
                key={it.href}
                href={it.href}
                className="group bg-white rounded-xl border border-gray-200 hover:border-[#294295] p-6 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1b2d6b] mb-2">{it.title[lang]}</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{it.desc[lang]}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
                  {lang === "id" ? "Lihat Detail Layanan" : "View Service Details"}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

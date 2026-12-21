"use client";

import React from "react";
import Link from "next/link";
import { Clock, MapPin, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function OngoingProjectsPage() {
  const { lang } = useLang();

  const ongoing = [
    {
      title: { id: "Blanket Service Contract & Pemeliharaan Fasilitas Migas", en: "Blanket Service Contract & Oil & Gas Maintenance" },
      location: "Kalimantan & Jawa Timur",
      status: { id: "Sedang Berjalan", en: "In Progress" },
      desc: {
        id: "Dukungan pemeliharaan peralatan statis, perpipaan, dan pekerjaan sipil/mekanikal terpadu.",
        en: "Integrated static equipment maintenance, piping, and civil/mechanical support services.",
      },
    },
    {
      title: { id: "Pengembangan Portofolio PLTS Atap Industri", en: "Industrial Rooftop Solar (PLTS) Expansion" },
      location: "Jawa Barat & Jabodetabek",
      status: { id: "Sedang Berjalan", en: "In Progress" },
      desc: {
        id: "Instalasi dan integrasi sistem energi surya komersial untuk mendukung efisiensi energi klien industri.",
        en: "Installation and integration of commercial solar energy systems supporting industrial energy efficiency.",
      },
    },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Proyek • Proyek Berjalan" : "Home • Projects • Ongoing Projects"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Proyek Berjalan" : "Ongoing Projects"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Inisiatif konstruksi, pemeliharaan, dan energi bersih yang sedang dieksekusi dengan standar HSE tinggi."
              : "Construction, maintenance, and clean energy initiatives currently underway with rigorous HSE standards."}
          </p>
        </div>
      </section>
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {ongoing.map((o) => (
            <div key={o.title.en} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-amber-700 bg-amber-50 px-2.5 py-1 rounded">
                  <Clock className="w-3.5 h-3.5" />
                  {o.status[lang]}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                  <MapPin className="w-3.5 h-3.5" />
                  {o.location}
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#1b2d6b] mb-1.5">{o.title[lang]}</h2>
              <p className="text-sm text-gray-600">{o.desc[lang]}</p>
            </div>
          ))}
          <Link href="/projects/experiences" className="inline-flex items-center gap-1.5 text-sm font-bold text-[#294295] hover:underline pt-2">
            <span>{lang === "id" ? "Lihat Pengalaman Proyek Selesai" : "View Completed Experiences"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

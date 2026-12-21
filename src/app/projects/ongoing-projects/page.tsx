"use client";

import React from "react";
import { Clock, MapPin } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";

export default function OngoingProjectsPage() {
  const { lang } = useLang();

  const ongoing = [
    {
      title: {
        id: "Blanket Service Contract & Pemeliharaan Fasilitas Migas",
        en: "Blanket Service Contract & Oil & Gas Maintenance",
      },
      location: "Kalimantan & Jawa Timur",
      status: { id: "Sedang Berjalan", en: "In Progress" },
      desc: {
        id: "Dukungan pemeliharaan peralatan statis, perpipaan, dan pekerjaan sipil/mekanikal terpadu.",
        en: "Integrated static equipment maintenance, piping, and civil/mechanical support services.",
      },
    },
    {
      title: {
        id: "Pengembangan Portofolio PLTS Atap Industri",
        en: "Industrial Rooftop Solar (PLTS) Expansion",
      },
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
      <PageHero
        image="/images/banners/banner-ongoing.webp"
        imageAlt={lang === "id" ? "Proyek Berjalan PT Catur Elang Perkasa" : "Ongoing Projects PT Catur Elang Perkasa"}
        breadcrumb={lang === "id" ? "Beranda • Proyek • Proyek Berjalan" : "Home • Projects • Ongoing Projects"}
        title={lang === "id" ? "Proyek Berjalan" : "Ongoing Projects"}
        subtitle={
          lang === "id"
            ? "Inisiatif konstruksi, pemeliharaan, dan energi bersih yang sedang dieksekusi dengan standar HSE tinggi."
            : "Construction, maintenance, and clean energy initiatives currently underway with rigorous HSE standards."
        }
      />
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ongoing.map((o) => (
            <div
              key={o.title.en}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-amber-700 bg-amber-50 px-2.5 py-1 rounded">
                    <Clock className="w-3.5 h-3.5" />
                    {o.status[lang]}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[#1b2d6b] mb-2">{o.title[lang]}</h2>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{o.desc[lang]}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 pt-3 border-t border-gray-100">
                <MapPin className="w-3.5 h-3.5" />
                {o.location}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

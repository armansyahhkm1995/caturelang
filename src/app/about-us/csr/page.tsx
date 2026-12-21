"use client";

import React from "react";
import { HeartHandshake, Leaf, GraduationCap, Users } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";

export default function CsrPage() {
  const { lang } = useLang();

  const pillars = [
    {
      icon: GraduationCap,
      title: { id: "Pendidikan & Pengembangan SDM", en: "Education & Talent Development" },
      desc: {
        id: "Mendukung pelatihan teknis, beasiswa terbatas, dan peningkatan kompetensi generasi muda di sekitar wilayah operasional proyek.",
        en: "Supporting technical training, education initiatives, and youth competency development around project operating regions.",
      },
    },
    {
      icon: Leaf,
      title: { id: "Lingkungan & Energi Bersih", en: "Environment & Clean Energy" },
      desc: {
        id: "Menerapkan standar ISO 14001:2015, pengelolaan limbah bertanggung jawab, serta partisipasi aktif pada transisi energi surya (PLTS).",
        en: "Enforcing ISO 14001:2015 standards, responsible waste management, and active participation in solar clean energy transition.",
      },
    },
    {
      icon: Users,
      title: { id: "Pemberdayaan Masyarakat Lokal", en: "Local Community Empowerment" },
      desc: {
        id: "Mengutamakan penyerapan tenaga kerja lokal sesuai kompetensi serta kolaborasi bersama pemasok daerah.",
        en: "Prioritizing qualified local workforce participation and collaboration with regional suppliers.",
      },
    },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Tentang Kami • CSR" : "Home • About Us • CSR"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Tanggung Jawab Sosial Perusahaan (CSR)" : "Corporate Social Responsibility (CSR)"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Pertumbuhan bisnis yang berkelanjutan selalu berjalan beriringan dengan kontribusi nyata bagi masyarakat dan kelestarian lingkungan."
              : "Sustainable business growth goes hand in hand with meaningful contributions to communities and environmental stewardship."}
          </p>
        </div>
      </section>
      <AboutTabs />
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title.en} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#1b2d6b] mb-2">{p.title[lang]}</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{p.desc[lang]}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-8 p-6 rounded-xl bg-white border border-gray-200 flex items-start gap-4">
            <HeartHandshake className="w-6 h-6 text-[#294295] shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed">
              {lang === "id"
                ? "Program CSR PT Catur Elang Perkasa diintegrasikan dalam setiap pelaksanaan proyek dengan menghormati norma sosial setempat dan prinsip keberlanjutan jangka panjang."
                : "PT Catur Elang Perkasa integrates CSR programs across project execution while respecting local social norms and long-term sustainability principles."}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

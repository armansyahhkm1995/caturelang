"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Building2, Users, HeartHandshake, ShieldAlert } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";

export default function AboutUsPage() {
  const { lang } = useLang();

  const cards = [
    {
      href: "/about-us/company-overview",
      icon: Building2,
      title: { id: "Ikhtisar Perusahaan", en: "Company Overview" },
      desc: {
        id: "Sejarah sejak 1994, visi, misi, nilai inti, dan sertifikasi ISO/SMK3 kami.",
        en: "Our history since 1994, vision, mission, core values, and ISO/SMK3 certifications.",
      },
    },
    {
      href: "/about-us/team-structure",
      icon: Users,
      title: { id: "Struktur Tim", en: "Team Structure" },
      desc: {
        id: "Profil jajaran Direksi serta bagan organisasi fungsional responsif.",
        en: "Board of Directors profiles and our responsive functional org chart.",
      },
    },
    {
      href: "/about-us/csr",
      icon: HeartHandshake,
      title: { id: "CSR", en: "CSR" },
      desc: {
        id: "Komitmen sosial, pendidikan, dan pemberdayaan masyarakat di sekitar wilayah proyek.",
        en: "Social responsibility, education, and community empowerment across project regions.",
      },
    },
    {
      href: "/about-us/whistleblowing-system",
      icon: ShieldAlert,
      title: { id: "Whistleblowing System", en: "Whistleblowing System" },
      desc: {
        id: "Kanal pelaporan pelanggaran yang aman dan rahasia selaras ISO 37001:2016.",
        en: "Confidential integrity reporting channel aligned with ISO 37001:2016.",
      },
    },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Tentang Kami" : "Home • About Us"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Tentang PT Catur Elang Perkasa" : "About PT Catur Elang Perkasa"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Lebih dari tiga dekade membangun kemitraan strategis dan menghadirkan solusi konstruksi, EPC, serta energi yang andal di seluruh Indonesia."
              : "More than three decades building strategic partnerships and delivering reliable construction, EPC, and energy solutions across Indonesia."}
          </p>
        </div>
      </section>
      <AboutTabs />
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.href}
                href={c.href}
                className="group bg-white rounded-xl border border-gray-200 hover:border-[#294295] p-6 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-[#1b2d6b] mb-2">{c.title[lang]}</h2>
                  <p className="text-sm text-gray-600">{c.desc[lang]}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
                  {lang === "id" ? "Selengkapnya" : "Explore"}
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

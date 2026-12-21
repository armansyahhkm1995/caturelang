"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Tag, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";

export default function BlogPage() {
  const { lang } = useLang();

  // Topical-authority-focused EPC / HSE / Corporate articles ONLY
  const posts = [
    {
      date: "2026-12-02",
      category: { id: "O&M & Pemeliharaan", en: "O&M & Maintenance" },
      title: {
        id: "Membuat Jadwal Perencanaan Pemeliharaan yang Efektif",
        en: "Building an Effective Industrial Maintenance Schedule",
      },
      excerpt: {
        id: "Pendekatan terstruktur untuk meminimalkan downtime aset industri dan menjaga keandalan operasional di fasilitas energi.",
        en: "A structured approach to minimizing industrial asset downtime and sustaining operational reliability across energy facilities.",
      },
      href: "/services/operation-maintenance",
    },
    {
      date: "2026-10-02",
      category: { id: "Berita Perusahaan", en: "Corporate News" },
      title: {
        id: "Perubahan Susunan Direksi PT Catur Elang Perkasa",
        en: "Board of Directors Restructuring at PT Catur Elang Perkasa",
      },
      excerpt: {
        id: "Penguatan struktur kepemimpinan operasional guna mendukung ekspansi proyek EPC dan energi nasional.",
        en: "Strengthening operational leadership to support national EPC and clean energy expansion.",
      },
      href: "/about-us/team-structure",
    },
    {
      date: "2026-08-18",
      category: { id: "QHSE & Kepatuhan", en: "QHSE & Compliance" },
      title: {
        id: "Penerapan ISO 45001 & JSA Harian dalam Eksekusi Proyek EPC",
        en: "Applying ISO 45001 & Daily JSA in EPC Project Execution",
      },
      excerpt: {
        id: "Bagaimana budaya keselamatan kerja proaktif menjaga produktivitas dan target zero-incident di lapangan.",
        en: "How proactive safety culture protects productivity and zero-incident targets at project sites.",
      },
      href: "/about-us/company-overview",
    },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Blog" : "Home • Blog"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Berita & Wawasan Industri" : "News & Industry Insights"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Artikel terkurasi seputar EPC, O&M, keselamatan kerja (HSE), dan kabar resmi perusahaan untuk menjaga otoritas topik."
              : "Curated insights covering EPC, O&M, HSE safety, and official corporate updates to preserve topical authority."}
          </p>
        </div>
      </section>
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.title.en}
              href={post.href}
              className="bg-white rounded-xl border border-gray-200 hover:border-[#294295] p-6 shadow-sm flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-gray-500 mb-3">
                  <span className="inline-flex items-center gap-1 font-bold text-[#294295]">
                    <Tag className="w-3 h-3" />
                    {post.category[lang]}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[#1b2d6b] mb-2 leading-snug">{post.title[lang]}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{post.excerpt[lang]}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#294295]">
                {lang === "id" ? "Pelajari Lebih Lanjut" : "Read More"}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PROJECTS } from "@/data/content";

export default function EpcServicePage() {
  const { lang } = useLang();

  const capabilities = [
    {
      title: { en: "Engineering & Design", id: "Engineering & Desain" },
      desc: {
        en: "Front-end engineering, detailed civil, mechanical, piping, electrical, and instrumentation design aligned with project codes.",
        id: "Engineering awal hingga detail desain sipil, mekanikal, perpipaan, elektrikal, dan instrumentasi sesuai standar teknis proyek.",
      },
    },
    {
      title: { en: "Procurement & Logistics", id: "Pengadaan & Logistik" },
      desc: {
        en: "Qualified vendor sourcing, material expediting, quality inspection, and timely delivery to remote operating sites.",
        id: "Seleksi vendor terkualifikasi, percepatan pengadaan material, inspeksi mutu, serta pengiriman tepat waktu ke lokasi proyek.",
      },
    },
    {
      title: { en: "Construction & Commissioning", id: "Konstruksi & Commissioning" },
      desc: {
        en: "Multidisciplinary field execution, certified welding, hydrotesting, pre-commissioning, and safe handover.",
        id: "Eksekusi lapangan lintas disiplin, pengelasan tersertifikasi, hydrotesting, pre-commissioning, dan serah terima aman.",
      },
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#1b2d6b] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "en" ? "Home • Services • EPC" : "Beranda • Layanan • EPC"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl mb-4">
            {lang === "en"
              ? "Engineering, Procurement & Construction (EPC)"
              : "Layanan Engineering, Procurement & Construction (EPC)"}
          </h1>
          <p className="text-white/85 max-w-2xl leading-relaxed">
            {lang === "en"
              ? "An integrated, single-point EPC solution delivering high accuracy, strict QHSE discipline, and reliable asset performance across every phase of execution."
              : "Solusi EPC terintegrasi satu pintu dengan akurasi tinggi, disiplin QHSE ketat, dan kinerja aset yang andal di setiap fase pelaksanaan proyek."}
          </p>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#1b2d6b] mb-8">
            {lang === "en" ? "Core EPC Capabilities" : "Kapabilitas Utama EPC"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title.en} className="p-6 rounded-xl border border-gray-200 bg-[#f8fafc]">
                <CheckCircle2 className="w-6 h-6 text-[#294295] mb-3" />
                <h3 className="text-lg font-bold text-[#1b2d6b] mb-2">{cap.title[lang]}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{cap.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Examples — FIXES FATAL ISSUE #6: Every card links to its OWN detail page */}
      <section className="py-16 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#294295]">
              <ShieldCheck className="w-4 h-4" />
              {lang === "en" ? "Dedicated Case Studies" : "Studi Kasus Spesifik"}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1b2d6b]">
              {lang === "en" ? "Relevant EPC Project Experience" : "Pengalaman Proyek EPC Terkait"}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {lang === "en"
                ? "Click any project card below to inspect its dedicated challenge, solution, deliverables, and outcomes."
                : "Klik kartu proyek di bawah ini untuk melihat detail tantangan, solusi, deliverable, dan hasil masing-masing proyek."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#294295] shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-48 w-full bg-gray-100">
                  <Image
                    src={project.image}
                    alt={`${project.title[lang]} — ${project.client}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase text-[#294295] mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-base font-bold text-[#1b2d6b] mb-1.5">
                      {project.title[lang]}
                    </h3>
                    <p className="text-xs text-gray-500 font-medium mb-2">
                      {project.client} • {project.location}
                    </p>
                    <p className="text-sm text-gray-600">{project.summary[lang]}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
                    {lang === "en" ? "Read Case Study" : "Baca Detail Proyek"}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

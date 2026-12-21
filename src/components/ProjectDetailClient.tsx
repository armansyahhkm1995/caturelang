"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Building2, ShieldCheck } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { ProjectCase, PROJECTS } from "@/data/content";

export default function ProjectDetailClient({ project }: { project: ProjectCase }) {
  const { lang } = useLang();
  const others = PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <div>
      {/* Header */}
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/services/epc"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200 hover:text-white mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "en" ? "Back to EPC Services" : "Kembali ke Layanan EPC"}</span>
          </Link>
          <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-2">
            {project.category}
          </p>
          <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight mb-5">
            {project.title[lang]}
          </h1>
          <div className="flex flex-wrap gap-5 text-sm text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-blue-300" />
              {project.client}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-300" />
              {project.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-300" />
              {project.year}
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative h-64 sm:h-96 w-full rounded-xl overflow-hidden shadow-md mb-10 bg-gray-100">
            <Image
              src={project.image}
              alt={`${project.title[lang]} — ${project.client}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 960px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            <div className="p-6 rounded-xl bg-red-50/60 border border-red-100">
              <h2 className="text-lg font-bold text-[#c81e2b] mb-2">
                {lang === "en" ? "Project Challenge" : "Tantangan Proyek"}
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">{project.challenge[lang]}</p>
            </div>
            <div className="p-6 rounded-xl bg-[#eef2ff] border border-blue-100">
              <h2 className="text-lg font-bold text-[#1b2d6b] mb-2">
                {lang === "en" ? "CEP Solution" : "Solusi CEP"}
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">{project.solution[lang]}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h2 className="text-lg font-bold text-[#1b2d6b] mb-4">
                {lang === "en" ? "Key Scope & Deliverables" : "Ruang Lingkup & Deliverable"}
              </h2>
              <ul className="space-y-3">
                {project.deliverables[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-[#294295] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#1b2d6b] mb-4">
                {lang === "en" ? "Verified Outcomes" : "Hasil Pelaksanaan"}
              </h2>
              <ul className="space-y-3">
                {project.outcomes[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-xl bg-[#1b2d6b] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold">
                {lang === "en" ? "Planning a similar project?" : "Merencanakan proyek serupa?"}
              </h3>
              <p className="text-sm text-white/80">
                {lang === "en"
                  ? "Discuss technical scope and pre-qualification with our engineering team."
                  : "Diskusikan kebutuhan teknis dan prakualifikasi bersama tim engineering kami."}
              </p>
            </div>
            <Link
              href="/contact-us"
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white text-sm font-bold transition-colors"
            >
              <span>{lang === "en" ? "Request Consultation" : "Konsultasi Proyek"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-12 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#1b2d6b] mb-6">
            {lang === "en" ? "Other EPC Case Studies" : "Studi Kasus Proyek Lainnya"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {others.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="bg-white rounded-xl p-5 border border-gray-200 hover:border-[#294295] transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#294295] mb-1">{p.category}</p>
                  <h3 className="text-base font-bold text-[#1b2d6b] mb-1">{p.title[lang]}</h3>
                  <p className="text-xs text-gray-500">{p.client} • {p.location}</p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#294295]">
                  {lang === "en" ? "View Project" : "Lihat Proyek"}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

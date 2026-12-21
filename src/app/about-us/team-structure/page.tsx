"use client";

import React from "react";
import { Users, ShieldCheck, CalendarCheck2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";
import { LEADERSHIP, ORG_STRUCTURE } from "@/data/content";

export default function TeamStructurePage() {
  const { lang } = useLang();

  return (
    <div>
      {/* Header */}
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "en" ? "Home • About Us • Team Structure" : "Beranda • Tentang Kami • Struktur Tim"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "en" ? "Leadership & Team Structure" : "Struktur Pimpinan & Organisasi"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "en"
              ? "Transparent governance backed by experienced directors and dedicated functional leads—rendered in accessible, mobile-friendly HTML."
              : "Tata kelola transparan yang dipimpin direksi berpengalaman dan kepala fungsi khusus—ditampilkan dalam format HTML responsif ramah mobile."}
          </p>
        </div>
      </section>

      {/* Consistent Sub-Navigation Tabs across About Us */}
      <AboutTabs />

      {/* 1. Board of Directors Cards (Names + Placeholder Portraits ready for official photos) */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1b2d6b]">
                {lang === "en" ? "Board of Directors" : "Dewan Direksi"}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {lang === "en"
                  ? "Public leadership profiles build trust during enterprise tender pre-qualification."
                  : "Profil pimpinan yang terbuka meningkatkan kepercayaan saat prakualifikasi tender enterprise."}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#294295] bg-[#eef2ff] px-3 py-1.5 rounded-full self-start">
              <CalendarCheck2 className="w-3.5 h-3.5" />
              {lang === "en" ? "Updated: October 2026" : "Diperbarui: Oktober 2026"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {LEADERSHIP.map((person) => (
              <div
                key={person.name}
                className="flex flex-col sm:flex-row gap-5 p-6 rounded-xl border border-gray-200 bg-[#f8fafc]"
              >
                <div
                  className="w-20 h-20 rounded-full bg-[#294295] text-white font-extrabold text-xl flex items-center justify-center shrink-0 shadow-sm"
                  aria-label={`Portrait placeholder for ${person.name}`}
                >
                  {person.initials}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1b2d6b]">{person.name}</h3>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#c81e2b] mb-2">
                    {person.role[lang]}
                  </p>
                  <p className="text-sm text-gray-600 leading-relaxed">{person.bio[lang]}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 2. Responsive HTML/CSS Functional Org Chart — FIXES typos (Advisory, Finance, BOARD OF DIRECTORS) & mobile readability */}
          <div className="rounded-2xl border border-gray-200 bg-[#f8fafc] p-6 sm:p-10">
            <div className="text-center mb-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#294295] mb-2">
                <Users className="w-4 h-4" />
                {lang === "en" ? "Functional Organization Chart" : "Bagan Organisasi Fungsional"}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1b2d6b]">
                {ORG_STRUCTURE.topLevel[lang]}
              </h2>
              <p className="text-xs text-gray-500 mt-1">{ORG_STRUCTURE.updatedNote[lang]}</p>
            </div>

            {/* Top Box */}
            <div className="flex justify-center">
              <div className="px-8 py-4 rounded-xl bg-[#294295] text-white font-bold text-sm sm:text-base shadow-md text-center">
                {ORG_STRUCTURE.topLevel[lang]}
              </div>
            </div>

            <div className="w-px h-8 bg-[#294295]/40 mx-auto" />

            {/* Advisory / VP Layer */}
            <div className="mb-8">
              <p className="text-center text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-3">
                {lang === "en" ? "Executive & VP Functions" : "Fungsi Eksekutif & VP"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {ORG_STRUCTURE.staffFunctions.map((fn) => (
                  <div
                    key={fn.en}
                    className="p-4 rounded-lg bg-white border border-gray-200 text-center shadow-sm flex items-center justify-center min-h-[68px]"
                  >
                    <p className="text-xs sm:text-sm font-semibold text-[#1b2d6b]">{fn[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-px h-6 bg-[#294295]/40 mx-auto mb-6" />

            {/* Management Layer */}
            <div>
              <p className="text-center text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-3">
                {lang === "en" ? "Operational Management" : "Manajemen Operasional"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {ORG_STRUCTURE.managers.map((mgr) => (
                  <div
                    key={mgr.en}
                    className="p-4 rounded-lg bg-white border-t-4 border-t-[#294295] border-x border-b border-gray-200 text-center shadow-sm flex items-center justify-center min-h-[68px]"
                  >
                    <p className="text-xs sm:text-sm font-semibold text-gray-800">{mgr[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-gray-200 flex items-center justify-center gap-2 text-xs text-gray-600 text-center">
              <ShieldCheck className="w-4 h-4 text-[#294295] shrink-0" />
              <span>
                {lang === "en"
                  ? "Functional roles below Director level are kept privacy-safe while remaining 100% readable by mobile users and search engines."
                  : "Peran fungsional di bawah level Direksi dijaga privasinya namun tetap 100% terbaca oleh pengguna mobile dan mesin pencari."}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

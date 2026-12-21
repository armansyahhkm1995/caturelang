"use client";

import React from "react";
import Link from "next/link";
import { Briefcase, MapPin, Clock, ExternalLink, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";
import { JOB_OPENINGS, SITE_CONFIG } from "@/data/content";

export default function CareersPage() {
  const { lang } = useLang();

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "en" ? "Home • Careers" : "Beranda • Karier"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "en" ? "Build Your Career With Us" : "Bangun Karier Bersama Kami"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "en"
              ? "Explore open engineering, QHSE, and project roles directly on our site before leaving to external platforms."
              : "Jelajahi posisi terbuka di bidang engineering, QHSE, dan proyek langsung di website kami sebelum berpindah ke platform eksternal."}
          </p>
        </div>
      </section>

      <AboutTabs />

      {/* Dedicated Internal Job Board — FIXES FATAL ISSUE #7 */}
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-[#1b2d6b]">
                {lang === "en" ? "Current Open Positions" : "Lowongan Kerja Tersedia"}
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                {lang === "en"
                  ? "Representative openings for prototype demonstration."
                  : "Contoh daftar posisi terbuka untuk kebutuhan prototipe."}
              </p>
            </div>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#294295] hover:underline"
            >
              <span>{lang === "en" ? "Official LinkedIn Page" : "Halaman LinkedIn Resmi"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="space-y-4">
            {JOB_OPENINGS.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-[#294295] transition-colors shadow-sm"
              >
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wide text-[#294295] bg-[#eef2ff] px-2.5 py-1 rounded">
                    {job.department[lang]}
                  </span>
                  <h3 className="text-lg font-bold text-[#1b2d6b]">{job.title[lang]}</h3>
                  <p className="text-sm text-gray-600 max-w-2xl">{job.summary[lang]}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-gray-500 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {job.type[lang]}
                    </span>
                  </div>
                </div>
                <Link
                  href="/contact-us"
                  className="shrink-0 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white text-sm font-semibold transition-colors"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>{lang === "en" ? "Apply / Inquire" : "Lamar / Tanya"}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Secondary External Fallback */}
          <div className="mt-10 p-6 rounded-xl bg-white border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-[#1b2d6b]">
                {lang === "en" ? "Want to check updates on LinkedIn?" : "Ingin memantau pembaruan di LinkedIn?"}
              </h3>
              <p className="text-sm text-gray-600">
                {lang === "en"
                  ? "Follow our single verified corporate LinkedIn profile for future recruitment notices."
                  : "Ikuti satu profil LinkedIn resmi perusahaan kami untuk informasi rekrutmen terbaru."}
              </p>
            </div>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[#294295] text-[#294295] hover:bg-[#eef2ff] text-sm font-bold transition-colors"
            >
              <span>{lang === "en" ? "Visit LinkedIn" : "Kunjungi LinkedIn"}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

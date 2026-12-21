"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";
import { CERTIFICATIONS, SITE_CONFIG } from "@/data/content";

export default function DownloadCompanyProfilePage() {
  const { lang } = useLang();

  const highlights = [
    { en: "Established in 1994 (30+ years experience)", id: "Berdiri sejak 1994 (pengalaman 30+ tahun)" },
    { en: "40+ project locations across Indonesia", id: "40+ lokasi proyek di seluruh Indonesia" },
    { en: "ISO 9001, 14001, 45001, 37001 & SMK3 certified", id: "Tersertifikasi ISO 9001, 14001, 45001, 37001 & SMK3" },
    { en: "Track record with Pertamina, ExxonMobil, Chevron & PLN", id: "Rekam jejak bersama Pertamina, ExxonMobil, Chevron & PLN" },
  ];

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "en" ? "Home • Company Profile" : "Beranda • Profil Perusahaan"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "en" ? "Instant Company Profile & Credentials" : "Profil Perusahaan & Kredensial Instan"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "en"
              ? "Fast pre-qualification access without a 5-field mandatory gate—built for busy procurement and engineering teams."
              : "Akses prakualifikasi cepat tanpa hambatan form 5 kolom—dirancang untuk tim procurement dan engineering."}
          </p>
        </div>
      </section>

      <AboutTabs />

      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-10 shadow-sm mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-200">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#294295]">
                  <ShieldCheck className="w-4 h-4" />
                  {lang === "en" ? "Zero-Friction Access" : "Akses Tanpa Hambatan"}
                </span>
                <h2 className="text-2xl font-bold text-[#1b2d6b]">
                  {SITE_CONFIG.companyName} — {lang === "en" ? "Company Profile" : "Profil Perusahaan"}
                </h2>
                <p className="text-sm text-gray-600 max-w-xl">
                  {lang === "en"
                    ? "Review our key capabilities, HSE certifications, and major project track record instantly before requesting a custom tender dossier."
                    : "Tinjau kapabilitas utama, sertifikasi HSE, dan rekam jejak proyek besar kami secara instan sebelum meminta dokumen tender khusus."}
                </p>
              </div>
              <div className="flex flex-col gap-2.5 shrink-0">
                <a
                  href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                    lang === "en"
                      ? "Hello PT Catur Elang Perkasa team, please share the latest Company Profile PDF for vendor pre-qualification."
                      : "Halo tim PT Catur Elang Perkasa, mohon kirimkan PDF Company Profile terbaru untuk prakualifikasi vendor."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white font-bold text-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>{lang === "en" ? "Request PDF via WhatsApp" : "Minta PDF via WhatsApp"}</span>
                </a>
                <Link
                  href="/contact-us"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md border border-gray-300 text-gray-700 hover:border-[#294295] hover:text-[#294295] font-semibold text-sm transition-colors"
                >
                  <span>{lang === "en" ? "Request Custom Tender Pack" : "Minta Dokumen Tender"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {highlights.map((h) => (
                <div key={h.en} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>{h[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.name} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                <Image
                  src={cert.img}
                  alt={cert.name}
                  width={64}
                  height={64}
                  className="w-14 h-14 object-contain mx-auto mb-2"
                />
                <p className="text-xs font-bold text-[#1b2d6b]">{cert.name}</p>
                <p className="text-[11px] text-gray-500">{cert.label[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

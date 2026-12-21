"use client";

import React, { useState } from "react";
import { ShieldAlert, Lock, CheckCircle2, Send, Upload } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";

export default function WhistleblowingPage() {
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div>
      <PageHero
        image="/images/banners/banner-wbs.webp"
        imageAlt="Whistleblowing System PT Catur Elang Perkasa"
        breadcrumb={
          lang === "id"
            ? "Beranda • Tentang Kami • Whistleblowing System"
            : "Home • About Us • Whistleblowing System"
        }
        title="Whistleblowing System (WBS)"
        subtitle={
          lang === "id"
            ? "Kanal pelaporan pelanggaran yang aman, objektif, dan rahasia sebagai wujud penerapan ISO 37001:2016 (Sistem Manajemen Anti-Penyuapan)."
            : "A secure, objective, and confidential reporting channel upholding ISO 37001:2016 (Anti-Bribery Management System)."
        }
      />

      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-3.5">
            <Lock className="w-6 h-6 text-[#294295] shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700 leading-relaxed space-y-1">
              <p className="font-bold text-[#1b2d6b]">
                {lang === "id" ? "Jaminan Kerahasiaan Pelapor" : "Whistleblower Confidentiality Guarantee"}
              </p>
              <p>
                {lang === "id"
                  ? "Identitas pelapor dilindungi sepenuhnya dan laporan ditangani secara independen oleh unit kepatuhan."
                  : "Reporter identity is strictly protected and every report is reviewed independently by the compliance unit."}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h2 className="text-xl font-bold text-[#1b2d6b]">
                  {lang === "id" ? "Laporan Tercatat (Demo)" : "Report Logged (Demo)"}
                </h2>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                  {lang === "id"
                    ? "Pada versi produksi, laporan diteruskan terenkripsi ke komite kepatuhan internal."
                    : "In production, reports are routed securely to the internal compliance committee."}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-5 py-2.5 rounded-md bg-[#294295] text-white text-sm font-semibold cursor-pointer"
                >
                  {lang === "id" ? "Buat Laporan Baru" : "Submit Another Report"}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="flex items-center gap-2 text-[#1b2d6b] font-bold text-lg mb-1">
                  <ShieldAlert className="w-5 h-5 text-[#c81e2b]" />
                  <h2>{lang === "id" ? "Formulir Pelaporan Pelanggaran" : "Integrity Violation Report Form"}</h2>
                </div>

                {/* Exact fields matching existing caturelang.com/wbs/ form */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="wbs-form-name" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "id" ? "Nama (Opsional)" : "Name (Optional)"}
                    </label>
                    <input
                      id="wbs-form-name"
                      name="wbs-form-name"
                      type="text"
                      placeholder={lang === "id" ? "Nama (Opsional)" : "Name (Optional)"}
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                    />
                  </div>
                  <div>
                    <label htmlFor="wbs-form-no-telp" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "id" ? "No. Telepon (62) *" : "No Telp (62) *"}
                    </label>
                    <input
                      id="wbs-form-no-telp"
                      name="wbs-form-no-telp"
                      type="tel"
                      pattern="[06789][0-9]{9,14}"
                      required
                      placeholder={lang === "id" ? "No. Telepon (62)" : "No Telp (62)"}
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="wbs-form-email" className="block text-xs font-bold text-gray-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      id="wbs-form-email"
                      name="wbs-form-email"
                      type="email"
                      required
                      placeholder="Email"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                    />
                  </div>
                  <div>
                    <label htmlFor="wbs-form-location" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "id" ? "Lokasi *" : "Location *"}
                    </label>
                    <input
                      id="wbs-form-location"
                      name="wbs-form-location"
                      type="text"
                      required
                      placeholder={lang === "id" ? "Lokasi kejadian" : "Location"}
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                    />
                  </div>
                  <div>
                    <label htmlFor="wbs-form-date" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "id" ? "Tanggal Pelanggaran" : "Date of Violation"}
                    </label>
                    <input
                      id="wbs-form-date"
                      name="wbs-form-date"
                      type="date"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="wbs-form-description" className="block text-xs font-bold text-gray-700 mb-1.5">
                    {lang === "id" ? "Deskripsi *" : "Description *"}
                  </label>
                  <textarea
                    id="wbs-form-description"
                    name="wbs-form-desc"
                    rows={4}
                    required
                    placeholder={
                      lang === "id"
                        ? "Jelaskan kronologi kejadian secara lengkap..."
                        : "Describe the incident clearly..."
                    }
                    className="w-full p-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                  />
                </div>

                <div>
                  <label htmlFor="wbs-form-file" className="block text-xs font-bold text-gray-700 mb-1.5">
                    {lang === "id" ? "Bukti Pendukung *" : "Supporting Evidence *"}
                  </label>
                  <label
                    htmlFor="wbs-form-file"
                    className="w-full min-h-[56px] px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 hover:border-[#294295] bg-gray-50 flex items-center justify-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer transition-colors"
                  >
                    <Upload className="w-4 h-4 text-[#294295]" />
                    <span>
                      {fileName ??
                        (lang === "id"
                          ? "Pilih file (PNG, JPG, PDF, ZIP)"
                          : "Choose file (PNG, JPG, PDF, ZIP)")}
                    </span>
                  </label>
                  <input
                    id="wbs-form-file"
                    name="wbs-form-file"
                    type="file"
                    accept="image/png, image/jpg, image/jpeg, application/pdf, application/zip, application/x-zip, application/x-zip-compressed"
                    required
                    className="sr-only"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    {lang === "id"
                      ? "*Harap lampirkan bukti dalam format .zip jika ingin mengunggah lebih dari satu file."
                      : "*Please attach the proof as a zip file if you want to attach multiple files."}
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white font-bold text-sm cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === "id" ? "Kirim" : "Submit"}</span>
                </button>
                <p className="text-center text-xs text-gray-600 pt-1">
                  {lang === "id"
                    ? "Atau Anda juga dapat mengirimkan laporan secara langsung melalui email ke "
                    : "Or you can send your report directly via email to "}
                  <a
                    href="mailto:lapor@caturelang.co.id"
                    className="font-bold text-[#294295] hover:underline"
                  >
                    lapor@caturelang.co.id
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

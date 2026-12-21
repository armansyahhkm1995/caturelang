"use client";

import React, { useState } from "react";
import { ShieldAlert, Lock, CheckCircle2, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";

export default function WhistleblowingPage() {
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id"
              ? "Beranda • Tentang Kami • Whistleblowing System"
              : "Home • About Us • Whistleblowing System"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Whistleblowing System (WBS)
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Kanal pelaporan pelanggaran yang aman, objektif, dan rahasia sebagai wujud penerapan ISO 37001:2016 (Sistem Manajemen Anti-Penyuapan)."
              : "A secure, objective, and confidential reporting channel upholding ISO 37001:2016 (Anti-Bribery Management System)."}
          </p>
        </div>
      </section>
      <AboutTabs />

      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4">
            <Lock className="w-6 h-6 text-[#294295] shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700 leading-relaxed space-y-1">
              <p className="font-bold text-[#1b2d6b]">
                {lang === "id" ? "Jaminan Kerahasiaan Pelapor" : "Whistleblower Confidentiality Guarantee"}
              </p>
              <p>
                {lang === "id"
                  ? "Identitas pelapor dilindungi sepenuhnya dan laporan dapat disampaikan secara anonim. Setiap laporan ditangani secara independen oleh unit kepatuhan."
                  : "Reporter identity is strictly protected and anonymous submissions are welcome. Every report is reviewed independently by the compliance unit."}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="wbs-name" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "id" ? "Nama (Opsional / Anonim)" : "Name (Optional / Anonymous)"}
                    </label>
                    <input id="wbs-name" type="text" className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]" />
                  </div>
                  <div>
                    <label htmlFor="wbs-cat" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "id" ? "Kategori Pelanggaran *" : "Violation Category *"}
                    </label>
                    <select id="wbs-cat" required className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#294295]">
                      <option value="bribery">{lang === "id" ? "Suap / Gratifikasi" : "Bribery / Gratification"}</option>
                      <option value="fraud">{lang === "id" ? "Kecurangan (Fraud)" : "Fraud"}</option>
                      <option value="safety">{lang === "id" ? "Pelanggaran K3 / HSE" : "HSE / Safety Violation"}</option>
                      <option value="ethics">{lang === "id" ? "Pelanggaran Kode Etik" : "Code of Ethics Violation"}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="wbs-detail" className="block text-xs font-bold text-gray-700 mb-1.5">
                    {lang === "id" ? "Kronologi Kejadian *" : "Incident Chronology *"}
                  </label>
                  <textarea id="wbs-detail" rows={5} required className="w-full p-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]" placeholder={lang === "id" ? "Sertakan waktu, lokasi, dan pihak terkait jika diketahui..." : "Include time, location, and parties involved if known..."} />
                </div>
                <button type="submit" className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white font-bold text-sm cursor-pointer">
                  <Send className="w-4 h-4" />
                  <span>{lang === "id" ? "Kirim Laporan Rahasia" : "Submit Confidential Report"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

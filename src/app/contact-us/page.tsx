"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import AboutTabs from "@/components/AboutTabs";
import { SITE_CONFIG } from "@/data/content";

export default function ContactUsPage() {
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "en" ? "Home • Contact Us" : "Beranda • Kontak Kami"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "en" ? "Formal Tender & Project Inquiry" : "Permintaan Tender & Konsultasi Resmi"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "en"
              ? "Use this formal channel for RFQ submissions, NDAs, and vendor pre-qualification. For quick questions, use our direct WhatsApp button."
              : "Gunakan jalur resmi ini untuk pengajuan RFQ, NDA, dan prakualifikasi vendor. Untuk pertanyaan cepat, gunakan tombol WhatsApp langsung."}
          </p>
        </div>
      </section>

      <AboutTabs />

      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Direct Zero-Click Corporate Contact */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm space-y-5">
              <h2 className="text-xl font-bold text-[#1b2d6b]">
                {lang === "en" ? "Direct Corporate Contacts" : "Kontak Resmi Perusahaan"}
              </h2>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-500">
                    {lang === "en" ? "Head Office" : "Kantor Pusat"}
                  </p>
                  <a
                    href={SITE_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-800 hover:text-[#294295] font-medium"
                  >
                    {SITE_CONFIG.address}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-500">
                    {lang === "en" ? "Phone / Fax" : "Telepon / Fax"}
                  </p>
                  <a href={SITE_CONFIG.phoneHref} className="text-sm text-[#1b2d6b] font-bold hover:underline block">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                  <p className="text-xs text-gray-500">Fax: {SITE_CONFIG.faxDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-500">
                    {lang === "en" ? "Corporate Email" : "Email Korporat"}
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-[#1b2d6b] font-bold hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-gray-100">
                <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed">
                  {lang === "en"
                    ? "Response SLA: Our Business Development team replies to formal inquiries within 1 business day (Mon–Fri, 08:00–17:00 WIB)."
                    : "SLA Respons: Tim Pengembangan Bisnis kami membalas permintaan resmi dalam 1×24 jam kerja (Senin–Jumat, 08.00–17.00 WIB)."}
                </p>
              </div>
            </div>
          </div>

          {/* Concise RFQ Form (5 essential fields instead of bloated duplicate forms) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h2 className="text-xl font-bold text-[#1b2d6b]">
                    {lang === "en" ? "Inquiry Received (Demo)" : "Permintaan Diterima (Demo)"}
                  </h2>
                  <p className="text-sm text-gray-600 max-w-md mx-auto">
                    {lang === "en"
                      ? "In production, this form routes directly to the BD/Tender inbox with an automated confirmation email."
                      : "Pada versi produksi, form ini diteruskan langsung ke email BD/Tender disertai konfirmasi otomatis."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-5 py-2.5 rounded-md bg-[#294295] text-white text-sm font-semibold cursor-pointer"
                  >
                    {lang === "en" ? "Send Another Inquiry" : "Kirim Pesan Lain"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-bold text-[#1b2d6b] mb-2">
                    {lang === "en" ? "Send a Project Brief / RFQ" : "Kirim Ringkasan Proyek / RFQ"}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-bold text-gray-700 mb-1.5">
                        {lang === "en" ? "Full Name *" : "Nama Lengkap *"}
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                        placeholder={lang === "en" ? "Your name" : "Nama Anda"}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-gray-700 mb-1.5">
                        {lang === "en" ? "Work Email *" : "Email Perusahaan *"}
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                        placeholder="name@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-xs font-bold text-gray-700 mb-1.5">
                        {lang === "en" ? "Company *" : "Perusahaan *"}
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                        placeholder={lang === "en" ? "Company name" : "Nama perusahaan"}
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-xs font-bold text-gray-700 mb-1.5">
                        {lang === "en" ? "Service Needed *" : "Layanan yang Dibutuhkan *"}
                      </label>
                      <select
                        id="service"
                        required
                        className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      >
                        <option value="epc">EPC (Engineering, Procurement, Construction)</option>
                        <option value="construction">{lang === "en" ? "General Construction" : "Konstruksi Umum"}</option>
                        <option value="om">Operation & Maintenance (O&M)</option>
                        <option value="investment">{lang === "en" ? "Energy Investment / Solar" : "Investasi Energi / PLTS"}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-gray-700 mb-1.5">
                      {lang === "en" ? "Project Scope / Message *" : "Ringkasan Kebutuhan Proyek *"}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      className="w-full p-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      placeholder={
                        lang === "en"
                          ? "Briefly describe location, timeline, and scope..."
                          : "Jelaskan singkat lokasi, jadwal, dan ruang lingkup proyek..."
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === "en" ? "Submit Formal Inquiry" : "Kirim Permintaan Resmi"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

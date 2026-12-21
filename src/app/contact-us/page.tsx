"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import { SITE_CONFIG } from "@/data/content";

function ContactFormInner() {
  const { lang } = useLang();
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");
  const [service, setService] = useState("epc");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (topicParam === "company-profile") {
      setService("company-profile");
    }
  }, [topicParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="py-12 text-center space-y-3">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h2 className="text-xl font-bold text-[#1b2d6b]">
          {service === "company-profile"
            ? lang === "id"
              ? "Permintaan Profil Perusahaan Diterima"
              : "Company Profile Request Received"
            : lang === "id"
              ? "Pertanyaan Anda Diterima"
              : "Inquiry Received"}
        </h2>
        <p className="text-sm text-gray-600 max-w-md mx-auto">
          {service === "company-profile"
            ? lang === "id"
              ? "Pada versi produksi, tautan PDF Company Profile langsung dikirim ke email Anda dan tercatat di CRM tim sales."
              : "In production, the Company Profile PDF link is sent straight to your email and logged in the sales CRM."
            : lang === "id"
              ? "Pada versi produksi, form ini diteruskan langsung ke email BD/Tender disertai konfirmasi otomatis."
              : "In production, this form routes directly to the BD/Tender inbox with an automated confirmation email."}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 px-5 py-2.5 rounded-md bg-[#294295] text-white text-sm font-semibold cursor-pointer"
        >
          {lang === "id" ? "Kirim Pertanyaan Lain" : "Send Another Inquiry"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold text-[#1b2d6b] mb-2">
        {lang === "id" ? "Kirim Pertanyaan Anda" : "Send Your Inquiry"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-xs font-bold text-gray-700 mb-1.5">
            {lang === "id" ? "Nama Lengkap *" : "Full Name *"}
          </label>
          <input
            id="name"
            type="text"
            required
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
            placeholder={lang === "id" ? "Nama Anda" : "Your name"}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-bold text-gray-700 mb-1.5">
            {lang === "id" ? "Email Perusahaan *" : "Work Email *"}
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
            {lang === "id" ? "Perusahaan *" : "Company *"}
          </label>
          <input
            id="company"
            type="text"
            required
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
            placeholder={lang === "id" ? "Nama perusahaan" : "Company name"}
          />
        </div>
        <div>
          <label htmlFor="service" className="block text-xs font-bold text-gray-700 mb-1.5">
            {lang === "id" ? "Kebutuhan / Topik *" : "Inquiry Topic *"}
          </label>
          <select
            id="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#294295]"
          >
            <option value="company-profile">
              {lang === "id" ? "Permintaan Profil Perusahaan (PDF)" : "Company Profile Request (PDF)"}
            </option>
            <option value="epc">EPC (Engineering, Procurement, Construction)</option>
            <option value="construction">
              {lang === "id" ? "Konstruksi Umum" : "General Construction"}
            </option>
            <option value="om">Operation & Maintenance (O&M)</option>
            <option value="investment">
              {lang === "id" ? "Investasi Energi / PLTS" : "Energy Investment / Solar"}
            </option>
            <option value="general">
              {lang === "id" ? "Pertanyaan Umum Lainnya" : "Other General Inquiry"}
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-bold text-gray-700 mb-1.5">
          {lang === "id" ? "Pesan / Pertanyaan Anda *" : "Your Message / Inquiry *"}
        </label>
        <textarea
          id="message"
          rows={4}
          required
          className="w-full p-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
          placeholder={
            service === "company-profile"
              ? lang === "id"
                ? "Tuliskan kebutuhan prakualifikasi atau dokumen tambahan yang diperlukan..."
                : "Share your pre-qualification context or any additional documents needed..."
              : lang === "id"
                ? "Tuliskan pertanyaan atau ringkasan kebutuhan proyek Anda..."
                : "Write your question or brief project scope..."
          }
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white font-bold text-sm transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>
          {service === "company-profile"
            ? lang === "id"
              ? "Minta Profil Perusahaan"
              : "Request Company Profile"
            : lang === "id"
              ? "Kirim Pertanyaan"
              : "Submit Inquiry"}
        </span>
      </button>
    </form>
  );
}

export default function ContactUsPage() {
  const { lang } = useLang();

  return (
    <div>
      <PageHero
        image="/images/banners/banner-contact.webp"
        imageAlt={lang === "id" ? "Kontak PT Catur Elang Perkasa" : "Contact PT Catur Elang Perkasa"}
        breadcrumb={lang === "id" ? "Beranda • Kontak Kami" : "Home • Contact Us"}
        title={lang === "id" ? "Kontak & Konsultasi Resmi" : "Official Contact & Inquiry"}
        subtitle={
          lang === "id"
            ? "Gunakan jalur resmi ini untuk permintaan Company Profile, pengajuan RFQ/tender, dan pertanyaan bisnis lainnya. Untuk respons cepat, gunakan tombol WhatsApp langsung."
            : "Use this official channel for Company Profile requests, RFQ/tender submissions, and business inquiries. For quick replies, use our direct WhatsApp button."
        }
      />

      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-[#1b2d6b]">
                  {lang === "id" ? "Kontak Resmi Perusahaan" : "Direct Corporate Contacts"}
                </h2>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase text-gray-500">
                    {lang === "id" ? "Kantor Pusat" : "Head Office"}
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
                    {lang === "id" ? "Telepon / Fax" : "Phone / Fax"}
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
                    {lang === "id" ? "Email Korporat" : "Corporate Email"}
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-[#1b2d6b] font-bold hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              </div>

              <div className="flex items-start gap-3 pt-4 border-t border-gray-100">
                <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs text-gray-600 leading-relaxed">
                  {lang === "id"
                    ? "SLA Respons: Tim Pengembangan Bisnis kami membalas permintaan resmi dalam 1×24 jam kerja (Senin–Jumat, 08.00–17.00 WIB)."
                    : "Response SLA: Our Business Development team replies to formal inquiries within 1 business day (Mon–Fri, 08:00–17:00 WIB)."}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm">
              <Suspense fallback={<div className="py-8 text-sm text-gray-500">Loading form...</div>}>
                <ContactFormInner />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

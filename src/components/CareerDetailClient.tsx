"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, Briefcase, CheckCircle2, Upload, Send } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { JobOpening } from "@/data/content";
import PageHero from "@/components/PageHero";

export default function CareerDetailClient({ job }: { job: JobOpening }) {
  const { lang } = useLang();
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  return (
    <div>
      <PageHero
        image="/images/banners/banner-careers.webp"
        imageAlt={job.title[lang]}
        breadcrumb={lang === "id" ? `Beranda • Karier • ${job.title.id}` : `Home • Careers • ${job.title.en}`}
        title={job.title[lang]}
        subtitle={job.summary[lang]}
      />

      <section className="py-12 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#294295] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === "id" ? "Kembali ke Daftar Lowongan" : "Back to Open Positions"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Job Description (Left Column — JobStreet / Glints style) */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-8">
              <div className="flex flex-wrap gap-3 pb-6 border-b border-gray-100 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eef2ff] text-[#294295]">
                  <Briefcase className="w-3.5 h-3.5" />
                  {job.department[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 text-gray-700">
                  <MapPin className="w-3.5 h-3.5" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">
                  <Clock className="w-3.5 h-3.5" />
                  {job.type[lang]}
                </span>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#1b2d6b] mb-3">
                  {lang === "id" ? "Tanggung Jawab Utama" : "Key Responsibilities"}
                </h2>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  {job.responsibilities[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#294295] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-lg font-bold text-[#1b2d6b] mb-3">
                  {lang === "id" ? "Kualifikasi & Persyaratan" : "Requirements & Qualifications"}
                </h2>
                <ul className="space-y-2.5 text-sm text-gray-700">
                  {job.requirements[lang].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Dedicated Application Form (Right Column Sticky) */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h2 className="text-xl font-bold text-[#1b2d6b]">
                    {lang === "id" ? "Lamaran Berhasil Dikirim" : "Application Submitted"}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {lang === "id"
                      ? `Terima kasih telah melamar posisi ${job.title.id}. Tim HR kami akan menghubungi kandidat terpilih.`
                      : `Thank you for applying for ${job.title.en}. Our HR team will contact shortlisted candidates.`}
                  </p>
                  <Link
                    href="/careers"
                    className="inline-flex mt-3 px-5 py-2.5 rounded-md bg-[#294295] text-white text-sm font-semibold"
                  >
                    {lang === "id" ? "Lihat Lowongan Lain" : "Browse Other Roles"}
                  </Link>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <h2 className="text-lg font-bold text-[#1b2d6b]">
                      {lang === "id" ? "Formulir Lamaran Kerja" : "Job Application Form"}
                    </h2>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {lang === "id"
                        ? "Lengkapi data singkat di bawah ini untuk melamar."
                        : "Fill in your details below to apply directly."}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="cand-name" className="block text-xs font-bold text-gray-700 mb-1">
                      {lang === "id" ? "Nama Lengkap *" : "Full Name *"}
                    </label>
                    <input
                      id="cand-name"
                      type="text"
                      required
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      placeholder={lang === "id" ? "Nama sesuai KTP" : "Your full name"}
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-email" className="block text-xs font-bold text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      id="cand-email"
                      type="email"
                      required
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      placeholder="nama@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-phone" className="block text-xs font-bold text-gray-700 mb-1">
                      {lang === "id" ? "No. WhatsApp / Telepon *" : "Phone / WhatsApp *"}
                    </label>
                    <input
                      id="cand-phone"
                      type="tel"
                      required
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      placeholder="+62 812 xxxx xxxx"
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-cv" className="block text-xs font-bold text-gray-700 mb-1">
                      {lang === "id" ? "Unggah CV (PDF/DOC, Maks. 5MB) *" : "Upload CV (PDF/DOC, Max 5MB) *"}
                    </label>
                    <label
                      htmlFor="cand-cv"
                      className="w-full min-h-[56px] px-4 py-3 rounded-lg border-2 border-dashed border-gray-300 hover:border-[#294295] bg-gray-50 flex items-center justify-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer transition-colors"
                    >
                      <Upload className="w-4 h-4 text-[#294295]" />
                      <span>
                        {fileName ??
                          (lang === "id" ? "Pilih file CV Anda" : "Choose your CV file")}
                      </span>
                    </label>
                    <input
                      id="cand-cv"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      required
                      className="sr-only"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-link" className="block text-xs font-bold text-gray-700 mb-1">
                      {lang === "id" ? "Link LinkedIn / Portofolio (Opsional)" : "LinkedIn / Portfolio URL (Optional)"}
                    </label>
                    <input
                      id="cand-link"
                      type="url"
                      className="w-full min-h-[44px] px-3.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      placeholder="https://linkedin.com/in/..."
                    />
                  </div>

                  <div>
                    <label htmlFor="cand-note" className="block text-xs font-bold text-gray-700 mb-1">
                      {lang === "id" ? "Catatan Singkat / Cover Note" : "Short Cover Note"}
                    </label>
                    <textarea
                      id="cand-note"
                      rows={3}
                      className="w-full p-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#294295]"
                      placeholder={
                        lang === "id"
                          ? "Ceritakan singkat pengalaman relevan Anda..."
                          : "Briefly highlight your relevant experience..."
                      }
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white font-bold text-sm transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === "id" ? "Kirim Lamaran" : "Submit Application"}</span>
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

"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  AlertTriangle,
  ShieldCheck,
  Clock,
  Layers,
  Wrench,
  Building2,
  TrendingUp,
  HardHat,
  CheckCircle2,
  Download,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { CERTIFICATIONS, CLIENT_LOGOS, PROJECTS } from "@/data/content";

export default function HomePage() {
  const { lang } = useLang();

  const painPoints = [
    {
      icon: Clock,
      title: {
        en: "Schedule Delays & Cost Overruns",
        id: "Keterlambatan Jadwal & Pembengkakan Biaya",
      },
      desc: {
        en: "Uncoordinated engineering, procurement, and site execution push commissioning dates past target.",
        id: "Koordinasi engineering, pengadaan, dan konstruksi yang terpisah membuat jadwal commissioning meleset.",
      },
    },
    {
      icon: AlertTriangle,
      title: {
        en: "Strict HSE & Regulatory Exposure",
        id: "Risiko Kepatuhan HSE & Regulasi Ketat",
      },
      desc: {
        en: "Oil & gas, power, and industrial assets require zero-incident discipline and auditable ISO/SMK3 compliance.",
        id: "Aset migas, energi, dan industri menuntut disiplin zero-incident serta kepatuhan ISO/SMK3 yang teraudit.",
      },
    },
    {
      icon: Layers,
      title: {
        en: "Fragmented Multi-Vendor Handoffs",
        id: "Koordinasi Banyak Vendor yang Terpecah",
      },
      desc: {
        en: "Managing separate civil, mechanical, piping, and maintenance contractors creates accountability gaps.",
        id: "Mengelola kontraktor sipil, mekanikal, perpipaan, dan pemeliharaan secara terpisah membuka celah tanggung jawab.",
      },
    },
  ];

  const services = [
    {
      icon: HardHat,
      title: { en: "EPC Solutions", id: "Solusi EPC" },
      desc: {
        en: "Integrated Engineering, Procurement, and Construction for energy, oil & gas, and industrial facilities.",
        id: "Layanan terintegrasi Engineering, Procurement, dan Construction untuk energi, migas, dan fasilitas industri.",
      },
      href: "/services/epc",
    },
    {
      icon: Building2,
      title: { en: "General Construction", id: "Konstruksi Umum" },
      desc: {
        en: "Civil, mechanical, electrical, and infrastructure works executed to strict quality benchmarks.",
        id: "Pekerjaan sipil, mekanikal, elektrikal, dan infrastruktur dengan standar mutu yang ketat.",
      },
      href: "/services/epc",
    },
    {
      icon: Wrench,
      title: { en: "Operation & Maintenance", id: "Operasi & Pemeliharaan" },
      desc: {
        en: "Reliable turnaround, tank repair, static equipment maintenance, and plant integrity support.",
        id: "Dukungan turnaround, perbaikan tangki, pemeliharaan peralatan statis, dan integritas fasilitas.",
      },
      href: "/projects/tank-repair-services-heavy-oil-chevron-duri",
    },
    {
      icon: TrendingUp,
      title: { en: "Energy Investment", id: "Investasi Energi" },
      desc: {
        en: "Clean energy and infrastructure partnerships including commercial solar power (PLTS) initiatives.",
        id: "Kemitraan energi bersih dan infrastruktur termasuk inisiatif pembangkit listrik tenaga surya (PLTS).",
      },
      href: "/projects/solar-power-plant-575kw-sun-energy",
    },
  ];

  const stats = [
    { value: "30+", label: { en: "Years of Experience (Est. 1994)", id: "Tahun Pengalaman (Sejak 1994)" } },
    { value: "40+", label: { en: "Project Locations Nationwide", id: "Lokasi Proyek di Indonesia" } },
    { value: "4", label: { en: "ISO Certifications (9001–37001)", id: "Sertifikasi ISO (9001–37001)" } },
    { value: "Zero", label: { en: "Compromise on HSE Compliance", id: "Toleransi atas Pelanggaran HSE" } },
  ];

  return (
    <div>
      {/* 1. STATIC HERO — Fixes Carousel Banner Blindness & Missing H1 */}
      <section className="relative bg-[#121f4d] text-white overflow-hidden">
        <Image
          src="/images/hero/slide-1.webp"
          alt="PT Catur Elang Perkasa industrial EPC project site in Indonesia"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wide mb-6">
              <ShieldCheck className="w-4 h-4 text-blue-300" />
              <span>
                {lang === "en"
                  ? "ISO 9001 • 14001 • 45001 • 37001 Certified • Est. 1994"
                  : "Tersertifikasi ISO 9001 • 14001 • 45001 • 37001 • Sejak 1994"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-5">
              {lang === "en"
                ? "National EPC, Construction & O&M Partner for Energy and Industrial Projects"
                : "Mitra Nasional EPC, Konstruksi & O&M untuk Proyek Energi dan Industri"}
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-8 max-w-2xl">
              {lang === "en"
                ? "PT Catur Elang Perkasa delivers integrated engineering, procurement, construction, and asset maintenance—on schedule, compliant with strict HSE standards, and built for mission-critical operations across Indonesia."
                : "PT Catur Elang Perkasa menghadirkan layanan terintegrasi engineering, procurement, construction, dan pemeliharaan aset—tepat jadwal, patuh standar HSE ketat, dan siap mendukung operasi kritis di seluruh Indonesia."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5">
              <Link
                href="/contact-us"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white font-bold text-sm shadow-lg transition-colors"
              >
                <span>{lang === "en" ? "Request Tender / Consultation" : "Ajukan Tender / Konsultasi"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/download-company-profile"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{lang === "en" ? "Download Company Profile" : "Unduh Profil Perusahaan"}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF BAR — Placed directly after Hero (Laws of UX / Authority Bias) */}
      <section className="bg-white border-b border-gray-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">
            {lang === "en"
              ? "Trusted by Leading Energy, Oil & Gas, and Industrial Organizations"
              : "Dipercaya oleh Perusahaan Energi, Migas, dan Industri Terkemuka"}
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 items-center justify-items-center mb-10">
            {CLIENT_LOGOS.map((logo) => (
              <div key={logo.src} className="h-12 flex items-center justify-center px-2 grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={110}
                  height={44}
                  className="max-h-10 w-auto object-contain"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-gray-100">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-3 p-3 rounded-lg bg-[#f8fafc] border border-gray-200"
              >
                <Image
                  src={cert.img}
                  alt={`${cert.name} certification badge`}
                  width={48}
                  height={48}
                  className="w-11 h-11 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1b2d6b] truncate">{cert.name}</p>
                  <p className="text-[11px] text-gray-600 leading-tight">{cert.label[lang]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROBLEM FRAMING — Speak to buyer pain points before pitching company history */}
      <section className="bg-[#f8fafc] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#c81e2b]">
              {lang === "en" ? "Key Project Challenges" : "Tantangan Utama Proyek"}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1b2d6b]">
              {lang === "en"
                ? "Why Complex EPC & Industrial Projects Fail to Meet Target"
                : "Mengapa Proyek EPC & Industri Kompleks Sering Melampaui Target"}
            </h2>
            <p className="mt-3 text-gray-600 leading-relaxed">
              {lang === "en"
                ? "For project owners and procurement teams, choosing the wrong contractor creates costly downtime, safety exposure, and tender delays."
                : "Bagi pemilik proyek dan tim procurement, memilih kontraktor yang kurang terintegrasi berisiko menimbulkan downtime mahal, risiko K3, dan keterlambatan tender."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {painPoints.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title.en}
                  className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-lg bg-red-50 text-[#c81e2b] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title[lang]}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc[lang]}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BRIDGING & SOLUTIONS — Smooth bridge from problem framing into CEP's 4 pillars */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#294295]">
                {lang === "en" ? "Our Integrated Approach" : "Pendekatan Terintegrasi Kami"}
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1b2d6b]">
                {lang === "en"
                  ? "One Accountable Partner From Engineering to Maintenance"
                  : "Satu Mitra Terintegrasi dari Tahap Engineering hingga Pemeliharaan"}
              </h2>
            </div>
            <Link
              href="/services/epc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#294295] hover:underline shrink-0"
            >
              <span>{lang === "en" ? "Explore EPC Capabilities" : "Lihat Kapabilitas EPC"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.title.en}
                  href={svc.href}
                  className="group rounded-xl border border-gray-200 hover:border-[#294295] p-6 bg-white hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-lg bg-[#eef2ff] text-[#294295] flex items-center justify-center mb-4 group-hover:bg-[#294295] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1b2d6b] mb-2">{svc.title[lang]}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{svc.desc[lang]}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#294295]">
                    {lang === "en" ? "Learn more" : "Selengkapnya"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. REAL HTML STATS BAR — Fixes "+0" DOM bug for SEO, AEO & GEO */}
      <section className="bg-[#294295] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.value}>
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">{s.value}</p>
              <p className="mt-1.5 text-xs sm:text-sm text-white/80 font-medium">{s.label[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. FEATURED CASE STUDIES — Every card links to its OWN dedicated detail page */}
      <section className="bg-[#f8fafc] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#294295]">
              {lang === "en" ? "Proven Track Record" : "Rekam Jejak Terbukti"}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#1b2d6b]">
              {lang === "en" ? "Featured Project Case Studies" : "Studi Kasus Proyek Unggulan"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#294295] shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={project.image}
                    alt={`${project.title[lang]} — ${project.client}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#1b2d6b]/90 text-white text-[11px] font-semibold">
                    {project.category}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#1b2d6b] group-hover:text-[#294295] mb-1.5">
                      {project.title[lang]}
                    </h3>
                    <p className="text-xs font-semibold text-gray-500 mb-3">
                      {project.client} • {project.location}
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">{project.summary[lang]}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
                    {lang === "en" ? "View Project Details" : "Lihat Detail Proyek"}
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLOSING CONVERSION CTA */}
      <section className="bg-[#1b2d6b] text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            {lang === "en"
              ? "Ready to Discuss Your Next EPC or Industrial Project?"
              : "Siap Mendiskusikan Proyek EPC atau Industri Anda Berikutnya?"}
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-7 text-sm sm:text-base">
            {lang === "en"
              ? "Share your scope or pre-qualification requirements with our Business Development team. We respond within 1 business day."
              : "Sampaikan ruang lingkup proyek atau kebutuhan prakualifikasi Anda kepada tim Pengembangan Bisnis kami. Respons dalam 1×24 jam kerja."}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              href="/contact-us"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#c81e2b] hover:bg-[#a81823] text-white font-bold text-sm transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{lang === "en" ? "Submit Tender / RFQ" : "Kirim Permintaan Tender / RFQ"}</span>
            </Link>
            <Link
              href="/about-us/team-structure"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-sm transition-colors"
            >
              <span>{lang === "en" ? "Meet Our Leadership" : "Lihat Struktur Pimpinan"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

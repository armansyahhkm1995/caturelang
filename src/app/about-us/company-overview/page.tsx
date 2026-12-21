"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Target, Compass, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import { CERTIFICATIONS } from "@/data/content";

export default function CompanyOverviewPage() {
  const { lang } = useLang();

  return (
    <div>
      <PageHero
        image="/images/banners/banner-company-overview.webp"
        imageAlt={lang === "id" ? "Ikhtisar Perusahaan PT Catur Elang Perkasa" : "Company Overview PT Catur Elang Perkasa"}
        breadcrumb={
          lang === "id"
            ? "Beranda • Tentang Kami • Ikhtisar Perusahaan"
            : "Home • About Us • Company Overview"
        }
        title={lang === "id" ? "Ikhtisar Perusahaan" : "Company Overview"}
        subtitle={
          lang === "id"
            ? "Berdiri sejak tahun 1994, PT Catur Elang Perkasa berkembang menjadi mitra nasional terpercaya di sektor EPC, konstruksi, operasi & pemeliharaan, serta energi."
            : "Established in 1994, PT Catur Elang Perkasa has grown into a trusted national partner across EPC, construction, O&M, and energy sectors."
        }
      />

      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#294295]">
              {lang === "id" ? "30+ Tahun Pengalaman" : "30+ Years of Experience"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1b2d6b]">
              {lang === "id" ? "Membangun Kemitraan, Menghadirkan Kesempurnaan" : "Building Partnerships, Delivering Perfection"}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {lang === "id"
                ? "Bermula dari Surabaya pada tahun 1994 dan kini berkantor pusat di Jakarta Selatan, kami telah menyelesaikan ratusan pekerjaan di lebih dari 40 lokasi proyek di Indonesia untuk klien minyak & gas, energi, pertambangan, dan industri."
                : "Starting in Surabaya in 1994 and now headquartered in South Jakarta, we have completed hundreds of engagements across more than 40 project locations in Indonesia for oil & gas, energy, mining, and industrial clients."}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-xl bg-[#f8fafc] border border-gray-200">
                <Target className="w-5 h-5 text-[#294295] mb-2" />
                <h3 className="text-sm font-bold text-[#1b2d6b] mb-1">{lang === "id" ? "Visi" : "Vision"}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {lang === "id"
                    ? "Menjadi perusahaan EPC dan energi nasional pilihan utama yang unggul dalam mutu, keselamatan, dan keberlanjutan."
                    : "To be a preferred national EPC and energy company excelling in quality, safety, and sustainability."}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#f8fafc] border border-gray-200">
                <Compass className="w-5 h-5 text-[#294295] mb-2" />
                <h3 className="text-sm font-bold text-[#1b2d6b] mb-1">{lang === "id" ? "Misi" : "Mission"}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {lang === "id"
                    ? "Menghadirkan solusi rekayasa tepat waktu, budaya zero-incident HSE, serta kemitraan jangka panjang yang bernilai."
                    : "Deliver on-schedule engineering solutions, zero-incident HSE culture, and high-value long-term partnerships."}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden shadow-md">
              <Image
                src="/images/hero/slide-2.webp"
                alt="PT Catur Elang Perkasa project operations"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#f8fafc] border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#294295]">
                <ShieldCheck className="w-4 h-4" />
                {lang === "id" ? "Sertifikasi & Kepatuhan" : "Certifications & Compliance"}
              </span>
              <h2 className="text-2xl font-bold text-[#1b2d6b] mt-1">
                {lang === "id" ? "Standar Internasional Terverifikasi" : "Verified International Standards"}
              </h2>
            </div>
            <Link
              href="/download-company-profile"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#294295] hover:underline"
            >
              <span>{lang === "id" ? "Unduh Profil Perusahaan" : "Download Company Profile"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CERTIFICATIONS.map((c) => (
              <div key={c.name} className="bg-white rounded-xl border border-gray-200 p-5 text-center">
                <Image src={c.img} alt={c.name} width={64} height={64} className="w-14 h-14 object-contain mx-auto mb-3" />
                <p className="text-sm font-bold text-[#1b2d6b]">{c.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{c.label[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { FolderCheck, Clock, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";

export default function ProjectsHubPage() {
  const { lang } = useLang();

  return (
    <div>
      <PageHero
        image="/images/banners/banner1.webp"
        imageAlt={lang === "id" ? "Portofolio Proyek PT Catur Elang Perkasa" : "Project Portfolio PT Catur Elang Perkasa"}
        breadcrumb={lang === "id" ? "Beranda • Proyek" : "Home • Projects"}
        title={lang === "id" ? "Portofolio Proyek" : "Project Portfolio"}
        subtitle={
          lang === "id"
            ? "Rekam jejak proyek selesai dan proyek yang sedang berjalan di sektor migas, kelistrikan, serta industri di Indonesia."
            : "Track record of completed and ongoing projects across oil & gas, power, and industrial sectors in Indonesia."
        }
      />
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/projects/experiences" className="bg-white rounded-xl border border-gray-200 hover:border-[#294295] p-6 shadow-sm transition-all flex flex-col justify-between">
            <div>
              <FolderCheck className="w-8 h-8 text-[#294295] mb-3" />
              <h2 className="text-xl font-bold text-[#1b2d6b] mb-2">
                {lang === "id" ? "Pengalaman Proyek" : "Completed Experiences"}
              </h2>
              <p className="text-sm text-gray-600">
                {lang === "id"
                  ? "Lihat studi kasus proyek selesai bersama Pertamina, ExxonMobil, Chevron, dan SUN Energy."
                  : "Browse detailed case studies completed with Pertamina, ExxonMobil, Chevron, and SUN Energy."}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
              {lang === "id" ? "Lihat Pengalaman" : "View Experiences"}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
          <Link href="/projects/ongoing-projects" className="bg-white rounded-xl border border-gray-200 hover:border-[#294295] p-6 shadow-sm transition-all flex flex-col justify-between">
            <div>
              <Clock className="w-8 h-8 text-[#c81e2b] mb-3" />
              <h2 className="text-xl font-bold text-[#1b2d6b] mb-2">
                {lang === "id" ? "Proyek Berjalan" : "Ongoing Projects"}
              </h2>
              <p className="text-sm text-gray-600">
                {lang === "id"
                  ? "Ringkasan pekerjaan EPC, O&M, dan energi bersih yang saat ini sedang dieksekusi."
                  : "Overview of active EPC, O&M, and clean energy engagements currently under execution."}
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
              {lang === "id" ? "Lihat Proyek Berjalan" : "View Ongoing"}
              <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}

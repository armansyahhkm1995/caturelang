"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import { PROJECTS } from "@/data/content";

export default function ExperiencesPage() {
  const { lang } = useLang();

  return (
    <div>
      <PageHero
        image="/images/banners/banner-experiences.webp"
        imageAlt={lang === "id" ? "Pengalaman Proyek PT Catur Elang Perkasa" : "Project Experiences PT Catur Elang Perkasa"}
        breadcrumb={lang === "id" ? "Beranda • Proyek • Pengalaman Proyek" : "Home • Projects • Experiences"}
        title={lang === "id" ? "Pengalaman Proyek" : "Project Experiences"}
        subtitle={
          lang === "id"
            ? "Setiap proyek dilengkapi halaman studi kasus tersendiri untuk transparansi ruang lingkup, tantangan, solusi, dan hasil."
            : "Every project links to its own dedicated case study outlining scope, challenge, solution, and outcomes."
        }
      />
      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#294295] shadow-sm transition-all flex flex-col"
            >
              <div className="relative h-48 w-full bg-gray-100">
                <Image src={project.image} alt={`${project.title[lang]} — ${project.client}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase text-[#294295] mb-1">{project.category}</p>
                  <h2 className="text-base font-bold text-[#1b2d6b] mb-1">{project.title[lang]}</h2>
                  <p className="text-xs text-gray-500 mb-2">{project.client} • {project.location}</p>
                  <p className="text-sm text-gray-600">{project.summary[lang]}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
                  {lang === "id" ? "Lihat Detail Proyek" : "View Project Details"}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

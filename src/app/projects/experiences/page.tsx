"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { PROJECTS } from "@/data/content";

export default function ExperiencesPage() {
  const { lang } = useLang();

  return (
    <div>
      <section className="bg-[#1b2d6b] text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
            {lang === "id" ? "Beranda • Proyek • Pengalaman Proyek" : "Home • Projects • Experiences"}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            {lang === "id" ? "Pengalaman Proyek" : "Project Experiences"}
          </h1>
          <p className="text-white/85 max-w-2xl text-sm sm:text-base">
            {lang === "id"
              ? "Setiap proyek dilengkapi halaman studi kasus tersendiri untuk transparansi ruang lingkup, tantangan, solusi, dan hasil."
              : "Every project links to its own dedicated case study outlining scope, challenge, solution, and outcomes."}
          </p>
        </div>
      </section>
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

"use client";

import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { PROJECTS } from "@/data/content";

export default function ConstructionServicePage() {
  return (
    <ServiceDetailLayout
      heroImage="/images/banners/banner-construction.webp"
      breadcrumb={{
        id: "Beranda • Layanan • Konstruksi",
        en: "Home • Services • Construction",
      }}
      title={{
        id: "Konstruksi Umum & Industri",
        en: "General & Industrial Construction",
      }}
      subtitle={{
        id: "Eksekusi konstruksi sipil, struktur baja, mekanikal, dan elektrikal terintegrasi dengan standar mutu ISO 9001 dan disiplin keselamatan kerja ISO 45001 di seluruh Indonesia.",
        en: "Integrated civil, structural steel, mechanical, and electrical construction executed under ISO 9001 quality and ISO 45001 safety benchmarks nationwide.",
      }}
      capabilitiesTitle={{
        id: "Kapabilitas Utama Konstruksi",
        en: "Core Construction Capabilities",
      }}
      capabilities={[
        {
          title: { id: "Konstruksi Sipil & Infrastruktur", en: "Civil & Infrastructure Works" },
          desc: {
            id: "Pondasi fasilitas industri, jembatan, akses jalan proyek, serta renovasi dan pembangunan gedung operasional.",
            en: "Industrial facility foundations, bridges, project access roads, and operational building construction and renovation.",
          },
        },
        {
          title: { id: "Struktur Baja & Mekanikal", en: "Steel Structure & Mechanical" },
          desc: {
            id: "Fabrikasi dan ereksi struktur baja, pemasangan peralatan mekanikal pabrik, serta sistem perpipaan industri.",
            en: "Steel structure fabrication and erection, industrial plant mechanical installation, and piping systems.",
          },
        },
        {
          title: { id: "Pengawasan Mutu & K3 Lapangan", en: "Quality & Site HSE Supervision" },
          desc: {
            id: "Kontrol jadwal ketat, inspeksi QA/QC berlapis, serta kepatuhan penuh terhadap SMK3 dan regulasi konstruksi nasional.",
            en: "Disciplined schedule controls, multi-layer QA/QC inspection, and full compliance with SMK3 and national construction codes.",
          },
        },
      ]}
      projectsTitle={{
        id: "Pengalaman Proyek Konstruksi Terkait",
        en: "Relevant Construction Project Experience",
      }}
      projectsSubtitle={{
        id: "Klik kartu proyek di bawah ini untuk melihat detail tantangan, solusi, deliverable, dan hasil masing-masing proyek.",
        en: "Click any project card below to inspect its dedicated challenge, solution, deliverables, and outcomes.",
      }}
      projects={PROJECTS}
    />
  );
}

"use client";

import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { PROJECTS } from "@/data/content";

export default function EpcServicePage() {
  return (
    <ServiceDetailLayout
      heroImage="/images/banners/banner-epc.webp"
      breadcrumb={{
        id: "Beranda • Layanan • EPC",
        en: "Home • Services • EPC",
      }}
      title={{
        id: "Layanan Engineering, Procurement & Construction (EPC)",
        en: "Engineering, Procurement & Construction (EPC)",
      }}
      subtitle={{
        id: "Solusi EPC terintegrasi satu pintu dengan akurasi tinggi, disiplin QHSE ketat, dan kinerja aset yang andal di setiap fase pelaksanaan proyek.",
        en: "An integrated, single-point EPC solution delivering high accuracy, strict QHSE discipline, and reliable asset performance across every phase of execution.",
      }}
      capabilitiesTitle={{
        id: "Kapabilitas Utama EPC",
        en: "Core EPC Capabilities",
      }}
      capabilities={[
        {
          title: { id: "Engineering & Desain", en: "Engineering & Design" },
          desc: {
            id: "Engineering awal hingga detail desain sipil, mekanikal, perpipaan, elektrikal, dan instrumentasi sesuai standar teknis proyek.",
            en: "Front-end engineering, detailed civil, mechanical, piping, electrical, and instrumentation design aligned with project codes.",
          },
        },
        {
          title: { id: "Pengadaan & Logistik", en: "Procurement & Logistics" },
          desc: {
            id: "Seleksi vendor terkualifikasi, percepatan pengadaan material, inspeksi mutu, serta pengiriman tepat waktu ke lokasi proyek.",
            en: "Qualified vendor sourcing, material expediting, quality inspection, and timely delivery to remote operating sites.",
          },
        },
        {
          title: { id: "Konstruksi & Commissioning", en: "Construction & Commissioning" },
          desc: {
            id: "Eksekusi lapangan lintas disiplin, pengelasan tersertifikasi, hydrotesting, pre-commissioning, dan serah terima aman.",
            en: "Multidisciplinary field execution, certified welding, hydrotesting, pre-commissioning, and safe handover.",
          },
        },
      ]}
      projectsTitle={{
        id: "Pengalaman Proyek EPC Terkait",
        en: "Relevant EPC Project Experience",
      }}
      projectsSubtitle={{
        id: "Klik kartu proyek di bawah ini untuk melihat detail tantangan, solusi, deliverable, dan hasil masing-masing proyek.",
        en: "Click any project card below to inspect its dedicated challenge, solution, deliverables, and outcomes.",
      }}
      projects={PROJECTS}
    />
  );
}

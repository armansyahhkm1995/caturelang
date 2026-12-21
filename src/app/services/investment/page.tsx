"use client";

import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { PROJECTS } from "@/data/content";

export default function InvestmentServicePage() {
  return (
    <ServiceDetailLayout
      heroImage="/images/banners/banner-investment.webp"
      breadcrumb={{
        id: "Beranda • Layanan • Investasi",
        en: "Home • Services • Investment",
      }}
      title={{
        id: "Investasi Energi & Infrastruktur",
        en: "Energy & Infrastructure Investment",
      }}
      subtitle={{
        id: "Mendorong transisi energi bersih dan nilai jangka panjang melalui kemitraan pengembangan Pembangkit Listrik Tenaga Surya (PLTS) serta infrastruktur energi strategis.",
        en: "Advancing clean energy transition and long-term value through commercial solar power (PLTS) and strategic energy infrastructure partnerships.",
      }}
      capabilitiesTitle={{
        id: "Kapabilitas Utama Investasi",
        en: "Core Investment Capabilities",
      }}
      capabilities={[
        {
          title: { id: "Pengembangan PLTS Atap Komersial", en: "Commercial Rooftop Solar (PLTS)" },
          desc: {
            id: "Skema penyediaan dan kemitraan energi surya bagi fasilitas industri guna menekan biaya listrik dan emisi karbon.",
            en: "Solar power deployment and partnership schemes helping industrial facilities reduce electricity cost and carbon emissions.",
          },
        },
        {
          title: { id: "Kemitraan Energi Terbarukan", en: "Renewable Energy Partnerships" },
          desc: {
            id: "Evaluasi teknis, studi kelayakan, dan kolaborasi pengembangan pembangkit energi bersih bersama mitra strategis.",
            en: "Technical evaluation, feasibility studies, and co-development of clean power assets with strategic partners.",
          },
        },
        {
          title: { id: "Tata Kelola & Kepatuhan Investasi", en: "Investment Governance & Compliance" },
          desc: {
            id: "Struktur kerja sama transparan yang didukung sistem manajemen mutu, lingkungan, dan anti-penyuapan ISO 37001.",
            en: "Transparent partnership structures reinforced by ISO-certified quality, environmental, and ISO 37001 anti-bribery controls.",
          },
        },
      ]}
      projectsTitle={{
        id: "Portofolio Proyek Energi Terkait",
        en: "Relevant Energy Project Portfolio",
      }}
      projectsSubtitle={{
        id: "Klik kartu proyek di bawah ini untuk melihat detail tantangan, solusi, deliverable, dan hasil masing-masing proyek.",
        en: "Click any project card below to inspect its dedicated challenge, solution, deliverables, and outcomes.",
      }}
      projects={PROJECTS}
    />
  );
}

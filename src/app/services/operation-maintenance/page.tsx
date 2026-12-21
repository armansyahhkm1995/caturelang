"use client";

import React from "react";
import ServiceDetailLayout from "@/components/ServiceDetailLayout";
import { PROJECTS } from "@/data/content";

export default function OmServicePage() {
  return (
    <ServiceDetailLayout
      heroImage="/images/banners/banner-om.webp"
      breadcrumb={{
        id: "Beranda • Layanan • Operasi & Pemeliharaan",
        en: "Home • Services • Operation & Maintenance",
      }}
      title={{
        id: "Operasi & Pemeliharaan (O&M)",
        en: "Operation & Maintenance (O&M)",
      }}
      subtitle={{
        id: "Layanan pemeliharaan fasilitas industri dan energi yang berfokus pada keandalan aset, minim downtime, serta kepatuhan HSE ketat pada area operasi aktif.",
        en: "Industrial and energy asset maintenance focused on operational reliability, minimal downtime, and strict HSE compliance across active facilities.",
      }}
      capabilitiesTitle={{
        id: "Kapabilitas Utama O&M",
        en: "Core O&M Capabilities",
      }}
      capabilities={[
        {
          title: { id: "Perbaikan Tangki & Aset Statis", en: "Tank Repair & Static Equipment" },
          desc: {
            id: "Inspeksi ketebalan, perbaikan pelat dinding/dasar tangki, pengelasan tersertifikasi, dan pelapisan protektif.",
            en: "Thickness assessment, shell/floor plate repair, certified welding, and protective integrity coating.",
          },
        },
        {
          title: { id: "Turnaround & Shutdown Support", en: "Turnaround & Shutdown Support" },
          desc: {
            id: "Perencanaan jadwal pemeliharaan terpadu dan mobilisasi kru berpengalaman dalam jendela waktu shutdown yang ketat.",
            en: "Integrated maintenance scheduling and experienced crew mobilization within tight plant shutdown windows.",
          },
        },
        {
          title: { id: "Blanket Service Contract Migas", en: "Oil & Gas Blanket Contracts" },
          desc: {
            id: "Dukungan berkelanjutan untuk operator energi dan migas dengan prosedur JSA harian dan standar zero-incident.",
            en: "Ongoing maintenance support for major energy operators backed by daily JSA briefings and zero-incident discipline.",
          },
        },
      ]}
      projectsTitle={{
        id: "Pengalaman Proyek O&M Terkait",
        en: "Relevant O&M Project Experience",
      }}
      projectsSubtitle={{
        id: "Klik kartu proyek di bawah ini untuk melihat detail tantangan, solusi, deliverable, dan hasil masing-masing proyek.",
        en: "Click any project card below to inspect its dedicated challenge, solution, deliverables, and outcomes.",
      }}
      projects={PROJECTS}
    />
  );
}

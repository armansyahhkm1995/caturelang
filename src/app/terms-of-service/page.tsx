"use client";

import React from "react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";

export default function TermsOfServicePage() {
  const { lang } = useLang();

  return (
    <div>
      <PageHero
        image="/images/banners/banner1.webp"
        imageAlt={lang === "id" ? "Ketentuan Layanan PT Catur Elang Perkasa" : "Terms of Service PT Catur Elang Perkasa"}
        breadcrumb={lang === "id" ? "Beranda • Ketentuan Layanan" : "Home • Terms of Service"}
        title={lang === "id" ? "Ketentuan Layanan" : "Terms of Service"}
      />
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm text-gray-700 leading-relaxed">
          <p>
            {lang === "id"
              ? "Seluruh informasi, dokumen, dan materi yang tersedia pada situs resmi PT Catur Elang Perkasa disajikan untuk tujuan informasi umum mengenai layanan EPC, konstruksi, operasi & pemeliharaan, serta investasi energi."
              : "All information, documents, and materials presented on the official website of PT Catur Elang Perkasa are provided for general informational purposes regarding EPC, construction, operation & maintenance, and energy investment services."}
          </p>
          <p>
            {lang === "id"
              ? "Penggunaan situs ini tidak menimbulkan hubungan kontrak sebelum adanya perjanjian tertulis resmi yang ditandatangani oleh perwakilan berwenang dari kedua belah pihak."
              : "Use of this website does not constitute a binding contractual relationship prior to a formal written agreement executed by authorized representatives of both parties."}
          </p>
          <p>
            {lang === "id"
              ? "Data yang dikirimkan melalui formulir kontak atau kanal Whistleblowing System dikelola secara rahasia sesuai kebijakan kepatuhan dan peraturan perundang-undangan yang berlaku di Indonesia."
              : "Information submitted through contact forms or the Whistleblowing System is handled confidentially in accordance with corporate compliance policies and applicable Indonesian regulations."}
          </p>
        </div>
      </section>
    </div>
  );
}

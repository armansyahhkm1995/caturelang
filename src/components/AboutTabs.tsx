"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

export default function AboutTabs() {
  const { lang } = useLang();
  const pathname = usePathname();

  const tabs = [
    { href: "/about-us/company-overview", label: { id: "Ikhtisar Perusahaan", en: "Company Overview" } },
    { href: "/about-us/team-structure", label: { id: "Struktur Tim", en: "Team Structure" } },
    { href: "/about-us/csr", label: { id: "CSR", en: "CSR" } },
    { href: "/about-us/whistleblowing-system", label: { id: "Whistleblowing System", en: "Whistleblowing System" } },
  ];

  return (
    <div className="bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto py-3">
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-semibold transition-colors ${
                active
                  ? "bg-[#294295] text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-[#294295] hover:text-[#294295]"
              }`}
            >
              {tab.label[lang]}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

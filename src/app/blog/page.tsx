"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import PageHero from "@/components/PageHero";
import { BLOG_POSTS } from "@/data/blog";

export default function BlogPage() {
  const { lang } = useLang();

  return (
    <div>
      <PageHero
        image="/images/banners/banner-blog.webp"
        imageAlt={lang === "id" ? "Blog PT Catur Elang Perkasa" : "Blog PT Catur Elang Perkasa"}
        breadcrumb={lang === "id" ? "Beranda • Blog" : "Home • Blog"}
        title={lang === "id" ? "Berita & Wawasan Industri" : "News & Industry Insights"}
        subtitle={
          lang === "id"
            ? "Artikel terkurasi seputar EPC, O&M, keselamatan kerja (HSE), teknologi konstruksi, dan kabar resmi perusahaan."
            : "Curated insights covering EPC, O&M, HSE safety, construction technology, and official corporate updates."
        }
      />

      <section className="py-14 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#294295] shadow-sm hover:shadow-md flex flex-col transition-all"
            >
              <div className="relative h-52 w-full bg-gray-100 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#1b2d6b]/90 text-white text-[11px] font-semibold">
                  {post.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-[11px] text-gray-500 mb-2.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTimeMinutes} {lang === "id" ? "mnt baca" : "min read"}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-[#1b2d6b] group-hover:text-[#294295] mb-2 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#294295]">
                  {lang === "id" ? "Baca Artikel" : "Read Article"}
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

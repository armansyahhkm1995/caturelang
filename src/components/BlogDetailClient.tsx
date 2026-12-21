"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { BlogPost, BLOG_POSTS } from "@/data/blog";

export default function BlogDetailClient({ post }: { post: BlogPost }) {
  const { lang } = useLang();
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="bg-white">
      {/* Medium-style Clean Centered Article Header */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#294295] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === "id" ? "Kembali ke Blog" : "Back to Blog"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
          <span className="px-2.5 py-1 rounded-full bg-[#eef2ff] text-[#294295] font-bold">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTimeMinutes} {lang === "id" ? "menit baca" : "min read"}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] leading-tight tracking-tight mb-5">
          {post.title}
        </h1>

        <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
          <div className="w-10 h-10 rounded-full bg-[#294295] text-white font-bold text-xs flex items-center justify-center shrink-0">
            CEP
          </div>
          <div>
            <p className="text-sm font-bold text-gray-900">PT Catur Elang Perkasa</p>
            <p className="text-xs text-gray-500">
              {lang === "id" ? "Tim Redaksi & Komunikasi Korporat" : "Corporate Editorial Team"}
            </p>
          </div>
        </div>
      </div>

      {/* Original Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-10">
        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-gray-100 shadow-sm">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Medium-style Focused Reading Column */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <div
          className="article-prose"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        {/* Subtle Author / CTA Box */}
        <div className="mt-14 pt-8 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-base font-bold text-[#1b2d6b]">
              {lang === "id"
                ? "Butuh mitra EPC, Konstruksi, atau O&M tepercaya?"
                : "Looking for a trusted EPC, Construction, or O&M partner?"}
            </p>
            <p className="text-sm text-gray-600 mt-0.5">
              {lang === "id"
                ? "Diskusikan kebutuhan proyek Anda bersama tim kami."
                : "Discuss your project requirements with our team."}
            </p>
          </div>
          <Link
            href="/contact-us"
            className="shrink-0 min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#294295] hover:bg-[#1b2d6b] text-white text-sm font-bold transition-colors"
          >
            <span>{lang === "id" ? "Hubungi Kami" : "Contact Us"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Related Articles */}
      <section className="bg-[#f8fafc] border-t border-gray-200 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#1b2d6b] mb-6">
            {lang === "id" ? "Artikel Lainnya" : "More Articles"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#294295] shadow-sm transition-all flex flex-col"
              >
                <div className="relative h-40 w-full bg-gray-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold text-[#294295] mb-1">{item.category}</p>
                    <h3 className="text-sm font-bold text-[#1b2d6b] group-hover:text-[#294295] leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-3">{item.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

import React from "react";
import Image from "next/image";

interface PageHeroProps {
  image: string;
  imageAlt: string;
  breadcrumb: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({
  image,
  imageAlt,
  breadcrumb,
  title,
  subtitle,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#121f4d] text-white py-16 lg:py-20 overflow-hidden">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#121f4d]/85 via-[#1b2d6b]/65 to-[#121f4d]/45" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-blue-200 mb-3">
          {breadcrumb}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold max-w-3xl mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/90 max-w-2xl text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

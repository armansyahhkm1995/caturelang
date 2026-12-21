import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JOB_OPENINGS } from "@/data/content";
import CareerDetailClient from "@/components/CareerDetailClient";

export function generateStaticParams() {
  return JOB_OPENINGS.map((j) => ({ id: j.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = JOB_OPENINGS.find((j) => j.id === id);
  if (!job) return { title: "Lowongan Tidak Ditemukan" };
  return {
    title: `${job.title.id} — Karier`,
    description: job.summary.id,
    alternates: { canonical: `/careers/${job.id}` },
  };
}

export default async function CareerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = JOB_OPENINGS.find((j) => j.id === id);
  if (!job) notFound();

  return <CareerDetailClient job={job} />;
}

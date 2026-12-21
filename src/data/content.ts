export type BiText = { en: string; id: string };

export interface ProjectCase {
  slug: string;
  category: string;
  title: BiText;
  client: string;
  location: string;
  year: string;
  image: string;
  summary: BiText;
  challenge: BiText;
  solution: BiText;
  deliverables: { en: string[]; id: string[] };
  outcomes: { en: string[]; id: string[] };
}

export const SITE_CONFIG = {
  companyName: "PT Catur Elang Perkasa",
  shortName: "Catur Elang Perkasa",
  foundedYear: 1994,
  phoneDisplay: "(+62) 21 750 3355",
  phoneHref: "tel:+62217503355",
  faxDisplay: "(+62) 21 750 4677",
  email: "info@caturelang.com",
  whatsappNumber: "6281317261133",
  address: "Jl. Margasatwa No. 111, Pondok Labu, Cilandak Barat, Jakarta Selatan 12450, Indonesia",
  mapsUrl: "https://maps.google.com/?q=Jl.+Margasatwa+No.+111+Pondok+Labu+Jakarta+Selatan",
  linkedinUrl: "https://www.linkedin.com/company/pt.-catur-elang-perkasa",
  instagramUrl: "https://www.instagram.com/caturelangperkasa/",
  youtubeUrl: "https://www.youtube.com/@CaturElangPerkasaChannel",
};

export const CERTIFICATIONS = [
  {
    name: "ISO 9001:2015",
    label: { en: "Quality Management", id: "Manajemen Mutu" },
    img: "/images/certs/tuv-cep-2024.webp",
  },
  {
    name: "ISO 14001:2015",
    label: { en: "Environmental Management", id: "Manajemen Lingkungan" },
    img: "/images/certs/iso-14001.webp",
  },
  {
    name: "ISO 45001:2018",
    label: { en: "Occupational Health & Safety", id: "Keselamatan & Kesehatan Kerja" },
    img: "/images/certs/iso-45001.webp",
  },
  {
    name: "SMK3",
    label: { en: "National K3 Compliance", id: "Kepatuhan SMK3 Nasional" },
    img: "/images/certs/smk3.webp",
  },
];

export const CLIENT_LOGOS = Array.from({ length: 12 }, (_, i) => ({
  src: `/images/clients/cus-${i + 1}.webp`,
  alt: `PT Catur Elang Perkasa Client Logo ${i + 1}`,
}));

export const PROJECTS: ProjectCase[] = [
  {
    slug: "solar-power-plant-575kw-sun-energy",
    category: "EPC • Renewable Energy",
    title: {
      en: "Solar Power Plant Installation — 575 kW",
      id: "Instalasi Pembangkit Listrik Tenaga Surya — 575 kW",
    },
    client: "PT SUN Energy",
    location: "Bekasi, West Java",
    year: "Completed",
    image: "/images/projects/project-2.webp",
    summary: {
      en: "Full engineering, procurement, and construction delivery for a 575 kW commercial rooftop solar power system supporting industrial decarbonization.",
      id: "Pekerjaan terintegrasi engineering, procurement, dan construction untuk sistem PLTS atap komersial berkapasitas 575 kW guna mendukung dekarbonisasi industri.",
    },
    challenge: {
      en: "Delivering high-efficiency solar installation on an active industrial facility without disrupting daily operations, while complying with strict electrical safety and structural load requirements.",
      id: "Melaksanakan instalasi surya berkinerja tinggi di fasilitas industri yang aktif beroperasi tanpa mengganggu operasional harian serta memenuhi standar keselamatan listrik dan beban struktur yang ketat.",
    },
    solution: {
      en: "CEP deployed a dedicated EPC project team with phased rooftop rigging, pre-tested electrical integration, and strict QHSE supervision throughout installation and commissioning.",
      id: "CEP mengerahkan tim proyek EPC khusus dengan metode pemasangan bertahap, integrasi kelistrikan teruji, serta pengawasan QHSE ketat selama instalasi hingga commissioning.",
    },
    deliverables: {
      en: [
        "Detailed structural & electrical engineering design",
        "Equipment procurement & logistics coordination",
        "PV module mounting, inverter & grid-tie installation",
        "Testing, commissioning & safety documentation",
      ],
      id: [
        "Desain detail engineering struktur & kelistrikan",
        "Pengadaan peralatan & koordinasi logistik",
        "Pemasangan modul PV, inverter & integrasi jaringan",
        "Pengujian, commissioning & dokumentasi K3",
      ],
    },
    outcomes: {
      en: [
        "575 kW clean energy capacity delivered safely",
        "Zero lost-time incidents (LTI) during execution",
        "Full compliance with ISO 9001, 14001 & 45001 standards",
      ],
      id: [
        "Kapasitas energi bersih 575 kW berhasil diselesaikan dengan aman",
        "Nihil kecelakaan kerja (Zero LTI) selama pelaksanaan",
        "Memenuhi penuh standar ISO 9001, 14001 & 45001",
      ],
    },
  },
  {
    slug: "pln-gas-receiving-metering-station-senoro",
    category: "EPC • Oil & Gas",
    title: {
      en: "PLN Gas Receiving & Metering Station Project",
      id: "Proyek Stasiun Penerimaan & Metering Gas PLN",
    },
    client: "JOB Pertamina - Medco E&P Tomori Sulawesi",
    location: "Senoro Field, Central Sulawesi",
    year: "Completed",
    image: "/images/projects/project-3.webp",
    summary: {
      en: "Integrated EPC execution for gas receiving and metering infrastructure supplying reliable energy feedstock for regional power generation.",
      id: "Eksekusi EPC terintegrasi untuk infrastruktur penerimaan dan pengukuran gas guna menjamin pasokan energi yang andal bagi pembangkit listrik regional.",
    },
    challenge: {
      en: "Complex multi-discipline coordination across mechanical, piping, instrumentation, and civil works in a remote oil and gas operating area with stringent regulatory compliance.",
      id: "Koordinasi lintas disiplin yang kompleks (mekanikal, perpipaan, instrumentasi, dan sipil) di area operasi migas terpencil dengan standar regulasi yang ketat.",
    },
    solution: {
      en: "Applied integrated project controls, certified welding & NDT procedures, and continuous client HSE alignment from procurement through mechanical completion.",
      id: "Menerapkan kontrol proyek terintegrasi, prosedur pengelasan & NDT tersertifikasi, serta penyelarasan HSE berkelanjutan bersama klien dari tahap pengadaan hingga penyelesaian mekanikal.",
    },
    deliverables: {
      en: [
        "Civil foundation & structural steel installation",
        "High-pressure piping fabrication & tie-in works",
        "Metering skid & instrumentation calibration",
        "Hydrotesting, pre-commissioning & handover dossier",
      ],
      id: [
        "Pekerjaan pondasi sipil & struktur baja",
        "Fabrikasi perpipaan bertekanan tinggi & tie-in",
        "Pemasangan metering skid & kalibrasi instrumentasi",
        "Hydrotesting, pre-commissioning & dokumen serah terima",
      ],
    },
    outcomes: {
      en: [
        "Reliable gas metering station ready for continuous power supply",
        "Passed strict oil & gas quality and HSE audits",
        "Strengthened long-term partnership with major energy operators",
      ],
      id: [
        "Stasiun metering gas andal dan siap mendukung pasokan listrik berkelanjutan",
        "Lolos audit mutu dan HSE sektor minyak & gas yang ketat",
        "Memperkuat kemitraan jangka panjang dengan operator energi besar",
      ],
    },
  },
  {
    slug: "tank-repair-services-heavy-oil-chevron-duri",
    category: "EPC • Maintenance",
    title: {
      en: "Tank Repair Services for Heavy Oil Operations",
      id: "Layanan Perbaikan Tangki untuk Operasi Minyak Berat",
    },
    client: "PT Chevron Pacific Indonesia",
    location: "Duri, Riau",
    year: "Completed",
    image: "/images/projects/project-4.webp",
    summary: {
      en: "Specialized industrial tank repair and integrity restoration services supporting continuous heavy oil operations under strict safety regimes.",
      id: "Layanan spesialis perbaikan dan pemulihan integritas tangki industri untuk mendukung kontinuitas operasi minyak berat dengan standar keselamatan tinggi.",
    },
    challenge: {
      en: "Executing structural tank repairs in a live heavy oil environment requiring strict hot-work permits, environmental containment, and tight shutdown windows.",
      id: "Melakukan perbaikan struktur tangki di lingkungan operasi minyak berat aktif dengan izin kerja panas ketat, pencegahan pencemaran, serta jadwal shutdown terbatas.",
    },
    solution: {
      en: "Mobilized experienced turnaround crews, API-aligned inspection protocols, and disciplined daily Job Safety Analysis (JSA) briefings to ensure safe, on-schedule completion.",
      id: "Memobilisasi kru turnaround berpengalaman, protokol inspeksi sesuai standar industri, serta briefing Job Safety Analysis (JSA) harian guna memastikan penyelesaian aman dan tepat waktu.",
    },
    deliverables: {
      en: [
        "Surface preparation, inspection & thickness assessment",
        "Shell/floor plate repair & certified welding",
        "Protective coating & integrity re-testing",
        "HSE compliance & quality verification reports",
      ],
      id: [
        "Persiapan permukaan, inspeksi & pengukuran ketebalan",
        "Perbaikan pelat dinding/dasar & pengelasan tersertifikasi",
        "Pelapisan protektif & pengujian ulang integritas",
        "Laporan kepatuhan HSE & verifikasi kualitas",
      ],
    },
    outcomes: {
      en: [
        "Extended operational life of critical storage assets",
        "Minimal downtime within scheduled maintenance window",
        "Maintained high safety discipline across field teams",
      ],
      id: [
        "Memperpanjang masa pakai aset tangki penyimpanan kritis",
        "Minim downtime sesuai jadwal pemeliharaan",
        "Menjaga disiplin keselamatan tinggi di seluruh tim lapangan",
      ],
    },
  },
];

export const LEADERSHIP = [
  {
    name: "Mochamad Zaenuri",
    initials: "MZ",
    role: { en: "President Director & Founder", id: "Direktur Utama & Pendiri" },
    bio: {
      en: "Founded PT Catur Elang Perkasa in 1994, guiding more than three decades of growth across national EPC, oil & gas, infrastructure, and renewable energy sectors.",
      id: "Mendirikan PT Catur Elang Perkasa pada tahun 1994 dan memimpin pertumbuhan perusahaan selama lebih dari tiga dekade di sektor EPC nasional, migas, infrastruktur, serta energi terbarukan.",
    },
  },
  {
    name: "Muhammad Wiratmoko Nurcahyo",
    initials: "MW",
    role: { en: "Director of Operations", id: "Direktur Operasional" },
    bio: {
      en: "Leads operational execution, project delivery discipline, and QHSE compliance across active EPC, construction, and O&M engagements nationwide.",
      id: "Memimpin eksekusi operasional, disiplin penyelesaian proyek, dan kepatuhan QHSE di seluruh proyek EPC, konstruksi, serta O&M di Indonesia.",
    },
  },
];

export const ORG_STRUCTURE = {
  topLevel: {
    en: "BOARD OF DIRECTORS",
    id: "DEWAN DIREKSI",
  },
  staffFunctions: [
    {
      en: "Business Development Executive",
      id: "Eksekutif Pengembangan Bisnis",
    },
    {
      en: "VP QHSE & Compliance",
      id: "VP QHSE & Kepatuhan",
    },
    {
      en: "Subsidiary Performance & Strategy Advisory",
      id: "Penasihat Kinerja Anak Perusahaan & Strategi",
    },
    {
      en: "VP Business Strategy",
      id: "VP Strategi Bisnis",
    },
    {
      en: "VP Digital Marketing",
      id: "VP Pemasaran Digital",
    },
  ],
  managers: [
    { en: "HRCA Manager", id: "Manajer HRCA" },
    { en: "Finance & Accounting Manager", id: "Manajer Keuangan & Akuntansi" },
    { en: "Engineering & Marketing Manager", id: "Manajer Engineering & Pemasaran" },
    { en: "Procurement & Equipment Manager", id: "Manajer Pengadaan & Peralatan" },
    { en: "Project Management Manager", id: "Manajer Manajemen Proyek" },
  ],
  updatedNote: {
    en: "Updated structure aligned with October 2026 Board of Directors announcement.",
    id: "Struktur diperbarui selaras dengan pengumuman perubahan susunan direksi Oktober 2026.",
  },
};

export interface JobOpening {
  id: string;
  title: BiText;
  department: BiText;
  location: string;
  type: BiText;
  summary: BiText;
  responsibilities: { id: string[]; en: string[] };
  requirements: { id: string[]; en: string[] };
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "epc-project-engineer",
    title: { en: "EPC Project Engineer", id: "Project Engineer EPC" },
    department: { en: "Engineering & Projects", id: "Engineering & Proyek" },
    location: "Jakarta / Project Site",
    type: { en: "Full-time", id: "Penuh Waktu" },
    summary: {
      en: "Coordinate multidisciplinary engineering deliverables, schedules, and technical compliance across industrial and energy EPC projects.",
      id: "Mengkoordinasikan deliverable engineering lintas disiplin, jadwal proyek, dan kepatuhan teknis pada proyek EPC industri dan energi.",
    },
    responsibilities: {
      id: [
        "Menyusun dan memantau jadwal deliverable engineering lintas disiplin (sipil, mekanikal, perpipaan, elektrikal).",
        "Berkoordinasi dengan tim pengadaan, konstruksi, dan perwakilan klien untuk memastikan kesesuaian spesifikasi teknis.",
        "Mengelola revisi gambar kerja, RFI (Request for Information), serta laporan progres berkala.",
        "Memastikan seluruh pekerjaan mematuhi standar mutu ISO 9001 dan prosedur keselamatan kerja (HSE).",
      ],
      en: [
        "Prepare and track multidisciplinary engineering deliverables across civil, mechanical, piping, and electrical scopes.",
        "Coordinate with procurement, construction, and client representatives to ensure technical compliance.",
        "Manage drawing revisions, RFIs (Requests for Information), and periodic progress reports.",
        "Ensure all execution complies with ISO 9001 quality standards and HSE safety procedures.",
      ],
    },
    requirements: {
      id: [
        "Pendidikan minimal S1 Teknik (Mesin, Sipil, Elektro, atau Industri).",
        "Pengalaman minimal 3 tahun di proyek EPC, migas, pembangkit, atau konstruksi industri.",
        "Memahami standar proyek EPC, pembacaan gambar teknis (P&ID/ISO/layout), dan manajemen jadwal.",
        "Bersedia ditempatkan di Jakarta atau lokasi proyek di seluruh Indonesia.",
      ],
      en: [
        "Bachelor's degree in Engineering (Mechanical, Civil, Electrical, or Industrial).",
        "Minimum 3 years of experience in EPC, oil & gas, power, or industrial construction projects.",
        "Familiar with EPC standards, technical drawings (P&ID/ISO/layout), and schedule controls.",
        "Willing to be based in Jakarta or assigned to project sites across Indonesia.",
      ],
    },
  },
  {
    id: "qhse-officer",
    title: { en: "QHSE Officer (AK3U Certified)", id: "QHSE Officer (Sertifikasi AK3U)" },
    department: { en: "QHSE & Compliance", id: "QHSE & Kepatuhan" },
    location: "Project Site (Indonesia)",
    type: { en: "Full-time / Contract", id: "Penuh Waktu / Kontrak" },
    summary: {
      en: "Drive zero-incident culture through JSA, safety patrols, ISO 45001/14001 audits, and emergency preparedness at project locations.",
      id: "Mendorong budaya zero-incident melalui JSA, inspeksi keselamatan, audit ISO 45001/14001, dan kesiapsiagaan darurat di lokasi proyek.",
    },
    responsibilities: {
      id: [
        "Melaksanakan inspeksi lapangan (safety patrol), safety induction, dan briefing Job Safety Analysis (JSA) harian.",
        "Memantau kepatuhan sistem manajemen mutu, lingkungan, dan K3 (ISO 9001, 14001, 45001 & SMK3).",
        "Menyusun laporan kinerja HSE, investigasi near-miss, serta tindak lanjut tindakan korektif.",
        "Menyiapkan kesiapsiagaan tanggap darurat dan pelatihan dasar K3 bagi pekerja lapangan.",
      ],
      en: [
        "Conduct daily safety patrols, safety inductions, and Job Safety Analysis (JSA) briefings.",
        "Monitor compliance with ISO 9001, 14001, 45001, and national SMK3 frameworks.",
        "Compile HSE performance reports, near-miss investigations, and corrective action tracking.",
        "Maintain emergency response readiness and basic safety training for site personnel.",
      ],
    },
    requirements: {
      id: [
        "Pendidikan minimal D3/S1 K3, Teknik Lingkungan, atau jurusan terkait.",
        "Memiliki sertifikasi AK3U Kemnaker RI yang masih aktif.",
        "Pengalaman minimal 2 tahun di proyek konstruksi, EPC, atau minyak & gas.",
        "Teliti, komunikatif, dan tegas dalam penerapan aturan keselamatan kerja.",
      ],
      en: [
        "Diploma or Bachelor's degree in Occupational Health & Safety, Environmental Engineering, or related field.",
        "Active AK3U certification from the Indonesian Ministry of Manpower.",
        "Minimum 2 years of experience in construction, EPC, or oil & gas projects.",
        "Detail-oriented, strong communicator, and firm on safety rule enforcement.",
      ],
    },
  },
  {
    id: "procurement-specialist",
    title: { en: "Procurement & Vendor Specialist", id: "Spesialis Pengadaan & Vendor" },
    department: { en: "Procurement & Equipment", id: "Pengadaan & Peralatan" },
    location: "Jakarta Selatan (HQ)",
    type: { en: "Full-time", id: "Penuh Waktu" },
    summary: {
      en: "Manage vendor qualification, RFQ evaluations, negotiation, and timely material mobilization for EPC and O&M contracts.",
      id: "Mengelola kualifikasi vendor, evaluasi RFQ, negosiasi, dan mobilisasi material tepat waktu untuk kontrak EPC dan O&M.",
    },
    responsibilities: {
      id: [
        "Menjalankan proses sourcing, permintaan penawaran (RFQ), evaluasi harga, dan negosiasi vendor.",
        "Melakukan prakualifikasi serta pemantauan kinerja pemasok material dan subkontraktor.",
        "Memastikan pengiriman material proyek tepat waktu sesuai jadwal konstruksi dan anggaran.",
        "Menjaga kepatuhan dokumentasi pengadaan selaras dengan kebijakan ISO 37001 (Anti-Penyuapan).",
      ],
      en: [
        "Execute sourcing, RFQ issuance, bid evaluation, and commercial vendor negotiations.",
        "Conduct pre-qualification and performance monitoring of material suppliers and subcontractors.",
        "Ensure on-time material delivery aligned with project schedules and budgets.",
        "Maintain compliant procurement documentation aligned with ISO 37001 anti-bribery standards.",
      ],
    },
    requirements: {
      id: [
        "Pendidikan minimal S1 Teknik Industri, Manajemen, atau bidang terkait.",
        "Pengalaman minimal 2–3 tahun di bidang pengadaan proyek konstruksi/EPC/migas.",
        "Menguasai negosiasi komersial, penyusunan PO/kontrak, dan Microsoft Excel.",
        "Berintegritas tinggi dan mampu bekerja di bawah tenggat waktu proyek.",
      ],
      en: [
        "Bachelor's degree in Industrial Engineering, Management, or related discipline.",
        "Minimum 2–3 years of procurement experience in construction, EPC, or oil & gas.",
        "Strong commercial negotiation skills, PO/contract preparation, and Microsoft Excel proficiency.",
        "High integrity and able to deliver under tight project deadlines.",
      ],
    },
  },
];

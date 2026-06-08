import { Building2, Scissors, Truck, Clock, ShieldCheck, Ruler } from "lucide-react";

export const WHATSAPP_NUMBER = "628123456789";
export const WHATSAPP_TEXT = "Halo Kawan Jaya, saya ingin berkonsultasi mengenai pemesanan seragam.";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_TEXT
)}`;

export const NAVIGATION_LINKS = [
  { label: "Beranda", href: "#hero" },
  { label: "Keunggulan", href: "#features" },
  { label: "Katalog", href: "#catalog" },
  { label: "Cara Pesan", href: "#workflow" },
  { label: "FAQ", href: "#faq" },
];

export const FEATURES = [
  {
    title: "Jahitan Kuat & Rapi",
    description: "Dikerjakan oleh penjahit profesional berpengalaman untuk memastikan kualitas standar tinggi.",
    icon: Scissors,
  },
  {
    title: "Bahan Berkualitas SNI",
    description: "Menggunakan kain pilihan yang nyaman dipakai seharian, anti luntur, dan tahan lama.",
    icon: ShieldCheck,
  },
  {
    title: "Kapasitas Produksi Besar",
    description: "Mampu melayani pesanan massal untuk sekolah tingkat SD, SMP, SMA, maupun lembaga pendidikan.",
    icon: Building2,
  },
  {
    title: "Sesuai Standar Sekolah",
    description: "Desain, ukuran, dan warna disesuaikan persis dengan aturan dan standar sekolah Anda.",
    icon: Ruler,
  },
  {
    title: "Pengiriman Tepat Waktu",
    description: "Kami menjamin pengerjaan selesai sesuai dengan estimasi waktu yang disepakati.",
    icon: Clock,
  },
  {
    title: "Distribusi Nasional",
    description: "Melayani pengiriman ke seluruh wilayah Indonesia dengan ekspedisi terpercaya.",
    icon: Truck,
  },
];

export const CATALOG_ITEMS = [
  {
    id: "sd",
    title: "Seragam SD",
    description: "Seragam merah putih lengkap dengan atribut, bahan nyaman untuk anak.",
    imageUrl: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "smp",
    title: "Seragam SMP",
    description: "Seragam biru putih standar nasional dengan jahitan presisi.",
    imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "sma",
    title: "Seragam SMA",
    description: "Seragam abu-abu putih berbahan drill atau katun pilihan yang awet.",
    imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "pramuka",
    title: "Seragam Pramuka",
    description: "Setelan pramuka siaga, penggalang, dan penegak standar Kwarnas.",
    imageUrl: "https://images.unsplash.com/photo-1601666245350-a92c0ee5b546?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "olahraga",
    title: "Kaos Olahraga",
    description: "Bahan kaos PE/Cotton dan celana training yang menyerap keringat.",
    imageUrl: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "batik",
    title: "Batik Identitas",
    description: "Seragam batik dengan motif khusus sesuai identitas sekolah Anda.",
    imageUrl: "https://images.unsplash.com/photo-1596484552834-8a58f7004f20?q=80&w=600&auto=format&fit=crop",
  },
];

export const WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Konsultasi & Estimasi",
    description: "Hubungi kami via WhatsApp untuk diskusi desain, jumlah pesanan, dan penawaran harga terbaik.",
  },
  {
    step: 2,
    title: "Persetujuan Desain & Sampel",
    description: "Kami akan membuatkan desain/sampel fisik untuk Anda setujui sebelum produksi massal dimulai.",
  },
  {
    step: 3,
    title: "Proses Produksi Masal",
    description: "Setelah sampel disetujui, kami memproses pesanan dengan tim penjahit profesional kami.",
  },
  {
    step: 4,
    title: "Quality Control & Pengiriman",
    description: "Setiap seragam melewati pengecekan kualitas sebelum dikirim dengan aman ke lokasi Anda.",
  },
];

export const FAQS = [
  {
    question: "Apakah ada minimal jumlah pemesanan (MOQ)?",
    answer: "Ya, untuk produksi seragam kami memberlakukan minimal order sebanyak 2 lusin (24 pcs) per desain agar biaya produksi lebih efisien bagi Anda.",
  },
  {
    question: "Berapa lama estimasi waktu produksi?",
    answer: "Waktu produksi standar kami berkisar antara 2 hingga 4 minggu tergantung jumlah pesanan dan tingkat kerumitan desain. Waktu pasti akan disepakati di awal.",
  },
  {
    question: "Apakah Kawan Jaya bisa membuat seragam sesuai desain khusus sekolah kami?",
    answer: "Tentu. Kami melayani pembuatan seragam secara custom (termasuk batik identitas, seragam olahraga, bordir logo, dan model kerah khusus).",
  },
  {
    question: "Apakah bisa kirim ke luar pulau Jawa?",
    answer: "Sangat bisa. Kami telah bekerja sama dengan berbagai ekspedisi darat, laut, dan udara untuk pengiriman aman ke seluruh wilayah Indonesia.",
  },
  {
    question: "Bagaimana sistem pembayarannya?",
    answer: "Sistem pembayaran kami biasanya menggunakan skema Down Payment (DP) sebesar 50% di awal sebelum produksi, dan pelunasan 50% sebelum barang dikirim.",
  },
];

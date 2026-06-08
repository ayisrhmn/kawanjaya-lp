import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL } from "@/constants/navigation";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function Hero() {
  return (
    <section id="hero" className="w-full bg-slate-50 pt-20 pb-20 md:pt-32 md:pb-32">
      <div className="container px-4 md:px-8 mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-block rounded-lg bg-amber-100 px-3 py-1 text-sm text-amber-800 font-medium mb-2">
            Konveksi Seragam Terpercaya
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
            Produsen Seragam Sekolah <span className="text-primary">Berkualitas Tinggi</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-[600px] mx-auto md:mx-0">
            Berpusat di <strong>Kabupaten Tulungagung, Jawa Timur</strong>, kami melayani pemesanan seragam sekolah secara massal untuk SD, SMP, SMA, maupun lembaga pendidikan di seluruh Indonesia dengan standar jahitan presisi, bahan anti luntur, dan pengerjaan tepat waktu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "lg" }), "font-semibold text-md h-12 px-8 bg-[#25D366] hover:bg-[#1DA851] text-white border-transparent")}
            >
              <WhatsAppIcon className="w-5 h-5 mr-2" />
              Mulai Konsultasi (WA)
            </a>
            <a 
              href="#catalog"
              className={cn(buttonVariants({ size: "lg", variant: "outline" }), "font-semibold text-md h-12 px-8")}
            >
              Lihat Katalog
            </a>
          </div>
        </div>
        <div className="flex-1 w-full max-w-[500px] md:max-w-none relative aspect-[4/3] md:aspect-square overflow-hidden rounded-2xl shadow-xl">
          <Image
            src="https://images.unsplash.com/photo-1556909211-36987daf7b4d?q=80&w=1200&auto=format&fit=crop"
            alt="Proses penjahitan seragam berkualitas"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}

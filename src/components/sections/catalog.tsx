import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CATALOG_ITEMS } from "@/constants/navigation";

export function Catalog() {
  return (
    <section id="catalog" className="w-full py-20 bg-slate-50">
      <div className="container px-4 md:px-8 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Galeri Produksi <span className="text-primary">Seragam</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Kami memproduksi berbagai jenis seragam sekolah dan instansi sesuai dengan spesifikasi dan standar yang Anda butuhkan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATALOG_ITEMS.map((item) => (
            <Card key={item.id} className="pt-0 overflow-hidden border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="relative h-64 w-full overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-slate-600 text-base">
                  {item.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { WHATSAPP_URL, NAVIGATION_LINKS, WHATSAPP_NUMBER } from "@/constants/navigation";

export function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container px-4 md:px-8 mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">KAWAN JAYA</h3>
          <p className="mb-4">
            Konveksi Seragam Sekolah Berkualitas dan Terpercaya. Melayani pesanan massal dengan standar terbaik dan harga yang kompetitif.
          </p>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Hubungi Kami</h4>
          <p className="mb-2"><strong>WhatsApp:</strong> <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{WHATSAPP_NUMBER}</a></p>
          <p><strong>Alamat:</strong> Kabupaten Tulungagung, Jawa Timur, Indonesia</p>
        </div>
      </div>
      <div className="container px-4 md:px-8 mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Kawan Jaya. Seluruh hak cipta dilindungi.</p>
      </div>
    </footer>
  );
}

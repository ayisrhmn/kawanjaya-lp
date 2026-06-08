import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Catalog } from "@/components/sections/catalog";
import { Workflow } from "@/components/sections/workflow";
import { FAQ } from "@/components/sections/faq";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center justify-between w-full">
        <Hero />
        <Features />
        <Catalog />
        <Workflow />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

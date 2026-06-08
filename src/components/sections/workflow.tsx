import { WORKFLOW_STEPS, WHATSAPP_URL } from "@/constants/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export function Workflow() {
  return (
    <section id="workflow" className="w-full py-20 bg-white">
      <div className="container px-4 md:px-8 mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Cara Mudah <span className="text-primary">Pesan Seragam</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Kami menyederhanakan alur kerja sama demi kelancaran produksi dan kepuasan Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WORKFLOW_STEPS.map((step) => (
            <div key={step.step} className="flex flex-col items-center text-center group relative">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-primary flex items-center justify-center text-2xl font-bold mb-6 z-10 shadow-sm">
                {step.step}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href={WHATSAPP_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "h-14 px-10 text-lg font-semibold shadow-md bg-[#25D366] hover:bg-[#1DA851] text-white border-transparent")}
          >
            <WhatsAppIcon className="w-6 h-6 mr-2" />
            Hubungi Kami Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}

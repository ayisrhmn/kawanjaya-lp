import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/constants/navigation";

export function FAQ() {
  return (
    <section id="faq" className="w-full py-20 bg-slate-50">
      <div className="container px-4 md:px-8 mx-auto max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Pertanyaan yang Sering <span className="text-primary">Diajukan</span>
          </h2>
          <p className="text-lg text-slate-600">
            Temukan jawaban atas pertanyaan umum terkait pemesanan seragam di Kawan Jaya.
          </p>
        </div>
        <Accordion className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          {FAQS.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-medium">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-slate-600 text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

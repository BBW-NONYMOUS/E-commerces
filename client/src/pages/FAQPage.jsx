
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const faqs = [
  {
    id: 'shipping',
    question: 'How long does shipping take?',
    answer: 'Most orders ship within 24 hours and arrive within 3-7 business days depending on your location.',
  },
  {
    id: 'returns',
    question: 'What is your return policy?',
    answer: "We offer a 30-day hassle-free return policy. If you're not satisfied with your purchase, simply contact us for a prepaid return label.",
  },
  {
    id: 'payment',
    question: 'What payment methods do you accept?',
    answer: 'We accept major credit cards, PayPal, and digital wallets. All transactions are encrypted and secure.',
  },
  {
    id: 'tracking',
    question: 'Can I track my order?',
    answer: "Yes. You'll receive a tracking number by email once your order ships so you can monitor delivery in real time.",
  },
  {
    id: 'warranty',
    question: 'Do products come with a warranty?',
    answer: 'Most products include manufacturer warranties. Specific warranty details are shown on each product page.',
  },
  {
    id: 'bulk',
    question: 'Do you offer bulk discounts?',
    answer: 'Yes. We offer special pricing for bulk orders. Contact our sales team for a custom quote.',
  },
];

export default function FAQPage({ isEmbedded = false }) {
  const ContainerTag = isEmbedded ? 'section' : 'main';
  
  return (
    <ContainerTag className="mx-auto w-full max-w-3xl px-6 py-12 lg:py-20">
      {/* Header Section */}
      <div className="mb-12 space-y-4 text-center">
        <Badge variant="secondary" className="rounded-full px-4 py-1">
          FAQ
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-foreground">
          Frequently Asked Questions
        </h1>
        <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
          Everything you need to know about our products and services.
        </p>
      </div>

      {/* Accordion Section */}
      <div className="rounded-xl border bg-card p-2 shadow-sm">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id} className="border-b-0 px-4">
              <AccordionTrigger className="py-6 text-left text-base font-medium hover:no-underline md:text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-muted-foreground md:text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Support Footer */}
      <div className="mt-16 rounded-2xl border border-dashed p-8 text-center">
        <h3 className="text-xl font-semibold">Still have questions?</h3>
        <p className="mt-2 text-muted-foreground">
          Can't find the answer you're looking for? Please chat with our friendly team.
        </p>
        <Button className="mt-6 px-8" size="lg">
          Get in Touch
        </Button>
      </div>
    </ContainerTag>
  );
}
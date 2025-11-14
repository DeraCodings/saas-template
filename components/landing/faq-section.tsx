"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does the AI rewriting work?",
    answer: "It rewrites your content using proven templates. You pick the style and tone, and our tool adapts your core message into perfectly formatted posts for platforms like LinkedIn and Twitter.",
  },
  {
    question: "Is there a free plan available?",
    answer: "Yes! You can generate 5 free posts per day. You can upgrade to Pro anytime for unlimited generations.",
  },
  {
    question: "What platforms do you support?",
    answer: "For now, you can make posts for Twitter and LinkedIn. More social networks are coming soon!",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-gray">
            Have questions? We've got answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-text-gray">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
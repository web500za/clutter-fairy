'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'

export default function FAQs() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'How long does a typical organization project take?',
            answer: 'Project duration varies depending on the size and scope. A single room typically takes 4-8 hours, while a whole home can take 2-5 days. We\'ll provide an estimated timeline during your consultation.',
        },
        {
            id: 'item-2',
            question: 'Do I need to be present during the organization process?',
            answer: 'We prefer you to be present, especially at the beginning, to help with decision-making about what to keep, donate, or discard. However, we can work independently once we understand your preferences.',
        },
        {
            id: 'item-3',
            question: 'What areas of Cape Town do you serve?',
            answer: 'We provide home organization services throughout Cape Town and surrounding areas. Contact us to confirm if we service your specific location.',
        },
        {
            id: 'item-4',
            question: 'Do you provide storage solutions and organizing products?',
            answer: 'Yes! We can recommend and source organizing products, storage solutions, and containers that work best for your space and needs. We focus on sustainable, functional solutions.',
        },
        {
            id: 'item-5',
            question: 'How much does home organization service cost?',
            answer: 'Pricing varies based on project size and complexity. We offer free consultations to assess your needs and provide a detailed quote. Contact us via WhatsApp for a personalized estimate.',
        },
    ]

    return (
        <section className="bg-muted py-16 md:py-24">
            <div className="mx-auto max-w-5xl px-4 md:px-6">
                <div className="text-center">
                    <h2 className="text-foreground text-4xl font-semibold">Frequently Asked Questions</h2>
                    <p className="text-muted-foreground mt-4 text-balance text-lg">Discover quick and comprehensive answers to common questions about our platform, services, and features.</p>
                </div>

                <div className="mt-12">
                    <Accordion
                        type="single"
                        collapsible
                        className="bg-card rounded-(--radius) w-full border border-transparent px-8 py-3 shadow">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border-dotted">
                                <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                                <AccordionContent>
                                    <p className="text-base text-muted-foreground">{item.answer}</p>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    <p className="text-muted-foreground mt-6">
                        Can't find what you're looking for?{' '}
                        <Link
                            href="https://wa.me/27763794670"
                            className="text-primary font-medium hover:underline">
                            Contact us on WhatsApp
                        </Link>
                    </p>
                </div>
            </div>
        </section>
    )
}

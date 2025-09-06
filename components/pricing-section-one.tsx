import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { Card } from '@/components/ui/card'

export default function Pricing() {
    return (
        <div className="bg-muted relative py-16 md:py-32">
            <div className="mx-auto max-w-5xl px-6">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Organization Services Packages</h2>
                    <p className="text-muted-foreground mx-auto mt-4 max-w-md text-balance text-lg">Professional home organization services tailored to transform your living spaces in Cape Town</p>
                </div>
                <div className="mt-8 md:mt-16">
                    <Card className="relative">
                        <div className="grid items-start gap-16 divide-y p-12 md:grid-cols-2 md:divide-x md:divide-y-0">
                            <div className="pb-12 text-center md:pb-0 md:pr-12">
                                <h3 className="text-2xl font-semibold">Complete Home Package</h3>
                                <p className="mt-2 text-lg">Comprehensive organization for your entire home</p>
                                <span className="mb-6 mt-12 inline-block text-6xl font-bold">
                                    Contact for Quote
                                </span>

                                <div className="flex justify-center">
                                    <Button
                                        asChild
                                        size="lg">
                                        <Link href="tel:0763794670">Get Quote</Link>
                                    </Button>
                                </div>

                                <p className="text-muted-foreground mt-12 text-sm">Includes: Initial consultation, custom organization plan, decluttering assistance, and follow-up support</p>
                            </div>
                            <div className="relative md:pl-12">
                                <ul
                                    role="list"
                                    className="space-y-6">
                                    {['Complete home assessment & planning', 'Room-by-room organization system', 'Decluttering & donation coordination', 'Custom storage solutions design'].map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-center gap-2">
                                            <Check
                                                className="text-primary size-3"
                                                strokeWidth={3.5}
                                            />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                                <p className="text-muted-foreground mt-8 text-sm">Serving all areas of Cape Town. Each project is customized to your specific needs and space requirements.</p>
                                <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
                                    <div className="flex items-center gap-2 text-sm">
                                        <span>100% Satisfaction</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span>Cape Town Specialists</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span>5-Star Reviews</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <span>Trusted Service</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}

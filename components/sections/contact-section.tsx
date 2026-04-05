"use client"

import * as React from "react"
import { MapPin, Phone, Mail, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import GradientText from "@/components/ui/gradient-text"

export function ContactSection() {
    const [isSubmitting, setIsSubmitting] = React.useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setIsSubmitting(true)

        const formData = new FormData(e.currentTarget)
        const name = formData.get("name")
        const email = formData.get("email")
        const phone = formData.get("phone")
        const message = formData.get("message")

        // Simple validation
        if (!name || !email || !phone || !message) {
            toast.error("Please fill in all fields")
            setIsSubmitting(false)
            return
        }

        console.log({ name, email, phone, message })

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))

        toast.success("Message sent successfully!", {
            description: "We will get back to you shortly.",
        })

        setIsSubmitting(false)
        e.currentTarget.reset()
    }

    return (
        <section id="contact" className="py-24 bg-background relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Left: Location & Details */}
                    <div className="space-y-12" id="location">
                        <div className="space-y-4">
                            <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold">
                                Visit Us
                            </h2>
                            <GradientText
                                element="H2"
                                className="text-4xl md:text-5xl font-serif font-bold tracking-tight"
                            >
                                Location & <br />
                                <span className="italic">Contact Details</span>
                            </GradientText>
                        </div>

                        <div className="space-y-8">
                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-border">
                                    <MapPin className="text-primary h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Our Address</h4>
                                    <p className="text-muted-foreground mt-1">St Thomas Church, Pottamelkadavu, Kerala, India</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-border">
                                    <Phone className="text-primary h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Phone Number</h4>
                                    <p className="text-muted-foreground mt-1">+91 000 000 0000</p>
                                </div>
                            </div>

                            <div className="flex gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-border">
                                    <Mail className="text-primary h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Email Address</h4>
                                    <p className="text-muted-foreground mt-1">info@stthomaschurch.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 relative">
                            <img
                                src="https://images.unsplash.com/photo-1548625361-394073347f87?q=80&w=1200"
                                alt="St Thomas Church Location"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/20" />
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="relative">
                        <div className="absolute -inset-4 bg-primary/5 rounded-[40px] blur-3xl pointer-events-none" />

                        <Card className="relative bg-card/60 backdrop-blur-2xl border-none shadow-2xl p-8 md:p-10 rounded-[40px]">
                            <div className="space-y-6">
                                <div className="space-y-2 text-center lg:text-left">
                                    <h4 className="text-2xl font-serif font-bold">Send us a Message</h4>
                                    <p className="text-muted-foreground text-sm">Have a question or request? Fill out the form below.</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <Label htmlFor="name" className="uppercase text-[10px] tracking-widest font-bold text-muted-foreground">Your Name</Label>
                                            <Input id="name" name="name" placeholder="John Doe" required className="bg-background/50 border-border focus:border-primary/50 transition-all py-6 h-auto" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="email" className="uppercase text-[10px] tracking-widest font-bold text-muted-foreground">Email Address</Label>
                                            <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background/50 border-border focus:border-primary/50 transition-all py-6 h-auto" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="phone" className="uppercase text-[10px] tracking-widest font-bold text-muted-foreground">Phone Number</Label>
                                        <Input id="phone" name="phone" placeholder="+91 00000 00000" required className="bg-background/50 border-border focus:border-primary/50 transition-all py-6 h-auto" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message" className="uppercase text-[10px] tracking-widest font-bold text-muted-foreground">Message</Label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            placeholder="How can we help you?"
                                            required
                                            className="bg-background/50 border-border focus:border-primary/50 transition-all min-h-[150px] resize-none"
                                        />
                                    </div>

                                    <Button type="submit" disabled={isSubmitting} className="w-full py-7 text-lg bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl shadow-[0_0_20px_rgba(212,175,55,0.15)] hover:shadow-[0_0_30px_rgba(212,175,55,0.25)] group transition-all duration-300 hover:scale-[1.02]">
                                        <span className="flex items-center gap-2">
                                            {isSubmitting ? "Sending..." : "Send Message"}
                                            {!isSubmitting && <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                        </span>
                                    </Button>
                                </form>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}

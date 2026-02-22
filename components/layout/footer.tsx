"use client"

import Link from "next/link"
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
    return (
        <footer className="relative bg-background pt-16 pb-8 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand & Address */}
                    <div className="col-span-1 md:col-span-1 space-y-4">
                        <h3 className="text-xl font-serif font-bold text-primary tracking-wider">
                            ST THOMAS CHURCH
                        </h3>
                        <p className="text-muted-foreground text-sm flex items-start gap-2">
                            <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                            <span>
                                Pottamelkadavu<br />
                                Kerala, India
                            </span>
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                                <Youtube className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground">
                            Quick Links
                        </h4>
                        <ul className="space-y-2">
                            {["Home", "About", "Gallery", "Location", "History", "Parish Priest"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={item === "Home" ? "/" : item === "History" ? "/history" : item === "Parish Priest" ? "/parish-priest" : `#${item.toLowerCase()}`}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors relative group w-fit block"
                                    >
                                        {item}
                                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Service Times */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground">
                            Mass Timings
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex justify-between pb-1">
                                <span>Sunday</span>
                                <span className="text-foreground">7 AM, 9 AM</span>
                            </li>
                            <li className="flex justify-between pb-1">
                                <span>Saturday</span>
                                <span className="text-foreground">6:30 AM</span>
                            </li>
                            <li className="flex justify-between pb-1">
                                <span>Weekdays</span>
                                <span className="text-foreground">6:30 AM</span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold uppercase tracking-widest text-foreground">
                            Contact Us
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Phone className="h-4 w-4 text-primary" />
                                <span>+91 000 000 0000</span>
                            </li>
                            <li className="flex items-center gap-3 text-sm text-muted-foreground">
                                <Mail className="h-4 w-4 text-primary" />
                                <span>info@stthomaschurch.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                    <p>© {new Date().getFullYear()} St Thomas Church, Pottamelkadavu. All rights reserved.</p>
                    <p>Designed with Faith & Modern Tech</p>
                </div>
            </div>
        </footer>
    )
}

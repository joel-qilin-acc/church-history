"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { gsap } from "gsap"
import { Menu, X, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location", href: "#location" },
    { name: "Church History", href: "/history" },
    { name: "Parish Priest", href: "/parish-priest" },
]

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)
    const navRef = React.useRef<HTMLElement>(null)
    const linksRef = React.useRef<(HTMLAnchorElement | null)[]>([])

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    React.useEffect(() => {
        // GSAP Link Hover Animation (subtle underline)
        linksRef.current.forEach((link) => {
            if (!link) return

            const underline = link.querySelector(".nav-underline")

            link.addEventListener("mouseenter", () => {
                gsap.to(underline, {
                    width: "100%",
                    duration: 0.3,
                    ease: "power2.out",
                })
            })

            link.addEventListener("mouseleave", () => {
                gsap.to(underline, {
                    width: "0%",
                    duration: 0.3,
                    ease: "power2.in",
                })
            })
        })
    }, [])

    return (
        <header
            ref={navRef}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/80 backdrop-blur-xl py-3 shadow-lg"
                    : "bg-transparent py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="text-2xl font-serif font-bold tracking-widest text-primary drop-shadow-md transition-all group-hover:scale-105">
                        ST THOMAS
                    </span>
                    <span className="text-primary text-xl font-serif mt-0.5 group-hover:rotate-12 transition-transform duration-500">†</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            ref={(el) => { linksRef.current[index] = el }}
                            className="relative text-sm font-medium tracking-wide text-white/70 hover:text-primary transition-colors py-1"
                        >
                            {link.name}
                            <span className="nav-underline absolute bottom-0 left-0 w-0 h-0.5 bg-primary rounded-full" />
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center space-x-4">
                    <Link
                        href="#contact"
                        className="hidden md:inline-flex px-5 py-2 text-sm font-medium tracking-wide text-white border border-white/30 rounded-full bg-transparent hover:bg-white hover:text-black transition-all duration-300"
                    >
                        Contact
                    </Link>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden text-white"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-2xl border-b border-border transition-all duration-300 overflow-hidden",
                    isOpen ? "max-height-screen opacity-100 py-6" : "max-h-0 opacity-0 py-0"
                )}
            >
                <nav className="flex flex-col items-center space-y-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-lg font-medium text-white/70 hover:text-primary transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="#contact"
                        className="px-6 py-2 text-lg font-medium text-white border border-white/30 rounded-full bg-transparent hover:bg-white hover:text-black transition-all duration-300"
                        onClick={() => setIsOpen(false)}
                    >
                        Contact
                    </Link>
                </nav>
            </div>
        </header>
    )
}

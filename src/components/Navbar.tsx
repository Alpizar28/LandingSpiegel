"use client";

import Link from "next/link";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WHATSAPP_LINK = "https://wa.me/5077773521"; // Confirmar número

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Inicio", href: "#" },
        { name: "Servicios", href: "#servicios" },
        { name: "La Clínica", href: "#clinica" },
        { name: "Ubicación", href: "#ubicacion" },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-primary/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
                {/* Logo */}
                <Link href="/" className="flex flex-col">
                    <span className="font-display text-xl font-bold tracking-tight text-primary uppercase leading-tight">
                        Dr. Spiegel
                    </span>
                    <span className="text-[10px] text-accent-dental font-medium uppercase tracking-[0.2em]">
                        Ortodoncia & Odontología
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-primary/70 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href={WHATSAPP_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-premium bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md active:scale-95 flex items-center gap-2 text-sm py-2 px-5"
                    >
                        <MessageCircle className="w-4 h-4" />
                        Agendar Cita
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-primary p-2"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-primary/5 overflow-hidden"
                    >
                        <div className="container-custom py-6 flex flex-col space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium text-primary/80"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <a
                                href={WHATSAPP_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 rounded-premium bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md active:scale-95 w-full text-center"
                            >
                                Solicitar Cita vía WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

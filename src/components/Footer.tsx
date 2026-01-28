"use client";

import { Instagram, MapPin, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-primary text-white/60 py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                    <div className="max-w-xs">
                        <h3 className="font-display text-2xl font-bold text-white mb-4 uppercase">Dr. Spiegel</h3>
                        <p className="text-sm leading-relaxed">
                            Excelencia quirúrgica y ortodoncia especializada en un ambiente
                            diseñado para tu comodidad y bienestar.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Legal</h4>
                            <ul className="space-y-2 text-sm">
                                <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Términos</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Redes</h4>
                            <div className="flex gap-4">
                                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                                    <Instagram className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} Clínica Dental Dr. Juan Ramón Spiegel T.</p>
                    <p>Made with ❤️ by <a href="https://jokem.tech/" className="text-white hover:underline">Jokem Technologies</a></p>
                </div>
            </div>
        </footer>
    );
}

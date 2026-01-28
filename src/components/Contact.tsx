"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Instagram } from "lucide-react";

export default function Contact() {
    const schedule = [
        { day: "Lunes", hours: "11 a.m. – 7 p.m." },
        { day: "Martes", hours: "11 a.m. – 7 p.m." },
        { day: "Miércoles", hours: "11 a.m. – 7 p.m." },
        { day: "Jueves", hours: "11 a.m. – 7 p.m." },
        { day: "Viernes", hours: "11 a.m. – 7 p.m." },
        { day: "Sábado", hours: "9 a.m. – 1 p.m." },
        { day: "Domingo", hours: "Cerrado", closed: true },
    ];

    return (
        <section id="ubicacion" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 item-start">
                    {/* Contact Info */}
                    <div className="flex-1 space-y-12">
                        <div>
                            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
                                ¿Listo para tu nueva <span className="text-accent-dental">sonrisa?</span>
                            </h2>
                            <p className="text-primary/60 max-w-md">
                                Agenda tu cita hoy mismo. Estamos ubicados en el corazón de David,
                                Chiriquí, brindando atención de clase mundial.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-primary font-bold">
                                    <div className="p-2 rounded-lg bg-accent-warm text-accent-dental">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    Llámanos
                                </div>
                                <p className="text-primary/60 text-sm">777-3521 / 777-3522</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-primary font-bold">
                                    <div className="p-2 rounded-lg bg-accent-warm text-accent-dental">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    Ubicación
                                </div>
                                <p className="text-primary/60 text-sm leading-relaxed">
                                    Calle Juan A. Guizado y Ave 10 Oeste<br />
                                    David, Provincia de Chiriquí
                                </p>
                            </div>
                        </div>

                        {/* Schedule */}
                        <div className="bg-white/70 backdrop-blur-md border border-white/20 shadow-premium rounded-premium transition-all duration-300 p-8 border-none bg-accent-warm/20">
                            <div className="flex items-center gap-3 text-primary font-bold mb-6 text-lg">
                                <Clock className="w-5 h-5 text-accent-dental" />
                                Horario de Atención
                            </div>
                            <div className="space-y-3">
                                {schedule.map((item) => (
                                    <div key={item.day} className="flex justify-between items-center py-2 border-b border-primary/5 last:border-0">
                                        <span className="text-sm font-medium text-primary/80">{item.day}</span>
                                        <span className={`text-sm ${item.closed ? 'text-red-400 font-semibold' : 'text-primary/60'}`}>
                                            {item.hours}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Map / Visual */}
                    <div className="flex-1 w-full min-h-[400px] lg:min-h-full">
                        <div className="w-full h-full bg-accent-warm rounded-[40px] overflow-hidden shadow-premium relative group">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15797.319438456677!2d-82.4333!3d8.4333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMjYnMDAuMCJOIDgywrAyNicwMC4wIlc!5e0!3m2!1ses!2spa!4v1700000000000!5m2!1ses!2spa"
                                className="w-full h-full border-0 absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity grayscale hover:grayscale-0 duration-700"
                                loading="lazy"
                            ></iframe>
                            <div className="absolute bottom-6 right-6 p-4 bg-white/70 backdrop-blur-md border border-white/20 shadow-premium rounded-premium transition-all duration-300 border-none bg-white shadow-xl">
                                <p className="text-xs font-bold uppercase mb-1 tracking-widest text-accent-dental">Dirección</p>
                                <p className="text-sm font-medium">David, Chiriquí, Panamá</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

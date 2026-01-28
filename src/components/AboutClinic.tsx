"use client";

import { motion } from "framer-motion";
import { Coffee, Cloud, Shield } from "lucide-react";

export default function AboutClinic() {
    return (
        <section id="clinica" className="py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    {/* Images Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-4 relative">
                        <div className="absolute inset-0 bg-accent-dental/5 blur-[100px] -z-10" />
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="aspect-[3/4] rounded-3xl bg-accent-warm border-4 border-white shadow-xl overflow-hidden mt-12"
                        >
                            <img
                                src="/images/clinic_waiting_room.png"
                                alt="Sala de espera - Clínica Dr. Spiegel"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="aspect-[3/4] rounded-3xl bg-white border-4 border-white shadow-xl overflow-hidden"
                        >
                            <img
                                src="/images/clinic_treatment_room.png"
                                alt="Sala de tratamiento - Clínica Dr. Spiegel"
                                className="w-full h-full object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Text Content */}
                    <div className="flex-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="font-display text-3xl md:text-5xl font-bold mb-8 leading-tight">
                                Un Espacio Diseñado para <br />
                                <span className="text-accent-dental italic font-normal">tu Tranquilidad.</span>
                            </h2>
                            <p className="text-lg text-primary/70 mb-10 leading-relaxed">
                                Nuestra clínica no es una consulta convencional. Hemos creado un entorno
                                <strong> blanco, minimalista y profundamente acogedor</strong>, donde cada
                                detalle está pensado para reducir el estrés y brindarte una experiencia premium.
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-2 rounded-lg bg-accent-warm text-accent-dental">
                                        <Cloud className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Ambiente Sereno</h4>
                                        <p className="text-sm text-primary/60">Espacios amplios y luminosos que invitan al descanso.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-2 rounded-lg bg-accent-warm text-accent-dental">
                                        <Coffee className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Atención Personalizada</h4>
                                        <p className="text-sm text-primary/60">El Dr. Spiegel atiende cada caso con dedicación exclusiva.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-2 rounded-lg bg-accent-warm text-accent-dental">
                                        <Shield className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary">Tecnología de Punta</h4>
                                        <p className="text-sm text-primary/60">Equipos modernos para diagnósticos precisos y cómodos.</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

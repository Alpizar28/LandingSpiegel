"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background patterns */}
            <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-accent-warm/50 rounded-l-[100px] hidden lg:block" />
            <div className="absolute top-1/4 left-1/4 -z-10 w-96 h-96 bg-accent-dental/5 blur-[120px] rounded-full" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-dental/10 text-accent-dental text-sm font-semibold tracking-wide uppercase mb-6">
                                Especialista en Ortodoncia
                            </span>
                            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
                                Tu sonrisa merece <br className="hidden lg:block" />
                                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-dental">atención experta.</span>
                            </h1>
                            <p className="text-lg md:text-xl text-primary/60 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                                El Dr. Juan Ramón Spiegel T. combina experiencia quirúrgica con
                                tecnología de punta para brindarte una clínica acogedora y
                                resultados excepcionales en David, Chiriquí.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <a
                                    href="https://wa.me/5077773521"
                                    className="inline-flex items-center justify-center px-6 py-3 rounded-premium bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md active:scale-95 group"
                                >
                                    Agendar Valoración
                                    <MessageCircle className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
                                </a>
                                <a href="#servicios" className="inline-flex items-center justify-center px-6 py-3 rounded-premium border-2 border-primary/10 text-primary font-medium hover:bg-primary/5 transition-all active:scale-95 group">
                                    Conoce nuestros servicios
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="mt-12 flex items-center justify-center lg:justify-start gap-8 border-t border-primary/5 pt-8"
                        >
                            <div>
                                <span className="block text-2xl font-display font-bold">+15</span>
                                <span className="text-sm text-primary/50">Años de Exp.</span>
                            </div>
                            <div className="w-px h-8 bg-primary/10" />
                            <div>
                                <span className="block text-2xl font-display font-bold">100%</span>
                                <span className="text-sm text-primary/50">Compromiso</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Image/Mockup */}
                    <div className="flex-1 relative w-full max-w-[600px]">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="relative aspect-square"
                        >
                            {/* Fake Clinic Image Container */}
                            <div className="w-full h-full rounded-[40px] bg-accent-warm border-8 border-white shadow-2xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-accent-dental/20 to-transparent z-10" />
                                <img
                                    src="/images/hero_clinic_main.png"
                                    alt="Clínica Dental Dr. Spiegel - Interior moderno y acogedor"
                                    className="w-full h-full object-cover"
                                />
                                {/* Floating card */}
                                <motion.div
                                    animate={{ y: [0, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                    className="absolute bottom-10 -left-6 bg-white/70 backdrop-blur-md border border-white/20 shadow-premium rounded-premium transition-all duration-300 p-4 hidden sm:block z-20"
                                >
                                    <p className="text-xs font-bold uppercase tracking-widest text-accent-dental mb-1">Nueva Clínica</p>
                                    <p className="text-sm font-medium">Ambiente Blanco & Acogedor</p>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

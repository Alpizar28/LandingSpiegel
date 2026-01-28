"use client";

import { motion } from "framer-motion";
import { Sparkles, Activity, ShieldCheck, HeartPulse } from "lucide-react";

const services = [
    {
        title: "Ortodoncia Especializada",
        description: "Nuestra especialidad máxima. Corregimos la alineación dental con los métodos más avanzados y estéticos.",
        icon: <Sparkles className="w-6 h-6" />,
    },
    {
        title: "Limpieza Dental",
        description: "Prevención y cuidado integral para mantener tu salud bucal impecable y libre de sarro.",
        icon: <Activity className="w-6 h-6" />,
    },
    {
        title: "Cirugías Menores",
        description: "Intervenciones precisas y seguras realizadas con el máximo cuidado quirúrgico.",
        icon: <ShieldCheck className="w-6 h-6" />,
    },
    {
        title: "Odontología Estética",
        description: "Mejoramos la armonía de tu sonrisa con tratamientos restauradores de alta fidelidad.",
        icon: <HeartPulse className="w-6 h-6" />,
    },
];

export default function Services() {
    return (
        <section id="servicios" className="py-24 bg-accent-warm/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-display text-3xl md:text-5xl font-bold mb-4"
                    >
                        Excelencia en <span className="text-accent-dental">Servicios Dentales</span>
                    </motion.h2>
                    <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: 80 }}
                        viewport={{ once: true }}
                        className="h-1.5 bg-accent-dental mx-auto rounded-full"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/70 backdrop-blur-md border border-white/20 shadow-premium rounded-premium transition-all duration-300 p-8 hover:translate-y-[-8px] border-none group"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-primary/5 text-accent-dental flex items-center justify-center mb-6 group-hover:bg-accent-dental group-hover:text-white transition-colors">
                                {service.icon}
                            </div>
                            <h3 className="font-display text-xl font-bold mb-3 text-primary">
                                {service.title}
                            </h3>
                            <p className="text-primary/60 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

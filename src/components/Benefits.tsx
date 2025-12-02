"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, HeartPulse } from "lucide-react";

const benefits = [
    {
        icon: Leaf,
        title: "Resultados Exclusivos",
        description: "Planos alimentares criados com base no seu estilo de vida, objetivos e preferências, garantindo adesão e resultados.",
    },
    {
        icon: ShieldCheck,
        title: "Acompanhamento Diferenciado",
        description: "Consultas aprofundadas e suporte contínuo para garantir que você esteja sempre no caminho certo.",
    },
    {
        icon: HeartPulse,
        title: "Transformação Completa",
        description: "Não se trata apenas de perder peso, mas de criar um estilo de vida saudável e sustentável para sempre.",
    },
];

export function Benefits() {
    return (
        <section id="benefits" className="py-20 bg-primary text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                        Por que escolher um acompanhamento nutricional premium?
                    </h2>
                    <p className="text-primary-foreground/80 text-lg">
                        Invista em você com um método comprovado que une ciência, empatia e personalização.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/20 transition-all"
                        >
                            <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-6 text-white shadow-lg">
                                <benefit.icon size={28} />
                            </div>
                            <h3 className="text-xl font-bold mb-4">{benefit.title}</h3>
                            <p className="text-primary-foreground/80 leading-relaxed">
                                {benefit.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

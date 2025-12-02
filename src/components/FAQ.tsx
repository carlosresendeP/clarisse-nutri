"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "Como funciona a primeira consulta?",
        answer: "A primeira consulta é um momento de conhecermos profundamente seu histórico, rotina e objetivos. Realizamos uma avaliação completa e definimos juntos as melhores estratégias para seu caso.",
    },
    {
        question: "O plano alimentar é difícil de seguir?",
        answer: "Não! Todo o planejamento é feito respeitando suas preferências, aversões e rotina. O objetivo é criar algo sustentável e prazeroso, não uma dieta restritiva.",
    },
    {
        question: "Aceita convênio médico?",
        answer: "Trabalhamos apenas com atendimentos particulares para garantir a qualidade e o tempo necessário para cada paciente. Porém, emitimos recibo para reembolso.",
    },
    {
        question: "Quanto tempo dura o acompanhamento?",
        answer: "Isso varia de acordo com seus objetivos. Temos planos trimestrais e semestrais, além de consultas avulsas. A maioria dos pacientes opta pelo acompanhamento contínuo para melhores resultados.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-background">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
                        Dúvidas Frequentes
                    </h2>
                    <p className="text-muted-foreground">
                        Tire suas dúvidas sobre o acompanhamento nutricional.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-xl overflow-hidden bg-white"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-medium text-lg text-foreground">{faq.question}</span>
                                {openIndex === index ? (
                                    <Minus className="text-accent shrink-0" />
                                ) : (
                                    <Plus className="text-accent shrink-0" />
                                )}
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="p-6 pt-0 text-muted-foreground leading-relaxed border-t border-gray-100 mt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

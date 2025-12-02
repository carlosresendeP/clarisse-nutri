"use client";

import { Check } from "lucide-react";

const services = [
    {
        title: "Consulta Avulsa",
        price: "R$ 350",
        description: "Ideal para quem busca orientações pontuais e um plano inicial.",
        features: [
            "Anamnese completa",
            "Avaliação antropométrica",
            "Plano alimentar personalizado",
            "Suporte por 30 dias",
        ],
        highlight: false,
    },
    {
        title: "Plano Trimestral",
        price: "R$ 900",
        description: "O mais escolhido para quem busca uma transformação consistente.",
        features: [
            "3 Consultas (1 por mês)",
            "Ajustes no plano alimentar",
            "Avaliação de exames",
            "Suporte via WhatsApp",
            "E-book de receitas exclusivas",
        ],
        highlight: true,
    },
    {
        title: "Mentoria Premium",
        price: "R$ 1.500",
        description: "Acompanhamento VIP para resultados acelerados e alta performance.",
        features: [
            "6 Consultas (quinzenais)",
            "Acompanhamento diário",
            "Personal Shopper (mercado)",
            "Suporte prioritário",
            "Kit de boas-vindas",
        ],
        highlight: false,
    },
];

export function Services() {
    return (
        <section id="services" className="py-20 bg-background">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-accent font-semibold tracking-wider uppercase text-sm">Nossos Planos</span>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mt-2">
                        Escolha o melhor caminho para sua saúde
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`relative p-8 rounded-3xl border transition-all duration-300 hover:shadow-xl ${service.highlight
                                    ? "bg-white border-accent shadow-lg scale-105 z-10"
                                    : "bg-white border-gray-100 hover:border-accent/30"
                                }`}
                        >
                            {service.highlight && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                                    Mais Popular
                                </div>
                            )}
                            <h3 className="text-2xl font-bold text-primary mb-2">{service.title}</h3>
                            <div className="flex items-baseline gap-1 mb-4">
                                <span className="text-4xl font-bold text-foreground">{service.price}</span>
                            </div>
                            <p className="text-muted-foreground mb-8 text-sm">{service.description}</p>

                            <ul className="space-y-4 mb-8">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-sm text-foreground/80">
                                        <div className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                                            <Check size={12} />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-3 rounded-xl font-medium transition-all ${service.highlight
                                        ? "bg-primary text-white hover:bg-primary/90"
                                        : "bg-secondary text-primary hover:bg-secondary/80"
                                    }`}
                            >
                                Começar Agora
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

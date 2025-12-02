import Link from "next/link";
import { Instagram, Facebook, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-2">
                        <Link href="/" className="text-2xl font-serif font-bold text-primary mb-4 block">
                            Clarisse Souza
                        </Link>
                        <p className="text-muted-foreground mb-6 max-w-sm">
                            Nutrição baseada em evidências, focada em resultados reais e duradouros. Transforme sua relação com a comida e com seu corpo.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-foreground mb-6">Links Rápidos</h4>
                        <ul className="space-y-3">
                            <li><Link href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">Sobre Mim</Link></li>
                            <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Serviços</Link></li>
                            <li><Link href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">Depoimentos</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-foreground mb-6">Contato</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Mail size={18} className="text-accent" />
                                contato@clarissenutri.com
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Phone size={18} className="text-accent" />
                                (11) 99999-9999
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <MapPin size={18} className="text-accent" />
                                Av. Paulista, 1000 - SP
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Clarisse Souza Nutrição. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}

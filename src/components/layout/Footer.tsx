import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-secondary/30 border-t border-border mt-auto">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold tracking-tight">Sébastien Pousaz</h3>
                        <p className="text-sm text-muted-foreground">
                            Courtage en assurances indépendant.<br />
                            Expertise Suisse.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-medium mb-4">Navigation</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="#hero" className="hover:text-foreground transition-colors">Accueil</Link></li>
                            <li><Link href="#services" className="hover:text-foreground transition-colors">Services</Link></li>
                            <li><Link href="#about" className="hover:text-foreground transition-colors">À propos</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium mb-4">Légal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/mentions-legales" className="hover:text-foreground transition-colors">Mentions Légales</Link></li>
                            <li><Link href="/confidentialite" className="hover:text-foreground transition-colors">Confidentialité</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-medium mb-4">Contact</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                            <span className="block text-foreground font-medium">+41 79 639 20 20</span>
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Disponible pour tout conseil personnalisé.
                        </p>
                    </div>
                </div>

                <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Sébastien Pousaz. Tous droits réservés.</p>
                    <p className="mt-2 md:mt-0">Design by MySphere</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

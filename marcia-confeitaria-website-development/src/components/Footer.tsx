import { Cake, Heart, MessageCircle } from "lucide-react";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-chocolate text-cream-100 relative overflow-hidden">
      {/* Decorative wave */}
      <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-cream-100 to-transparent" />
      <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-rose-warm/10 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-warm to-rose-deep flex items-center justify-center shadow-md">
                <Cake className="w-6 h-6 text-cream-50" strokeWidth={2} />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xl font-bold text-cream-50">Marcia</span>
                <span className="font-script text-base text-gold -mt-1">Confeitaria</span>
              </div>
            </div>
            <p className="text-cream-200/70 max-w-md leading-relaxed">
              Bolos artesanais e salgados feitos com amor em Lucas do Rio Verde - MT. Sabor que
              conquista a cada mordida.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="https://wa.me/5565999145875"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-cream-50/10 hover:bg-rose-warm flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-cream-50/10 hover:bg-rose-warm flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-cream-50/10 hover:bg-rose-warm flex items-center justify-center transition-colors"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display font-bold text-cream-50 mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "#inicio", label: "Início" },
                { href: "#sobre", label: "Sobre nós" },
                { href: "#cardapio", label: "Cardápio" },
                { href: "#galeria", label: "Galeria" },
                { href: "#avaliacoes", label: "Avaliações" },
                { href: "#contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-cream-200/70 hover:text-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-cream-50 mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-cream-200/70">
              <li>
                <p className="text-cream-50/90 font-medium">Endereço</p>
                <p>Av. Paraná, 1358 - Centro</p>
                <p>Lucas do Rio Verde - MT</p>
                <p>78455-000</p>
              </li>
              <li>
                <p className="text-cream-50/90 font-medium mt-3">Telefone</p>
                <a href="tel:+5565999145875" className="hover:text-gold transition-colors">
                  (65) 99914-5875
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-cream-50/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-cream-200/50">
          <p>© {new Date().getFullYear()} Marcia Confeitaria. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5">
            Feito com <Heart className="w-4 h-4 fill-rose-warm text-rose-warm" /> em Lucas do Rio Verde
          </p>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/5565999145875"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/40 flex items-center justify-center text-white hover:scale-110 transition-all"
      >
        <MessageCircle className="w-7 h-7 fill-white" />
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-30" />
      </a>
    </footer>
  );
}

import { useState, useEffect } from "react";
import { Menu, X, Cake } from "lucide-react";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#cardapio", label: "Cardápio" },
  { href: "#galeria", label: "Galeria" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream-50/95 backdrop-blur-md shadow-sm border-b border-cream-200"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-rose-warm to-rose-deep flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Cake className="w-6 h-6 text-cream-50" strokeWidth={2} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-xl font-bold text-chocolate">
                Marcia
              </span>
              <span className="font-script text-base text-rose-warm -mt-1">
                Confeitaria
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-chocolate-light hover:text-rose-warm transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-warm transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="https://wa.me/5565999145875"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-warm to-rose-deep text-cream-50 text-sm font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            Fazer Pedido
          </a>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-cream-100 text-chocolate"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden pb-6 pt-2 border-t border-cream-200">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-chocolate-light hover:bg-cream-100 hover:text-rose-warm font-medium"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://wa.me/5565999145875"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 mx-4 px-5 py-3 rounded-full bg-gradient-to-r from-rose-warm to-rose-deep text-cream-50 text-center font-semibold shadow-md"
              >
                Fazer Pedido no WhatsApp
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

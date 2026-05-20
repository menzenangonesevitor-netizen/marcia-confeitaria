import { useState } from "react";

type Category = "todos" | "bolos" | "salgados" | "doces";

type Item = {
  name: string;
  description: string;
  price: string;
  category: Exclude<Category, "todos">;
  tag?: string;
  featured?: boolean;
};

const menuItems: Item[] = [
  {
    name: "Bolo de Aniversário Decorado",
    description: "Bolo personalizado com recheio à sua escolha e decoração artesanal.",
    price: "sob consulta",
    category: "bolos",
    tag: "Mais Pedido",
    featured: true,
  },
  {
    name: "Bolo Caseiro de Chocolate",
    description: "Massa fofinha de chocolate com cobertura cremosa de brigadeiro.",
    price: "a partir de R$ 60",
    category: "bolos",
  },
  {
    name: "Bolo de Cenoura com Brigadeiro",
    description: "Clássico brasileiro, massa úmida e cobertura generosa.",
    price: "a partir de R$ 55",
    category: "bolos",
  },
  {
    name: "Naked Cake com Frutas Vermelhas",
    description: "Bolo elegante, recheio leve e frutas frescas para sua festa.",
    price: "sob consulta",
    category: "bolos",
    tag: "Novidade",
  },
  {
    name: "Bolo de Festa Infantil",
    description: "Temas personalizados para alegrar a festa do seu pequeno.",
    price: "sob consulta",
    category: "bolos",
  },
  {
    name: "Risoles de Presunto e Queijo",
    description: "Massa crocante por fora, recheio cremoso por dentro. Cento disponível.",
    price: "cento sob consulta",
    category: "salgados",
    featured: true,
  },
  {
    name: "Pastelzinho Assado",
    description: "Variedades de recheios, massa leve e douradinha.",
    price: "cento sob consulta",
    category: "salgados",
    tag: "Queridinho",
  },
  {
    name: "Coxinha de Frango",
    description: "Frango desfiado temperado, empanado crocante. A unidade perfeita.",
    price: "unidade a partir de R$ 5",
    category: "salgados",
  },
  {
    name: "Kibe Recheado",
    description: "Recheio cremoso de catupiry com tempero especial.",
    price: "unidade a partir de R$ 6",
    category: "salgados",
  },
  {
    name: "Bolinha de Queijo",
    description: "Crocante por fora, queijo derretido por dentro. Perfeita pro lanche.",
    price: "cento sob consulta",
    category: "salgados",
  },
  {
    name: "Brigadeiro Gourmet",
    description: "Sabores variados: tradicional, ninho, pistache, maracujá e mais.",
    price: "cento sob consulta",
    category: "doces",
    featured: true,
  },
  {
    name: "Beijinho de Coco",
    description: "Clássico cremoso com coco fresco e cravo decorativo.",
    price: "cento sob consulta",
    category: "doces",
  },
  {
    name: "Cajuzinho",
    description: "Amendoim moído na medida certa, formato tradicional e delicioso.",
    price: "cento sob consulta",
    category: "doces",
  },
  {
    name: "Bem-Casado",
    description: "Doce tradicional para casamentos e eventos especiais.",
    price: "unidade sob consulta",
    category: "doces",
    tag: "Eventos",
  },
];

const categories: { id: Category; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "bolos", label: "Bolos" },
  { id: "salgados", label: "Salgados" },
  { id: "doces", label: "Doces" },
];

export default function Menu() {
  const [active, setActive] = useState<Category>("todos");
  const filtered = active === "todos" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="cardapio" className="relative py-24 lg:py-32 bg-gradient-to-b from-cream-100 to-cream-50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 -left-20 w-72 h-72 rounded-full bg-rose-warm/5 blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-80 h-80 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-script text-2xl text-rose-warm">Cardápio</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-chocolate leading-tight mt-1">
            Nossas <span className="italic text-rose-deep">delícias</span>
          </h2>
          <p className="ornament text-chocolate-light/70 mt-4">
            Sabores feitos com carinho para cada ocasião
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all ${
                active === c.id
                  ? "bg-gradient-to-r from-rose-warm to-rose-deep text-cream-50 shadow-md shadow-rose-warm/30"
                  : "bg-white border border-cream-200 text-chocolate-light hover:border-rose-warm hover:text-rose-warm"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Items grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.name}
              className="group relative bg-white rounded-2xl p-6 border border-cream-200 hover:border-rose-warm/40 hover:shadow-xl hover:shadow-rose-warm/10 transition-all duration-300 hover:-translate-y-1"
            >
              {item.tag && (
                <span className="absolute -top-3 right-5 px-3 py-1 rounded-full bg-gradient-to-r from-gold to-gold-dark text-white text-xs font-semibold shadow-md">
                  {item.tag}
                </span>
              )}
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  item.featured
                    ? "bg-gradient-to-br from-rose-warm to-rose-deep"
                    : "bg-cream-100"
                }`}>
                  <span className={`text-xl ${item.featured ? "text-cream-50" : ""}`}>
                    {item.category === "bolos" ? "🎂" : item.category === "salgados" ? "🥐" : "🍬"}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-lg text-chocolate leading-tight">
                    {item.name}
                  </h3>
                  <p className="text-sm text-chocolate-light/70 mt-1.5 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-dashed border-cream-200">
                    <span className="font-semibold text-rose-deep text-sm">{item.price}</span>
                    <a
                      href="https://wa.me/5565999145875"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-chocolate-light/60 hover:text-rose-warm transition-colors"
                    >
                      Encomendar →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14 p-8 rounded-3xl bg-gradient-to-br from-chocolate to-chocolate-light text-cream-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-rose-warm/20 blur-3xl" />
          <div className="relative">
            <p className="font-script text-2xl text-gold">Feito especialmente para você</p>
            <h3 className="font-display text-3xl font-bold mt-2">Quer algo personalizado?</h3>
            <p className="text-cream-100/80 max-w-xl mx-auto mt-3">
              Fazemos bolos e kits de festa sob medida para sua ocasião especial. Entre em contato e
              vamos criar algo inesquecível juntos.
            </p>
            <a
              href="https://wa.me/5565999145875"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-8 py-3.5 rounded-full bg-cream-50 text-chocolate font-semibold shadow-lg hover:scale-105 transition-all"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

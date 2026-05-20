const images = [
  { src: "/images/hero-cake.jpg", alt: "Bolo decorado artesanal", tag: "Bolos", tall: true },
  { src: "/images/salgados.jpg", alt: "Salgados variados", tag: "Salgados" },
  { src: "/images/bolo-aniversario.jpg", alt: "Bolo de aniversário elegante", tag: "Bolos" },
  { src: "/images/bakery-interior.jpg", alt: "Ambiente da confeitaria", tag: "Ambiente", tall: true },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 lg:py-32 bg-cream-50 paper-texture">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-script text-2xl text-rose-warm">Galeria</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-chocolate leading-tight mt-1">
            Momentos <span className="italic text-rose-deep">doces</span>
          </h2>
          <p className="ornament text-chocolate-light/70 mt-4">
            Uma amostra das delícias que preparamos
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-[180px] lg:auto-rows-[200px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer ${
                img.tall ? "row-span-2" : ""
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-chocolate/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-cream-50 translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="font-script text-lg text-gold">{img.tag}</span>
                <p className="font-display font-semibold text-sm sm:text-base">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="https://wa.me/5565999145875"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-rose-warm font-semibold hover:gap-3 transition-all"
          >
            Quer ver mais? Fale com a gente →
          </a>
        </div>
      </div>
    </section>
  );
}

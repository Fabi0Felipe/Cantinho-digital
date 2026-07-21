import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Search,
  Menu as MenuIcon,
  X,
  Instagram,
  Facebook,
  ChevronRight,
  Utensils,
  Pizza as PizzaIcon,
  Sandwich,
  GlassWater,
  Award,
  Heart,
  Sparkles,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/hooks/use-cart";
import { CartButton } from "@/components/CartDrawer";
import heroPizza from "@/assets/hero-pizza.jpg";
import pizza2 from "@/assets/pizza-2.jpg";
import pizza3 from "@/assets/pizza-3.jpg";
import pastel from "@/assets/pastel.jpg";
import parmegiana from "@/assets/parmegiana.jpg";
import picanha from "@/assets/picanha.jpg";
import sucos from "@/assets/sucos.jpg";
import interior from "@/assets/interior.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const WHATSAPP = "5584999894933";
const PHONE_DISPLAY = "(84) 99989-4933";
const ADDRESS = "Av. Ângelo Varela, 255 - Centro, Alto do Rodrigues/RN";
const MAPS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(ADDRESS);
const MAPS_EMBED =
  "https://www.google.com/maps?q=" + encodeURIComponent(ADDRESS) + "&output=embed";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
  "Olá! Gostaria de fazer um pedido na Pizzaria Cantinho do Céu."
)}`;

type PizzaSizes = { pequena?: number; media?: number; grande?: number; familia?: number };
type PizzaItem = { name: string; sizes: PizzaSizes };
type Variant = { label: string; price: number };
type MenuItem = { name: string; price?: number; variants?: Variant[] };

const pizzas: PizzaItem[] = [
  { name: "Quatro Estações", sizes: { pequena: 21, media: 30, grande: 35, familia: 41 } },
  { name: "Atum", sizes: { pequena: 21, media: 30, grande: 35, familia: 41 } },
  { name: "Completa", sizes: { pequena: 21, media: 30, grande: 35, familia: 41 } },
  { name: "Calabresa", sizes: { pequena: 18, media: 26, grande: 32, familia: 38 } },
  { name: "Frango", sizes: { pequena: 18, media: 26, grande: 32, familia: 38 } },
  { name: "Mussarela", sizes: { pequena: 21, media: 30, grande: 35, familia: 40 } },
  { name: "Portuguesa", sizes: { pequena: 18, media: 26, grande: 32, familia: 38 } },
  { name: "Arroxa Cumpade", sizes: { pequena: 21, media: 30, grande: 35, familia: 41 } },
  { name: "Catupiry", sizes: { pequena: 18, media: 26, grande: 32, familia: 38 } },
  { name: "Pai d'Água", sizes: { pequena: 18, media: 30, grande: 35, familia: 41 } },
  { name: "Camarão", sizes: { pequena: 23.5, media: 35.5, grande: 41, familia: 45.5 } },
  { name: "Mista", sizes: { pequena: 18, media: 26, grande: 32, familia: 38 } },
  { name: "Bacon", sizes: { pequena: 21, media: 30, grande: 35, familia: 41 } },
];

const pratos: MenuItem[] = [
  { name: "Filé à Parmegiana", variants: [{ label: "Individual", price: 20 }, { label: "Grande", price: 30 }] },
  { name: "Supremo de Frango", variants: [{ label: "Individual", price: 18 }] },
  { name: "Espaguete Bolonhesa", variants: [{ label: "Individual", price: 15 }, { label: "Grande", price: 25 }] },
  { name: "Frango à Parmegiana", variants: [{ label: "Individual", price: 20 }, { label: "Grande", price: 30 }] },
  { name: "Camarão à Parmegiana", variants: [{ label: "Individual", price: 25 }, { label: "Grande", price: 40 }] },
  { name: "Picanha na Pedra", variants: [{ label: "Grande", price: 35 }] },
  { name: "Bisteca Suína na Pedra", variants: [{ label: "Grande", price: 35 }] },
];

const sanduiches: MenuItem[] = [
  { name: "Torrada", price: 3 },
  { name: "Hambúrguer Simples", price: 4 },
  { name: "X-Burguer", price: 6 },
  { name: "X-Frango", price: 6 },
  { name: "X-Burguer com Ovo", price: 7 },
  { name: "X-Calabresa", price: 6 },
  { name: "X-Salada", price: 4 },
  { name: "Filé de Frango", price: 6 },
  { name: "Eggs Burguer", price: 7 },
  { name: "Especial (Bauru)", price: 8.5 },
  { name: "X-Bacon", price: 6 },
  { name: "X-Filé", price: 6 },
  { name: "Sanduíche Paidegua", price: 11 },
];

const pasteis: MenuItem[] = [
  { name: "Carne", price: 4 },
  { name: "Queijo", price: 4 },
  { name: "Misto", price: 4 },
  { name: "Frango", price: 4 },
  { name: "Carne com Queijo", price: 6 },
  { name: "Queijo Coalho", price: 6 },
  { name: "Frango com Queijo", price: 6 },
  { name: "Misto com Catupiry", price: 7 },
  { name: "Carne com Ovo", price: 6 },
  { name: "Frango com Ovo", price: 6 },
  { name: "Calabresa com Queijo", price: 6 },
  { name: "Pastel Pizza", price: 6 },
  { name: "Camarão", price: 9 },
  { name: "Atum", price: 7 },
  { name: "Pai d'Água", price: 6 },
  { name: "Catupiry", price: 6 },
  { name: "Bacon", price: 6 },
  { name: "Pastel Família", price: 18 },
];

const sucoVariants = (leite: number, natural: number, jarra: number): Variant[] => [
  { label: "Ao leite", price: leite },
  { label: "Natural", price: natural },
  { label: "Jarra", price: jarra },
];

const sucosLista: MenuItem[] = [
  { name: "Suco de Abacate", variants: sucoVariants(4.5, 4.5, 11) },
  { name: "Suco de Abacaxi", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Açaí", variants: sucoVariants(4.5, 4.5, 11) },
  { name: "Suco de Acerola", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Ameixa", variants: sucoVariants(4.5, 4.5, 10) },
  { name: "Suco de Banana", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Cajá", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Caju", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Cupuaçu", variants: sucoVariants(4.5, 4.5, 10) },
  { name: "Suco de Goiaba", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Graviola", variants: sucoVariants(4, 4, 8.5) },
  { name: "Suco de Laranja", variants: sucoVariants(4.5, 4.5, 11) },
  { name: "Suco de Limão", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Mamão", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Manga", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Mangaba", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Maracujá", variants: sucoVariants(4.5, 4.5, 10) },
  { name: "Suco de Morango", variants: sucoVariants(4.5, 4.5, 10) },
  { name: "Suco de Tamarindo", variants: sucoVariants(3.5, 3.5, 8) },
  { name: "Suco de Uva", variants: sucoVariants(4.5, 4.5, 10) },
];

const outrasBebidas: MenuItem[] = [
  { name: "Sobremesa", price: 4 },
  { name: "Açaí na Tigela (400 ml)", price: 9 },
  { name: "Milk Shake (300 ml)", price: 10 },
];

const categories = [
  { id: "pizzas", label: "Pizzas", icon: PizzaIcon },
  { id: "pratos", label: "Pratos", icon: Utensils },
  { id: "sanduiches", label: "Sanduíches", icon: Sandwich },
  { id: "pasteis", label: "Pastéis", icon: Sparkles },
  { id: "bebidas", label: "Bebidas", icon: GlassWater },
] as const;

type CatId = (typeof categories)[number]["id"] | "todos";

const reviews = [
  {
    name: "Pablo Rodolpho Fernandes Pereira",
    rating: 5,
    text: "Pastel de atum e filé parmegiana é uma delícia.",
    role: "Local Guide · 25 avaliações",
  },
  {
    name: "Aristoteles Assis",
    rating: 5,
    text: "Não é o único, mas é o melhor!!!",
    role: "3 avaliações",
  },
  {
    name: "Gabriel Ferreira",
    rating: 5,
    text: "Pizza muito boa!",
    role: "Local Guide · 28 avaliações",
  },
];

const highlights = [
  { icon: Award, title: "A melhor parmegiana", text: "Destaque nas avaliações dos clientes." },
  { icon: Heart, title: "Tradição de anos", text: "Atendendo Alto do Rodrigues com carinho." },
  { icon: Sparkles, title: "Ingredientes selecionados", text: "Qualidade em cada pedido, sempre." },
];

const galleryImages = [
  { src: heroPizza, alt: "Pizza margherita artesanal" },
  { src: pizza2, alt: "Pizza de calabresa" },
  { src: pizza3, alt: "Pizza no forno a lenha" },
  { src: pastel, alt: "Pastéis crocantes" },
  { src: parmegiana, alt: "Filé à parmegiana" },
  { src: picanha, alt: "Picanha na pedra" },
  { src: sucos, alt: "Sucos naturais" },
  { src: interior, alt: "Ambiente da pizzaria" },
];

function formatBRL(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<CatId>("todos");
  const [query, setQuery] = useState("");
  const { add } = useCart();

  const addToCart = (id: string, name: string, price: number) => {
    add({ id, name, price });
    toast.success("Produto adicionado ao carrinho", { description: name });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    const match = (n: string) => n.toLowerCase().includes(q);
    return {
      pizzas: pizzas.filter((p) => !q || match(p.name)),
      pratos: pratos.filter((p) => !q || match(p.name)),
      sanduiches: sanduiches.filter((p) => !q || match(p.name)),
      pasteis: pasteis.filter((p) => !q || match(p.name)),
      bebidas: [...sucosLista, ...outrasBebidas].filter((p) => !q || match(p.name)),
    };
  }, [q]);

  const showCat = (id: (typeof categories)[number]["id"]) =>
    category === "todos" || category === id;

  const navLinks = [
    { href: "#home", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#cardapio", label: "Cardápio" },
    { href: "#avaliacoes", label: "Avaliações" },
    { href: "#galeria", label: "Galeria" },
    { href: "#localizacao", label: "Localização" },
    { href: "#contato", label: "Contato" },
  ];

  return (
    <div id="home" className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-2 group">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-warm">
              <PizzaIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0 leading-tight">
              <p className={`font-display text-base font-bold sm:text-lg ${scrolled ? "text-foreground" : "text-white"} transition-colors`}>
                Cantinho do Céu
              </p>
              <p className={`text-[10px] uppercase tracking-widest ${scrolled ? "text-muted-foreground" : "text-white/80"}`}>
                Pizzaria · Alto do Rodrigues
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-foreground/80 hover:bg-secondary hover:text-primary"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground btn-glow transition-transform hover:scale-105"
            >
              <Phone className="h-4 w-4" /> Pedir agora
            </a>
            <button
              aria-label="Abrir menu"
              onClick={() => setMenuOpen((v) => !v)}
              className={`grid h-10 w-10 place-items-center rounded-full border lg:hidden ${
                scrolled
                  ? "border-border bg-background text-foreground"
                  : "border-white/20 bg-white/10 text-white backdrop-blur"
              }`}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Italian tricolor accent */}
        <div className="h-[3px] w-full ring-italian" />

        {menuOpen && (
          <div className="lg:hidden border-t border-border bg-background animate-fade-in">
            <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-3 text-base font-medium text-foreground/80 hover:bg-secondary hover:text-primary"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
              >
                <Phone className="h-4 w-4" /> Pedir pelo WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <img
          src={heroPizza}
          alt="Pizza artesanal do Cantinho do Céu"
          width={1600}
          height={1200}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-black/30" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-in text-white">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
              <Star className="h-3.5 w-3.5 fill-[oklch(0.85_0.15_80)] text-[oklch(0.85_0.15_80)]" />
              4,8 · 29 avaliações no Google
            </div>
            <h1 className="mt-5 font-display text-5xl font-black leading-[1.05] sm:text-6xl lg:text-7xl">
              Sabor que vem
              <br />
              <span className="text-gradient-gold">direto do céu.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
              Há anos servindo Alto do Rodrigues com pizzas artesanais, pratos,
              sanduíches, pastéis e sucos naturais — sempre com ingredientes
              selecionados e atendimento de família.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground btn-glow transition-transform hover:scale-105"
              >
                <Phone className="h-4 w-4" /> Pedir pelo WhatsApp
              </a>
              <a
                href="#cardapio"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
              >
                Ver cardápio <ChevronRight className="h-4 w-4" />
              </a>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6 text-white/90">
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/60">Nota</dt>
                <dd className="mt-1 font-display text-2xl font-bold">4,8 ★</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/60">Horário</dt>
                <dd className="mt-1 font-display text-2xl font-bold">17—00h</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-widest text-white/60">Preço</dt>
                <dd className="mt-1 font-display text-2xl font-bold">R$ 20–40</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="border-y border-border bg-cream/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
          {highlights.map((h) => (
            <div key={h.title} className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <h.icon className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="font-display text-lg font-bold text-foreground">{h.title}</p>
                <p className="text-sm text-muted-foreground">{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Sobre nós
            </p>
            <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">
              Uma pizzaria de <span className="text-primary">família</span>,
              feita com <span className="text-accent">amor</span>.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Há anos servindo Alto do Rodrigues com pizzas, refeições,
              sanduíches, pastéis, sucos naturais e muito mais, sempre
              prezando pela qualidade dos ingredientes e excelente
              atendimento. Nosso cantinho é o seu ponto de encontro para
              refeições que aquecem o coração.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display text-3xl font-black text-primary">4,8★</p>
                <p className="mt-1 text-sm text-muted-foreground">29 avaliações no Google</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-5">
                <p className="font-display text-3xl font-black text-accent">Todos<br className="sm:hidden" /> os dias</p>
                <p className="mt-1 text-sm text-muted-foreground">17:00 às 00:00</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src={interior}
              alt="Ambiente acolhedor da Pizzaria Cantinho do Céu"
              width={1400}
              height={1000}
              loading="lazy"
              className="aspect-[5/4] w-full rounded-3xl object-cover shadow-warm"
            />
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-warm sm:block animate-float">
              <div className="flex items-center gap-3">
                <Star className="h-8 w-8 fill-gold text-gold" />
                <div>
                  <p className="font-display text-2xl font-black leading-none">4,8/5</p>
                  <p className="text-xs text-muted-foreground">Avaliação Google</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARDÁPIO */}
      <section id="cardapio" className="bg-cream/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Cardápio
            </p>
            <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">
              Do forno direto para <span className="text-primary">a sua mesa</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Explore nossas pizzas, pratos e delícias. Use a busca ou filtre por categoria.
            </p>
          </div>

          {/* Search */}
          <div className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-sm">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar no cardápio..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Limpar" className="text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setCategory("todos")}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                category === "todos"
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40"
              }`}
            >
              Tudo
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  category === c.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/40"
                }`}
              >
                <c.icon className="h-4 w-4" /> {c.label}
              </button>
            ))}
          </div>

          {/* PIZZAS */}
          {showCat("pizzas") && filtered.pizzas.length > 0 && (
            <div className="mt-14">
              <MenuHeader icon={PizzaIcon} title="Pizzas" subtitle="Tamanhos: P · M · G · Família" />
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.pizzas.map((p) => (
                  <article
                    key={p.name}
                    className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-warm"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h4 className="font-display text-xl font-bold">{p.name}</h4>
                      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                        <PizzaIcon className="h-4 w-4" />
                      </div>
                    </div>
                    <dl className="mt-4 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                      {(["pequena", "media", "grande", "familia"] as const).map((s) => {
                        const price = p.sizes[s];
                        const label = s === "media" ? "Média" : s === "familia" ? "Família" : s.charAt(0).toUpperCase() + s.slice(1);
                        return (
                          <div key={s} className="flex flex-col gap-1 rounded-lg bg-secondary p-2">
                            <dt className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                              {label}
                            </dt>
                            <dd className="text-sm font-bold text-primary">
                              {price !== undefined ? formatBRL(price) : "—"}
                            </dd>
                            {price !== undefined && (
                              <button
                                onClick={() => addToCart(`pizza-${p.name}-${s}`, `Pizza ${p.name} ${label}`, price)}
                                className="mt-1 inline-flex items-center justify-center gap-1 rounded-md bg-primary px-2 py-1 text-[11px] font-semibold text-primary-foreground transition-transform hover:scale-105"
                                aria-label={`Adicionar Pizza ${p.name} ${label}`}
                              >
                                <Plus className="h-3 w-3" /> Add
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </dl>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* PRATOS */}
          {showCat("pratos") && filtered.pratos.length > 0 && (
            <SimpleMenu icon={Utensils} title="Pratos" items={filtered.pratos} />
          )}
          {/* SANDUÍCHES */}
          {showCat("sanduiches") && filtered.sanduiches.length > 0 && (
            <SimpleMenu icon={Sandwich} title="Sanduíches" items={filtered.sanduiches} />
          )}
          {/* PASTÉIS */}
          {showCat("pasteis") && filtered.pasteis.length > 0 && (
            <SimpleMenu icon={Sparkles} title="Pastéis" items={filtered.pasteis} />
          )}
          {/* BEBIDAS */}
          {showCat("bebidas") && filtered.bebidas.length > 0 && (
            <SimpleMenu
              icon={GlassWater}
              title="Bebidas & Sobremesas"
              subtitle="Sucos naturais, milk shake, açaí na tigela e sobremesas"
              items={filtered.bebidas}
            />
          )}

          {q &&
            filtered.pizzas.length === 0 &&
            filtered.pratos.length === 0 &&
            filtered.sanduiches.length === 0 &&
            filtered.pasteis.length === 0 &&
            filtered.bebidas.length === 0 && (
              <p className="mt-12 text-center text-muted-foreground">
                Nenhum item encontrado para "{query}".
              </p>
            )}

          <p className="mt-10 text-center text-xs text-muted-foreground">
            *Preços de referência publicados no cardápio. Consulte disponibilidade pelo WhatsApp.
          </p>
        </div>
      </section>

      {/* AVALIAÇÕES */}
      <section id="avaliacoes" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Avaliações
          </p>
          <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">
            O que dizem <span className="text-primary">nossos clientes</span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold text-gold" />
            ))}
            <span className="ml-2 font-semibold">4,8/5</span>
            <span className="text-muted-foreground">· 29 avaliações no Google</span>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="relative rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-warm"
            >
              <div className="flex items-center gap-1">
                {[...Array(r.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 font-display text-lg leading-snug">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 font-semibold text-primary">
                  {r.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{r.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{r.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GALERIA */}
      <section id="galeria" className="bg-cream/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Galeria
            </p>
            <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">
              Um <span className="text-accent">gostinho</span> do que te espera
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {galleryImages.map((g, i) => (
              <figure
                key={g.src}
                className={`group relative overflow-hidden rounded-2xl ${
                  i === 0 || i === 5 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="aspect-square h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <figcaption className="absolute bottom-0 left-0 right-0 translate-y-2 p-3 text-xs font-medium text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  {g.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCALIZAÇÃO / HORÁRIOS */}
      <section id="localizacao" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-stretch">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
              Localização & Horários
            </p>
            <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">
              Venha nos <span className="text-primary">visitar</span>
            </h2>

            <div className="mt-8 space-y-5">
              <InfoRow icon={MapPin} title="Endereço">
                Av. Ângelo Varela, 255<br />
                Centro · Alto do Rodrigues/RN · 59507-000
              </InfoRow>
              <InfoRow icon={Clock} title="Horário de funcionamento">
                Todos os dias · 17:00 às 00:00
              </InfoRow>
              <InfoRow icon={Phone} title="Telefone / WhatsApp">
                {PHONE_DISPLAY}
              </InfoRow>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground btn-glow transition-transform hover:scale-105"
              >
                <MapPin className="h-4 w-4" /> Como chegar
              </a>
              <a
                href={`tel:+55${WHATSAPP}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold hover:border-primary/40"
              >
                <Phone className="h-4 w-4" /> Ligar agora
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border shadow-warm">
            <iframe
              src={MAPS_EMBED}
              title="Localização Pizzaria Cantinho do Céu"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[380px] w-full"
            />
          </div>
        </div>
      </section>

      {/* CONTATO / CTA */}
      <section id="contato" className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px), radial-gradient(circle at 80% 60%, white 1px, transparent 1px)",
          backgroundSize: "40px 40px, 60px 60px",
        }} />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">
              Contato
            </p>
            <h2 className="mt-3 font-display text-4xl font-black sm:text-5xl">
              Bateu a fome? <span className="text-gradient-gold">Peça já.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-primary-foreground/90">
              Refeição no local, retirada na porta ou entrega sem contato.
              Fale com a gente pelo WhatsApp para fazer seu pedido.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary transition-transform hover:scale-105"
              >
                <Phone className="h-4 w-4" /> WhatsApp {PHONE_DISPLAY}
              </a>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
              >
                <MapPin className="h-4 w-4" /> Traçar rota
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[oklch(0.14_0.02_30)] py-12 text-white/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground">
                <PizzaIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">Cantinho do Céu</p>
                <p className="text-[10px] uppercase tracking-widest text-white/60">Pizzaria</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Pizzas artesanais, pratos, sanduíches, pastéis e sucos naturais
              em Alto do Rodrigues/RN.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest text-white">Contato</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> Av. Ângelo Varela, 255 - Centro, Alto do Rodrigues/RN</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0 text-gold" /> {PHONE_DISPLAY}</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 shrink-0 text-gold" /> Todos os dias · 17h–00h</li>
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-widest text-white">Siga & Peça</p>
            <div className="mt-4 flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:border-gold hover:text-gold">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:border-gold hover:text-gold">
                <Instagram className="h-4 w-4" />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:border-gold hover:text-gold">
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Pizzaria Cantinho do Céu. Todos os direitos reservados.
        </div>
      </footer>

      {/* CART BUTTON */}
      <CartButton />

      {/* FLOATING WHATSAPP */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full text-white shadow-2xl transition-transform hover:scale-110"
        style={{ backgroundColor: "#25D366" }}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.3h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.75.98 1-3.66-.22-.37a9.42 9.42 0 1 1 8.11 4.56Zm5.44-7.05c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.79-1.67-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.63.71.23 1.35.2 1.86.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
        </svg>
      </a>
    </div>
  );
}

function MenuHeader({ icon: Icon, title, subtitle }: { icon: React.ComponentType<{ className?: string }>; title: string; subtitle?: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-border pb-3">
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="font-display text-2xl font-black sm:text-3xl">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground sm:text-sm">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

function SimpleMenu({
  icon,
  title,
  subtitle,
  items,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
  items: MenuItem[];
}) {
  const { add } = useCart();
  const handleAdd = (id: string, name: string, price: number) => {
    add({ id, name, price });
    toast.success("Produto adicionado ao carrinho", { description: name });
  };

  return (
    <div className="mt-14">
      <MenuHeader icon={icon} title={title} subtitle={subtitle} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.name}
            className="group flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-display text-base font-bold leading-tight">{item.name}</h4>
              {item.price !== undefined && (
                <span className="shrink-0 rounded-full bg-primary/10 px-2 py-1 text-xs font-bold text-primary">
                  {formatBRL(item.price)}
                </span>
              )}
            </div>

            {item.variants ? (
              <div className="grid gap-2">
                {item.variants.map((v) => (
                  <div
                    key={v.label}
                    className="flex items-center justify-between gap-2 rounded-lg bg-secondary px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {v.label}
                      </p>
                      <p className="text-sm font-bold text-primary">{formatBRL(v.price)}</p>
                    </div>
                    <button
                      onClick={() => handleAdd(`${title}-${item.name}-${v.label}`, `${item.name} (${v.label})`, v.price)}
                      className="inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
                      aria-label={`Adicionar ${item.name} ${v.label}`}
                    >
                      <Plus className="h-3 w-3" /> Add
                    </button>
                  </div>
                ))}
              </div>
            ) : item.price !== undefined ? (
              <button
                onClick={() => handleAdd(`${title}-${item.name}`, item.name, item.price!)}
                className="mt-auto inline-flex items-center justify-center gap-1 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
                aria-label={`Adicionar ${item.name}`}
              >
                <Plus className="h-3.5 w-3.5" /> Adicionar ao Carrinho
              </button>
            ) : null}
          </article>
        ))}
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, title, children }: { icon: React.ComponentType<{ className?: string }>; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {title}
        </p>
        <p className="mt-1 text-sm font-medium leading-relaxed">{children}</p>
      </div>
    </div>
  );
}

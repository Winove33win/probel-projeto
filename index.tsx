import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Search, 
  User, 
  Star, 
  ChevronRight, 
  Wind, 
  ShieldCheck, 
  Moon, 
  ArrowRight, 
  Check,
  Instagram,
  Facebook,
  Mail,
  Minus,
  Plus
} from 'lucide-react';

// --- Dados Mockados (Simulando Backend) ---

const PRODUCTS = [
  {
    id: 1,
    name: "O Nuvem Híbrido",
    tagline: "O equilíbrio perfeito entre suporte e maciez.",
    price: 3499,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1000",
    lifestyleImage: "https://images.unsplash.com/photo-1505693416381-905ca066d546?auto=format&fit=crop&q=80&w=1000",
    category: "Colchões",
    features: ["Molas Ensacadas", "Espuma Gel", "Tecido Respirável"],
    description: "Projetado para alinhar sua coluna e acalmar sua mente. O Nuvem Híbrido combina a resposta individual das molas ensacadas com o conforto refrescante do gel viscoelástico."
  },
  {
    id: 2,
    name: "Essencial Espuma",
    tagline: "Firmeza na medida certa para suas costas.",
    price: 2199,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=1000",
    lifestyleImage: "https://images.unsplash.com/photo-1582582621959-48d27397dc69?auto=format&fit=crop&q=80&w=1000",
    category: "Colchões",
    features: ["Alta Densidade", "Hipoalergênico", "Suporte Ortopédico"],
    description: "Para quem prefere uma superfície mais estável. Nossa espuma de alta densidade garante durabilidade e suporte ergonômico superior."
  },
  {
    id: 3,
    name: "Travesseiro Nuvem",
    tagline: "Como dormir nas alturas.",
    price: 249,
    image: "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?auto=format&fit=crop&q=80&w=1000",
    lifestyleImage: "https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&q=80&w=1000",
    category: "Acessórios",
    features: ["Ajustável", "Lavável", "Toque de Pluma"],
    description: "Altura ajustável para se adaptar perfeitamente ao seu pescoço, seja dormindo de lado ou de barriga para cima."
  },
  {
    id: 4,
    name: "Jogo de Lençol Linho",
    tagline: "Frescor natural para sua pele.",
    price: 890,
    image: "https://images.unsplash.com/photo-1585832770485-e68a5db8e156?auto=format&fit=crop&q=80&w=1000",
    lifestyleImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000",
    category: "Roupa de Cama",
    features: ["100% Linho", "Termorregulador", "Pré-lavado"],
    description: "A textura única do linho que fica mais macia a cada lavagem. Termorregulador natural para noites nem quentes, nem frias."
  }
];

const REVIEWS = [
  {
    id: 1,
    text: "Nunca pensei que um colchão mudaria meu humor matinal. O design é lindo e o conforto é surreal.",
    author: "Clara M.",
    role: "Arquiteta"
  },
  {
    id: 2,
    text: "Investimento em saúde. As dores nas costas sumiram na primeira semana. O unboxing foi super fácil.",
    author: "Roberto e Ana",
    role: "Clientes verificados"
  },
  {
    id: 3,
    text: "O atendimento foi impecável e a entrega super rápida. Dormir bem não tem preço.",
    author: "Fernanda S.",
    role: "Designer"
  }
];

const POSTS = [
  {
    id: 1,
    title: "5 plantas para ter no quarto que purificam o ar",
    image: "https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?auto=format&fit=crop&q=80&w=800",
    excerpt: "Descubra como a natureza pode melhorar a qualidade do seu sono."
  },
  {
    id: 2,
    title: "A ciência do sono profundo",
    image: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&q=80&w=800",
    excerpt: "Entenda o que acontece com seu corpo quando você realmente descansa."
  },
  {
    id: 3,
    title: "Como criar um quarto minimalista",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=800",
    excerpt: "Menos bagunça visual significa menos ruído mental na hora de dormir."
  }
];

// --- Componentes ---

interface ButtonProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outlineWhite';
  onClick?: () => void;
  className?: string;
}

const Button = ({ children, variant = 'primary', onClick, className = '' }: ButtonProps) => {
  const baseStyle = "px-8 py-3 rounded-full font-medium transition-all duration-300 text-sm tracking-wide";
  const variants = {
    primary: "bg-stone-900 text-white hover:bg-stone-700 hover:shadow-lg",
    secondary: "bg-transparent border border-stone-900 text-stone-900 hover:bg-stone-50",
    ghost: "bg-transparent text-stone-600 hover:text-stone-900",
    outlineWhite: "bg-transparent border border-white text-white hover:bg-white/10"
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

interface SectionProps {
  children?: React.ReactNode;
  className?: string;
  id?: string;
}

const Section = ({ children, className = '', id = '' }: SectionProps) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    {children}
  </section>
);

const SocialPost = () => {
  return (
    <div 
      className="relative w-full max-w-[600px] aspect-square mx-auto rounded-[28px] overflow-hidden shadow-2xl font-sans flex flex-col p-[6%] md:p-[50px] transition-transform hover:scale-[1.01] duration-500"
      style={{
        background: 'radial-gradient(1200px 800px at 20% 15%, #ffffff 0%, #F7F4EE 55%, #E9E0D3 100%)',
        color: '#1E2430'
      }}
    >
      {/* Background Effects */}
      <div 
        className="absolute inset-0 pointer-events-none mix-blend-multiply"
        style={{ background: 'radial-gradient(900px 600px at 80% 85%, rgba(18,60,102,.16) 0%, rgba(18,60,102,0) 55%)' }}
      />
      
      {/* Header */}
      <div className="relative z-10 flex justify-between items-start mb-6">
        <div>
          <h2 className="font-serif text-3xl md:text-[42px] leading-[1.05] tracking-tight text-social-text mb-2">
            Sono mais fresco,<br/>noite inteira.
          </h2>
          <p className="text-social-text/75 text-sm md:text-lg leading-snug max-w-sm">
            Conforto térmico com tecnologia Gel + tecido fresco.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 border border-social-gold/55 rounded-full bg-white/55 backdrop-blur-sm text-social-text/90 font-semibold text-sm whitespace-nowrap shadow-sm">
          <span className="w-2 h-2 rounded-full bg-social-gold shadow-[0_0_0_2px_rgba(184,155,94,0.18)]" />
          Há mais de 80 anos
        </div>
      </div>

      {/* Main Content Area (Image) */}
      <div className="flex-1 relative mb-6 rounded-[20px] bg-stone-200 overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.18)] group">
        <img 
          src="https://images.unsplash.com/photo-1631049552057-403cdb8f0658?auto=format&fit=crop&q=80&w=1000" 
          alt="Colchão Probel" 
          className="w-full h-full object-cover transform scale-[1.02] filter contrast-[1.02] saturate-[1.02] transition-transform duration-700 group-hover:scale-105"
        />
        {/* Bokeh Overlay */}
        <div className="absolute inset-0 pointer-events-none mix-blend-screen opacity-55"
             style={{
               background: `
                 radial-gradient(circle at 85% 25%, rgba(255,255,255,.35), transparent 55%),
                 radial-gradient(circle at 15% 70%, rgba(255,255,255,.22), transparent 60%)
               `
             }} 
        />
        
        {/* Zoom Inset */}
        <div className="absolute right-4 bottom-4 md:right-6 md:bottom-6 w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-social-gold/75 shadow-2xl bg-white hidden sm:block">
           <img 
            src="https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&q=80&w=500" 
            alt="Textura tecido"
            className="w-full h-full object-cover scale-150"
           />
           <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,.25), transparent 55%)' }} />
        </div>
      </div>

      {/* Footer Area */}
      <div className="relative z-10 flex flex-col gap-4">
        {/* Benefits Bar */}
        <div className="flex justify-between items-stretch gap-2 md:gap-4 p-3 md:p-4 rounded-[18px] bg-white/60 backdrop-blur-md border border-social-blue/10">
          {[
            { 
              icon: <Wind className="text-social-gold w-5 h-5 md:w-6 md:h-6" />, 
              title: "Conforto Térmico", 
              sub: "(Gel)" 
            },
            { 
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="text-social-gold w-5 h-5 md:w-6 md:h-6">
                  <path d="M7 5c0 2 10 2 10 0M7 19c0-2 10-2 10 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                  <path d="M7 5c0 2 10 2 10 0v14c0-2-10-2-10 0V5Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M7 9c0 2 10 2 10 0M7 13c0 2 10 2 10 0M7 17c0 2 10 2 10 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
              ), 
              title: "Molas Ensacadas", 
              sub: "(estabilidade)" 
            },
            { 
               icon: (
                <svg viewBox="0 0 24 24" fill="none" className="text-social-gold w-5 h-5 md:w-6 md:h-6">
                  <path d="M12 3c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4Z" stroke="currentColor" strokeWidth="1.6"/>
                  <path d="M5 21c1.2-4 4-6 7-6s5.8 2 7 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                  <path d="M4 21h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              ), 
              title: "Suporte ideal", 
              sub: "por pessoa" 
            }
          ].map((item, i) => (
            <div key={i} className="flex flex-1 gap-2 items-start md:items-center min-w-0">
              <div className="mt-1 md:mt-0 shrink-0">{item.icon}</div>
              <div className="text-social-text/90 leading-tight">
                <strong className="block text-xs md:text-sm font-bold text-social-text">{item.title}</strong>
                <span className="text-[10px] md:text-xs opacity-80">{item.sub}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bar */}
        <div className="flex items-center justify-between p-3 md:p-4 rounded-[18px] bg-gradient-to-b from-social-blue/95 to-social-blue/90 text-white shadow-xl border border-social-gold/35">
           <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 32 32" width="24" height="24" fill="none">
                  <path d="M16 3C9.4 3 4 8.2 4 14.7c0 2.3.7 4.4 1.9 6.2L5 29l8.4-2.6c1.8 1 3.9 1.6 6.1 1.6 6.6 0 12-5.2 12-11.7S22.6 3 16 3Z" stroke="white" strokeWidth="1.7" opacity=".95"/>
                  <path d="M12.2 11.5c.3-.7.6-.7 1-.7h.7c.2 0 .5.1.7.5l1 2.3c.2.4.1.6-.1.9l-.5.6c-.2.2-.3.4-.1.7.2.3 1 1.6 2.1 2.6 1.4 1.2 2.6 1.6 3 .1l.5-.7c.2-.3.5-.3.9-.1l2.1 1c.4.2.5.5.5.7 0 .2-.3 1.3-.9 1.8-.6.5-1.4.6-2.4.3-1-.3-3.2-1.2-5.4-3.2-2.2-2-3.5-4.4-3.8-5.4-.3-1 .1-1.7.4-2.4Z" fill="white" opacity=".95"/>
                </svg>
              </div>
              <div className="leading-tight">
                 <div className="text-sm md:text-lg opacity-95">Peça seu diagnóstico</div>
                 <div className="text-xs md:text-sm opacity-70">Atendimento via WhatsApp</div>
              </div>
           </div>
           <div className="hidden sm:block text-lg md:text-xl font-bold tracking-wide">
             19 3014-2659
           </div>
        </div>
      </div>

    </div>
  );
}

const Navbar = ({ cartCount, onViewChange, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Colchões', view: 'products' },
    { label: 'A Marca', view: 'about' },
    { label: 'Blog', view: 'blog' },
    { label: 'Contato', view: 'contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled || currentView !== 'home' ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} className={isScrolled || currentView !== 'home' ? 'text-stone-900' : 'text-stone-900 md:text-white'} />}
        </button>

        {/* Logo */}
        <div 
          className={`text-2xl font-serif font-bold cursor-pointer transition-colors ${isScrolled || currentView !== 'home' ? 'text-stone-900' : 'text-stone-900 md:text-white'}`}
          onClick={() => onViewChange('home')}
        >
          Nuvem & Descanso
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => onViewChange(link.view)}
              className={`text-sm font-medium hover:opacity-70 transition-colors ${isScrolled || currentView !== 'home' ? 'text-stone-600' : 'text-white'}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          <button className={`hover:opacity-70 transition-colors ${isScrolled || currentView !== 'home' ? 'text-stone-900' : 'text-stone-900 md:text-white'}`}>
            <Search size={20} />
          </button>
          <button 
            className={`relative hover:opacity-70 transition-colors ${isScrolled || currentView !== 'home' ? 'text-stone-900' : 'text-stone-900 md:text-white'}`}
            onClick={() => onViewChange('cart')}
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg p-6 md:hidden flex flex-col space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                onViewChange(link.view);
                setIsMobileMenuOpen(false);
              }}
              className="text-left text-stone-800 font-medium"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

// --- Páginas ---

const Home = ({ onViewChange, onProductClick }) => (
  <>
    {/* Hero Section */}
    <div className="relative h-screen w-full overflow-hidden">
      <img 
        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=2000" 
        alt="Quarto minimalista com luz natural" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/10"></div> {/* Máscara sutil */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-6xl font-serif text-white mb-6 drop-shadow-sm">
          O sono que você merece.<br/>A vida que você deseja.
        </h1>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl mb-10 font-light">
          Colchões premium desenhados para transformar suas noites e energizar seus dias.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Button variant="primary" className="bg-white text-stone-900 hover:bg-stone-100" onClick={() => onViewChange('products')}>
            Descubra o Conforto
          </Button>
          <Button variant="outlineWhite">
            Faça o Quiz do Sono
          </Button>
        </div>
      </div>
    </div>

    {/* Benefícios */}
    <Section className="bg-white">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-stone-50 flex items-center justify-center mb-6 text-stone-800">
            <Wind size={28} strokeWidth={1.5} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Tecnologia Respirável</h3>
          <p className="text-stone-500 text-sm leading-relaxed max-w-xs">Materiais que permitem fluxo de ar constante para noites sempre frescas.</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-stone-50 flex items-center justify-center mb-6 text-stone-800">
            <ShieldCheck size={28} strokeWidth={1.5} />
          </div>
          <h3 className="text-lg font-semibold mb-2">100 Noites de Teste</h3>
          <p className="text-stone-500 text-sm leading-relaxed max-w-xs">Experimente no conforto da sua casa. Se não amar, buscamos de volta.</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-stone-50 flex items-center justify-center mb-6 text-stone-800">
            <Moon size={28} strokeWidth={1.5} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Suporte Ortopédico</h3>
          <p className="text-stone-500 text-sm leading-relaxed max-w-xs">Alinhamento perfeito da coluna para acordar sem dores e renovado.</p>
        </div>
      </div>
    </Section>
    
    {/* Destaque Social / Feed 1:1 */}
    <Section className="bg-stone-100/50">
      <div className="flex flex-col items-center text-center mb-12">
        <h2 className="text-3xl font-serif mb-2">Destaque da Semana</h2>
        <p className="text-stone-500">Acompanhe nossas novidades e ofertas exclusivas no Instagram.</p>
      </div>
      <SocialPost />
    </Section>

    {/* Seção Destaque "Lifestyle" */}
    <Section className="bg-stone-50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="w-full md:w-1/2 relative h-[500px]">
          <img 
            src="https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=800" 
            alt="Pessoa dormindo serenamente" 
            className="w-full h-full object-cover rounded-sm shadow-xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-6 shadow-lg max-w-xs hidden md:block">
            <div className="flex text-yellow-500 mb-2">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <p className="text-stone-600 italic text-sm">"Nunca imaginei que um colchão mudaria tanto meu humor matinal. É como dormir nas nuvens."</p>
            <p className="text-stone-900 font-medium text-xs mt-2">— Sofia M.</p>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-serif mb-6 text-stone-900">Redescubra o prazer de acordar.</h2>
          <p className="text-stone-600 mb-8 leading-relaxed">
            Projetados com tecnologia de suporte inteligente e materiais naturais. Nossos colchões não apenas acomodam seu corpo, eles renovam sua energia para o dia que nasce. Esqueça o despertador como inimigo; acorde pronto.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center text-stone-700">
              <Check size={18} className="mr-3 text-green-700" /> Hipoalergênico e anti-ácaro
            </li>
            <li className="flex items-center text-stone-700">
              <Check size={18} className="mr-3 text-green-700" /> Espumas de alta resiliência
            </li>
            <li className="flex items-center text-stone-700">
              <Check size={18} className="mr-3 text-green-700" /> Tecidos sustentáveis
            </li>
          </ul>
          <Button onClick={() => onViewChange('products')}>Conheça a Tecnologia</Button>
        </div>
      </div>
    </Section>

    {/* Preview de Produtos */}
    <Section>
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-3xl font-serif mb-2">Favoritos da Nuvem</h2>
          <p className="text-stone-500">Escolhas curadas para o descanso ideal.</p>
        </div>
        <button onClick={() => onViewChange('products')} className="text-stone-900 font-medium flex items-center hover:underline">
          Ver todos <ArrowRight size={16} className="ml-2" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PRODUCTS.slice(0, 3).map(product => (
          <div 
            key={product.id} 
            className="group cursor-pointer"
            onClick={() => onProductClick(product)}
          >
            <div className="relative aspect-[4/5] mb-4 overflow-hidden bg-stone-100 rounded-sm">
              <img 
                src={product.image} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              <img 
                src={product.lifestyleImage} 
                alt={`${product.name} em uso`} 
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 scale-105"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium uppercase tracking-wider">
                {product.category}
              </div>
            </div>
            <h3 className="text-xl font-medium text-stone-900 mb-1 group-hover:text-stone-600 transition-colors">{product.name}</h3>
            <p className="text-stone-500 text-sm mb-2">{product.tagline}</p>
            <p className="text-stone-900 font-semibold">R$ {product.price.toLocaleString('pt-BR')},00</p>
          </div>
        ))}
      </div>
    </Section>
  </>
);

const Catalog = ({ onProductClick }) => (
  <div className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
    <div className="text-center max-w-2xl mx-auto mb-16">
      <h1 className="text-4xl font-serif mb-4">Nossa Coleção</h1>
      <p className="text-stone-500">
        Cada produto é desenhado com um propósito único: elevar sua experiência de sono.
        Encontre o suporte perfeito para o seu corpo.
      </p>
    </div>

    {/* Filtros Simplificados (Visual) */}
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {['Todos', 'Colchões', 'Travesseiros', 'Roupa de Cama'].map((filter, index) => (
        <button 
          key={filter} 
          className={`px-6 py-2 rounded-full text-sm transition-all ${index === 0 ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}`}
        >
          {filter}
        </button>
      ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
      {PRODUCTS.map(product => (
        <div 
          key={product.id} 
          className="group cursor-pointer"
          onClick={() => onProductClick(product)}
        >
          <div className="relative aspect-square mb-6 overflow-hidden bg-stone-50 rounded-sm">
             <img 
                src={product.image} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
              />
              <img 
                src={product.lifestyleImage} 
                alt={`${product.name} em uso`} 
                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
          </div>
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xl font-medium text-stone-900">{product.name}</h3>
              <p className="text-stone-500 text-sm mt-1 mb-2 max-w-[250px]">{product.tagline}</p>
            </div>
            <p className="text-stone-900 font-medium">R$ {product.price.toLocaleString('pt-BR')}</p>
          </div>
          <button className="mt-4 text-sm font-medium underline underline-offset-4 decoration-stone-300 hover:decoration-stone-900 transition-all">
            Ver detalhes
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ProductDetail = ({ product, addToCart }) => {
  if (!product) return null;
  const [activeTab, setActiveTab] = useState('details');

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
      <div className="flex flex-col lg:flex-row gap-16">
        {/* Galeria */}
        <div className="w-full lg:w-3/5 grid grid-cols-2 gap-4 h-fit">
          <img src={product.lifestyleImage} alt="Lifestyle" className="col-span-2 w-full h-[500px] object-cover rounded-sm" />
          <img src={product.image} alt="Product" className="w-full h-[300px] object-cover rounded-sm bg-stone-50" />
          <div className="w-full h-[300px] bg-stone-100 flex items-center justify-center rounded-sm">
            <span className="text-stone-400 text-sm">Zoom Texture Placeholder</span>
          </div>
        </div>

        {/* Info */}
        <div className="w-full lg:w-2/5 sticky top-32 h-fit">
          <div className="mb-2 text-stone-500 text-sm uppercase tracking-wide">{product.category}</div>
          <h1 className="text-4xl font-serif text-stone-900 mb-4">{product.name}</h1>
          <p className="text-2xl font-medium text-stone-900 mb-6">R$ {product.price.toLocaleString('pt-BR')},00</p>
          
          <p className="text-stone-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="mb-8">
            <h3 className="font-medium mb-3">Características:</h3>
            <ul className="space-y-2">
              {product.features.map(feat => (
                <li key={feat} className="flex items-center text-stone-600 text-sm">
                  <Check size={16} className="mr-2 text-stone-900" /> {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4 mb-8">
            <Button className="w-full" onClick={() => addToCart(product)}>Adicionar ao Carrinho</Button>
          </div>

          <div className="border-t border-stone-200 py-4">
             <div className="flex items-center gap-3 text-stone-600 text-sm">
                <ShieldCheck size={18} /> Garantia de 10 anos
             </div>
             <div className="flex items-center gap-3 text-stone-600 text-sm mt-2">
                <Moon size={18} /> 100 noites de teste
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const About = () => (
  <div className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
    <div className="max-w-3xl mx-auto text-center mb-16">
      <h1 className="text-4xl md:text-5xl font-serif mb-6">Acreditamos no poder do descanso regenerativo.</h1>
      <p className="text-lg text-stone-600 leading-relaxed">
        Não somos apenas uma loja de colchões. Somos curadores do seu bem-estar. 
        Nossa jornada começou com uma pergunta simples: por que a compra de algo tão essencial para a saúde é tão complicada?
      </p>
    </div>
    <div className="w-full h-[500px] mb-16">
      <img 
        src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&q=80&w=2000" 
        alt="Equipe trabalhando" 
        className="w-full h-full object-cover rounded-sm"
      />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-5xl mx-auto">
      <div>
        <h3 className="text-2xl font-serif mb-4">Design Consciente</h3>
        <p className="text-stone-600">
          Eliminamos intermediários e excessos. Focamos em materiais duráveis, processos éticos e estética que acalma a mente antes mesmo de você fechar os olhos.
        </p>
      </div>
      <div>
        <h3 className="text-2xl font-serif mb-4">Nossa Promessa</h3>
        <p className="text-stone-600">
          Se você não dormir melhor, nós falhamos. Por isso oferecemos 100 noites de teste em sua casa, no seu ritmo, com sua rotina.
        </p>
      </div>
    </div>
  </div>
);

const Blog = () => (
  <div className="pt-32 pb-20 px-6 md:px-12 lg:px-24 bg-stone-50">
    <div className="text-center mb-16">
      <h1 className="text-4xl font-serif mb-4">Jornal do Sono</h1>
      <p className="text-stone-500">Dicas, ciência e rituais para uma vida mais leve.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {POSTS.map(post => (
        <article key={post.id} className="bg-white rounded-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
          <div className="aspect-video overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>
          <div className="p-6">
            <span className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-2 block">Bem-estar</span>
            <h2 className="text-xl font-serif mb-3 text-stone-900">{post.title}</h2>
            <p className="text-stone-600 text-sm mb-4">{post.excerpt}</p>
            <span className="text-stone-900 text-sm font-medium underline decoration-stone-200">Ler artigo</span>
          </div>
        </article>
      ))}
    </div>
  </div>
);

const Contact = () => (
  <div className="pt-32 pb-20 px-6 md:px-12 lg:px-24">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 max-w-6xl mx-auto">
      <div>
        <h1 className="text-4xl font-serif mb-6">Estamos aqui para ajudar.</h1>
        <p className="text-stone-600 mb-8">
          Escolher um colchão é uma decisão importante. Nossos especialistas em sono estão prontos para tirar suas dúvidas, sem pressão de venda.
        </p>
        <div className="space-y-6">
          <div className="flex items-center text-stone-700">
            <Mail className="mr-4" /> contato@nuvemedescanso.com.br
          </div>
          <div className="flex items-center text-stone-700">
            <Instagram className="mr-4" /> @nuvemedescanso
          </div>
        </div>
      </div>
      <div className="bg-white p-8 rounded-sm shadow-sm border border-stone-100">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Nome</label>
            <input type="text" className="w-full border border-stone-200 rounded-sm p-3 focus:outline-none focus:border-stone-500 transition-colors" placeholder="Seu nome" />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input type="email" className="w-full border border-stone-200 rounded-sm p-3 focus:outline-none focus:border-stone-500 transition-colors" placeholder="seu@email.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Mensagem</label>
            <textarea rows={4} className="w-full border border-stone-200 rounded-sm p-3 focus:outline-none focus:border-stone-500 transition-colors" placeholder="Como podemos ajudar seu sono?"></textarea>
          </div>
          <Button className="w-full">Enviar Mensagem</Button>
        </form>
      </div>
    </div>
  </div>
);

const Cart = ({ items, removeFromCart }) => {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-20 px-6 flex flex-col items-center justify-center min-h-[60vh]">
        <ShoppingBag size={48} className="text-stone-300 mb-4" />
        <h2 className="text-2xl font-serif mb-2">Seu carrinho está vazio</h2>
        <p className="text-stone-500 mb-8">Parece que você ainda não escolheu seu descanso.</p>
        <Button onClick={() => window.location.reload()}>Voltar às compras</Button> {/* Hack simples para voltar a home via reload ou prop drill */}
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto">
      <h1 className="text-3xl font-serif mb-8">Seu Carrinho</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="flex gap-4 border-b border-stone-100 pb-6">
              <div className="w-24 h-24 bg-stone-100 rounded-sm overflow-hidden shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-medium text-stone-900">{item.name}</h3>
                  <button onClick={() => removeFromCart(idx)} className="text-stone-400 hover:text-stone-600">
                    <X size={18} />
                  </button>
                </div>
                <p className="text-stone-500 text-sm mb-2">{item.category}</p>
                <p className="font-medium">R$ {item.price.toLocaleString('pt-BR')}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-stone-50 p-6 rounded-sm h-fit">
          <h3 className="font-serif text-xl mb-4">Resumo do Pedido</h3>
          <div className="space-y-2 mb-4 text-sm text-stone-600">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>R$ {total.toLocaleString('pt-BR')}</span>
            </div>
            <div className="flex justify-between">
              <span>Frete</span>
              <span className="text-green-700 font-medium">Grátis</span>
            </div>
          </div>
          <div className="border-t border-stone-200 pt-4 mb-6 flex justify-between font-medium text-lg">
            <span>Total</span>
            <span>R$ {total.toLocaleString('pt-BR')}</span>
          </div>
          <Button className="w-full">Finalizar Compra</Button>
          <p className="text-xs text-stone-400 text-center mt-4 flex justify-center items-center gap-2">
            <ShieldCheck size={12} /> Pagamento 100% Seguro
          </p>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-stone-900 text-white py-16 px-6 md:px-12 lg:px-24">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div>
        <h4 className="text-xl font-serif mb-6">Nuvem & Descanso</h4>
        <p className="text-stone-400 text-sm leading-relaxed">
          Transformando a maneira como você dorme, uma noite de cada vez. Design minimalista, conforto máximo.
        </p>
      </div>
      <div>
        <h5 className="font-medium mb-4">Ajuda</h5>
        <ul className="space-y-2 text-stone-400 text-sm">
          <li className="hover:text-white cursor-pointer">Central de Ajuda</li>
          <li className="hover:text-white cursor-pointer">Trocas e Devoluções</li>
          <li className="hover:text-white cursor-pointer">Garantia</li>
          <li className="hover:text-white cursor-pointer">Fale Conosco</li>
        </ul>
      </div>
      <div>
        <h5 className="font-medium mb-4">A Empresa</h5>
        <ul className="space-y-2 text-stone-400 text-sm">
          <li className="hover:text-white cursor-pointer">Sobre Nós</li>
          <li className="hover:text-white cursor-pointer">Blog</li>
          <li className="hover:text-white cursor-pointer">Sustentabilidade</li>
        </ul>
      </div>
      <div>
        <h5 className="font-medium mb-4">Newsletter</h5>
        <p className="text-stone-400 text-sm mb-4">Receba dicas de sono e ofertas exclusivas.</p>
        <div className="flex border-b border-stone-700 pb-2">
          <input type="email" placeholder="Seu email" className="bg-transparent w-full outline-none text-sm placeholder-stone-600" />
          <button className="text-stone-400 hover:text-white">ENVIAR</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-stone-800 text-center text-stone-500 text-xs">
      &copy; 2024 Nuvem & Descanso. Todos os direitos reservados.
    </div>
  </footer>
);

// --- App Main Component ---

const App = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const handleViewChange = (view) => {
    window.scrollTo(0, 0);
    setCurrentView(view);
  };

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    handleViewChange('product-detail');
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Produto adicionado ao carrinho!"); // Feedback simples
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const renderView = () => {
    switch(currentView) {
      case 'home':
        return <Home onViewChange={handleViewChange} onProductClick={handleProductClick} />;
      case 'products':
        return <Catalog onProductClick={handleProductClick} />;
      case 'product-detail':
        return <ProductDetail product={selectedProduct} addToCart={addToCart} />;
      case 'about':
        return <About />;
      case 'blog':
        return <Blog />;
      case 'contact':
        return <Contact />;
      case 'cart':
        return <Cart items={cart} removeFromCart={removeFromCart} />;
      default:
        return <Home onViewChange={handleViewChange} onProductClick={handleProductClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-stone-200">
      <Navbar 
        cartCount={cart.length} 
        onViewChange={handleViewChange} 
        currentView={currentView}
      />
      
      <main>
        {renderView()}
      </main>

      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);

export default App;
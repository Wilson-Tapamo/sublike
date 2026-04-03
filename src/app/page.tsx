import Image from "next/image";
import Link from "next/link";
import { StatCard } from "@/components/ui/StatCard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-inter selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-surface-low/80 backdrop-blur-xl border-b border-outline/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold text-background text-xl">S</div>
            <span className="text-2xl font-bold font-manrope tracking-tight">SubLike</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-on-surface-variant">
            <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
            <Link href="#packs" className="hover:text-primary transition-colors">Packs</Link>
            <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth" className="text-sm font-medium hover:text-primary transition-colors">Se connecter</Link>
            <Link href="/auth?signup=true" className="px-6 py-2.5 bg-primary text-background rounded-full text-sm font-bold hover:bg-primary-dim transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
              Commencer
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow pt-32 pb-20">
        <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              SMM Panel Premium
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-manrope leading-[1.1] tracking-tight">
              Propulsez votre <span className="text-primary italic">Visibilité</span> Sociale.
            </h1>
            
            <p className="text-lg text-on-surface-variant leading-relaxed max-w-lg">
              La plateforme SMM la plus rapide et la plus fiable pour booster vos comptes Instagram, TikTok et YouTube en quelques clics.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/services" className="px-8 py-4 bg-primary text-background rounded-full font-bold hover:bg-primary-dim transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2">
                Voir les Services
              </Link>
              <Link href="/auth?signup=true" className="px-8 py-4 border border-outline/30 rounded-full font-bold hover:bg-surface-high transition-all flex items-center justify-center gap-2">
                Essayer Gratuitement
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-outline/10">
              <div>
                <p className="text-2xl font-bold font-manrope">15K+</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-medium">Clients</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-manrope">2.5M</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-medium">Commandes</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-manrope">24/7</p>
                <p className="text-xs text-on-surface-variant uppercase tracking-widest font-medium">Support</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl rounded-full opacity-50 animate-pulse"></div>
            <div className="relative bg-surface-high rounded-3xl border border-outline/10 p-4 shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10"></div>
              <Image 
                src="/images/screens/landing_packs.png" 
                alt="Tableau de Bord SubLike" 
                width={1280} 
                height={720}
                className="rounded-2xl shadow-2xl transition-transform hover:scale-105 duration-700"
              />
            </div>
          </div>
        </section>

        {/* Strategic Packs */}
        <section id="packs" className="max-w-7xl mx-auto px-6 py-32">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl font-bold font-manrope">Packs Stratégiques</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">
              Des solutions packagées pour une croissance organique et rapide. Tous nos prix sont en FCFA.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PriceCard 
              title="Pack Découverte" 
              price="5.000 FCFA" 
              features={["500 Likes Instagram", "100 Followers Base", "Livraison Rapide"]} 
            />
            <PriceCard 
              title="Pack Influenceur" 
              price="15.000 FCFA" 
              popular 
              features={["5.000 Likes Instagram", "1.000 Followers Qualité", "Support Prioritaire", "Garantie 30 jours"]} 
            />
            <PriceCard 
              title="Pack Agence" 
              price="50.000 FCFA" 
              features={["20.000 Likes Instagram", "5.000 Followers Premium", "Account Manager Dédié", "API Access"]} 
            />
          </div>
        </section>
      </main>

      <footer className="bg-surface-low border-t border-outline/10 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-background">S</div>
            <span className="text-xl font-bold font-manrope">SubLike</span>
          </div>
          <p className="text-sm text-on-surface-variant max-w-xs mx-auto">
            La référence SMM Panel pour l'Afrique Francophone. Paiements sécurisés en FCFA.
          </p>
          <div className="pt-6 text-xs text-on-surface-variant/50">
            © 2024 SubLike. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}

function PriceCard({ title, price, features, popular }: { title: string, price: string, features: string[], popular?: boolean }) {
  return (
    <div className={`p-8 rounded-3xl border ${popular ? 'border-primary bg-primary/5 relative scale-105 z-10' : 'border-outline/10 bg-surface-low'} flex flex-col h-full`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-background text-xs font-bold rounded-full uppercase">
          Plus Populaire
        </div>
      )}
      <h3 className="text-xl font-bold font-manrope mb-2">{title}</h3>
      <div className="text-3xl font-bold text-primary mb-8">{price}</div>
      <ul className="space-y-4 mb-8 flex-grow">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-on-surface-variant">
            <svg className="w-4 h-4 text-secondary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <Link href="/auth?signup=true" className={`w-full py-3 rounded-xl font-bold text-center transition-all ${popular ? 'bg-primary text-background hover:bg-primary-dim' : 'border border-outline/30 hover:bg-surface-high'}`}>
        Choisir ce Pack
      </Link>
    </div>
  );
}

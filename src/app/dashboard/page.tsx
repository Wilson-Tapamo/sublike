'use client';

import React from 'react';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable } from '@/components/ui/DataTable';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/auth');
      router.refresh();
    } catch (error) {
      console.error('Erreur déconnexion:', error);
    }
  };

  const stats = [
    { title: 'Solde actuel', value: '25.500 FCFA', trend: '+12%', icon: '💰' },
    { title: 'Commandes totales', value: '142', trend: '+8', icon: '🛒' },
    { title: 'Total dépensé', value: '158.400 FCFA', trend: '', icon: '📈' },
  ];

  const recentOrders = [
    { id: '12345', service: 'Instagram Followers (Real)', link: 'instagram.com/user1', quantity: 1000, price: '1.500 FCFA', status: 'COMPLETED' },
    { id: '12346', service: 'TikTok Likes (HQ)', link: 'tiktok.com/@user2/video/1', quantity: 5000, price: '2.400 FCFA', status: 'PROCESSING' },
    { id: '12347', service: 'YouTube Views (Organic)', link: 'youtube.com/watch?v=abc', quantity: 2000, price: '4.800 FCFA', status: 'PENDING' },
  ];

  const orderColumns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Service', accessor: 'service' as const },
    { header: 'Lien', accessor: 'link' as const },
    { header: 'Quantité', accessor: 'quantity' as const },
    { header: 'Prix', accessor: 'price' as const },
    { 
      header: 'Statut', 
      accessor: (item: any) => (
        <span className={`px-2 py-1 rounded text-xs font-bold ${
          item.status === 'COMPLETED' ? 'bg-secondary/20 text-secondary' : 
          item.status === 'PROCESSING' ? 'bg-primary/20 text-primary' : 
          'bg-yellow-500/20 text-yellow-500'
        }`}>
          {item.status}
        </span>
      )
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Placeholder */}
      <aside className="w-64 border-r border-outline/10 bg-surface-low p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-background">S</div>
          <span className="text-xl font-bold font-manrope">SubLike</span>
        </div>
        
        <nav className="flex-grow flex flex-col gap-2">
          <SidebarItem href="/dashboard" label="Tableau de bord" active icon="📊" />
          <SidebarItem href="/orders/new" label="Commander" icon="🛒" />
          <SidebarItem href="/services" label="Services" icon="📋" />
          <SidebarItem href="/wallet" label="Portefeuille" icon="💳" />
          <SidebarItem href="#" label="Support" icon="🎧" />
        </nav>

        <div className="pt-6 border-t border-outline/10">
          <SidebarItem href="/account" label="Compte" icon="👤" />
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group text-on-surface-variant hover:bg-red-500/10 hover:text-red-500"
          >
            <span className="text-xl group-hover:scale-110 transition-transform">🚪</span>
            <span className="text-sm">Déconnexion</span>
          </button>
        </div>
      </aside>

      <main className="flex-grow p-10 space-y-12 overflow-y-auto">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-manrope">Dashboard</h1>
            <p className="text-on-surface-variant text-sm">Bienvenue chez SubLike. Votre croissance sociale est notre priorité.</p>
          </div>
          <Link href="/orders/new" className="px-6 py-3 bg-primary text-background font-bold rounded-xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">
            Nouvelle Commande
          </Link>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} icon={<span className="text-xl">{stat.icon}</span>} />
          ))}
        </section>

        {/* Strategic Packs Summary */}
        <section className="bg-[linear-gradient(135deg,_var(--tw-gradient-stops))] from-primary/20 via-surface-high to-secondary/10 p-8 rounded-3xl border border-primary/20">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
            <div className="space-y-4 max-w-xl">
              <h2 className="text-2xl font-bold font-manrope">Packs Stratégiques Actifs</h2>
              <p className="text-on-surface-variant text-sm">Vous avez le <b>Pack Influenceur</b> actif (Garantie 30j). Vos campagnes tournent à plein régime.</p>
              <div className="flex gap-4">
                <div className="h-1 bg-primary/20 flex-grow rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[75%]"></div>
                </div>
                <span className="text-xs font-bold text-primary italic leading-none whitespace-nowrap uppercase tracking-widest leading-[1.3] self-center">75% d'Objectif Atteint</span>
              </div>
            </div>
            <button className="px-8 py-4 bg-background text-foreground border border-outline/20 font-bold rounded-2xl hover:bg-surface-high transition-all">
              Gérer mes Packs
            </button>
          </div>
        </section>

        {/* Recent Orders */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-manrope">Commandes Récentes</h2>
            <Link href="/orders" className="text-primary text-sm font-bold hover:underline underline-offset-4">Voir Tout</Link>
          </div>
          <DataTable data={recentOrders} columns={orderColumns} />
        </section>
      </main>
    </div>
  );
}

function SidebarItem({ label, active, icon, href }: { label: string, active?: boolean, icon: string, href: string }) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
        active 
          ? 'bg-primary text-background font-bold shadow-lg shadow-primary/20' 
          : 'text-on-surface-variant hover:bg-surface-high hover:text-foreground'
      }`}
    >
      <span className="text-xl group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-sm">{label}</span>
    </Link>
  );
}

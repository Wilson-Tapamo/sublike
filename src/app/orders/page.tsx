import React from 'react';
import { DataTable } from '@/components/ui/DataTable';
import Link from 'next/link';

export default function OrdersPage() {
  const orders = [
    { id: '12345', service: 'Instagram Followers (Real)', link: 'instagram.com/user1', quantity: 1000, price: '1.500 FCFA', date: '03 Avr 2024', status: 'COMPLETED' },
    { id: '12346', service: 'TikTok Likes (HQ)', link: 'tiktok.com/@user2/video/1', quantity: 5000, price: '2.400 FCFA', date: '03 Avr 2024', status: 'PROCESSING' },
    { id: '12347', service: 'YouTube Views (Organic)', link: 'youtube.com/watch?v=abc', quantity: 2000, price: '4.800 FCFA', date: '02 Avr 2024', status: 'PENDING' },
    { id: '12348', service: 'Facebook Post Shares', link: 'facebook.com/post/1', quantity: 100, price: '800 FCFA', date: '01 Avr 2024', status: 'CANCELLED' },
  ];

  const columns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Service', accessor: 'service' as const },
    { header: 'Lien', accessor: 'link' as const },
    { header: 'Quantité', accessor: 'quantity' as const },
    { header: 'Prix', accessor: 'price' as const },
    { header: 'Date', accessor: 'date' as const },
    { 
      header: 'Statut', 
      accessor: (item: any) => (
        <span className={`px-2 py-1 rounded text-xs font-bold ${
          item.status === 'COMPLETED' ? 'bg-secondary/20 text-secondary' : 
          item.status === 'PROCESSING' ? 'bg-primary/20 text-primary' : 
          item.status === 'CANCELLED' ? 'bg-red-500/10 text-red-500' :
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
          <SidebarItem label="Tableau de bord" icon="📊" />
          <SidebarItem label="Mes Commandes" active icon="🛒" />
          <SidebarItem label="Services" icon="📋" />
          <SidebarItem label="Portefeuille" icon="💳" />
        </nav>
      </aside>

      <main className="flex-grow p-10 space-y-8">
        <header className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-manrope">Historique des Commandes</h1>
            <p className="text-on-surface-variant text-sm">Suivez l'état de toutes vos campagnes en temps réel.</p>
          </div>
          <Link href="/orders/new" className="px-6 py-3 bg-primary text-background font-bold rounded-xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">
            Nouvelle Commande
          </Link>
        </header>

        {/* Filters bar */}
        <div className="flex gap-4 items-center">
          <select className="bg-surface-low border border-outline/20 rounded-xl px-4 py-2.5 text-sm focus:border-primary focus:outline-none transition-all">
            <option>Tous les statuts</option>
            <option>En attente</option>
            <option>En cours</option>
            <option>Terminé</option>
            <option>Annulé</option>
          </select>
          <div className="relative group">
            <input type="text" placeholder="ID ou Lien..." className="bg-surface-low border border-outline/20 rounded-xl px-10 py-2.5 text-sm w-64 focus:border-primary focus:outline-none transition-all" />
            <span className="absolute left-3.5 top-2.5 opacity-50">🔍</span>
          </div>
        </div>

        <DataTable data={orders} columns={columns} />
      </main>
    </div>
  );
}

function SidebarItem({ label, active, icon }: { label: string, active?: boolean, icon: string }) {
  return (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${active ? 'bg-primary text-background font-bold' : 'text-on-surface-variant hover:bg-surface-high'}`}>
      <span className="text-xl">{icon}</span>
      <span className="text-sm">{label}</span>
    </button>
  );
}

import React from 'react';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable } from '@/components/ui/DataTable';

export default function AdminPage() {
  const users = [
    { id: '1', name: 'Jean Dupont', email: 'jean@dupont.com', balance: '25.500 FCFA', orders: 142, role: 'USER' },
    { id: '2', name: 'Marie Curie', email: 'marie@science.fr', balance: '1.200.000 FCFA', orders: 850, role: 'ADMIN' },
    { id: '3', name: 'Alain Delon', email: 'alain@cinema.com', balance: '0 FCFA', orders: 5, role: 'USER' },
  ];

  const userColumns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Utilisateur', accessor: 'name' as const },
    { header: 'Email', accessor: 'email' as const },
    { header: 'Solde', accessor: 'balance' as const },
    { header: 'Commandes', accessor: 'orders' as const },
    { 
      header: 'Rôle', 
      accessor: (item: any) => (
        <span className={`px-2 py-1 rounded text-[10px] font-bold ${item.role === 'ADMIN' ? 'bg-primary/20 text-primary border border-primary/20' : 'bg-outline/10 text-on-surface-variant'}`}>
          {item.role}
        </span>
      ) 
    },
    { 
      header: 'Actions', 
      accessor: (item: any) => (
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-surface-high border border-outline/10 rounded text-xs hover:text-primary transition-colors">Modifier</button>
          <button className="px-3 py-1 bg-red-500/10 text-red-500 border border-red-500/20 rounded text-xs hover:bg-red-500/20 transition-colors">Bannir</button>
        </div>
      ) 
    },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      {/* Admin Sidebar */}
      <aside className="w-64 border-r border-outline/10 bg-surface-low p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center font-bold text-background">A</div>
          <span className="text-xl font-bold font-manrope">SubAdmin</span>
        </div>
        <nav className="flex-grow flex flex-col gap-2">
          <AdminSidebarItem label="Vue d'ensemble" active icon="📊" />
          <AdminSidebarItem label="Utilisateurs" icon="👥" />
          <AdminSidebarItem label="Toutes les commandes" icon="📦" />
          <AdminSidebarItem label="Services & Tarifs" icon="📋" />
          <AdminSidebarItem label="Paramètres système" icon="⚙️" />
        </nav>
      </aside>

      <main className="flex-grow p-10 space-y-12">
        <header className="flex justify-between items-end">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-manrope">Vue d'Ensemble Admin</h1>
            <p className="text-on-surface-variant text-sm text-secondary font-medium tracking-tight">Outil de gestion centralisé de la plateforme.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-surface-high border border-outline/10 rounded-xl font-bold hover:bg-outline/5 transition-all">Logs Système</button>
            <button className="px-6 py-3 bg-primary text-background font-bold rounded-xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">Exporter Données</button>
          </div>
        </header>

        {/* Global Stats */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard title="Revenus (24h)" value="1.250.000 FCFA" trend="+15%" icon={<span>📈</span>} />
          <StatCard title="Utilisateurs Actifs" value="1.542" trend="+54" icon={<span>👥</span>} />
          <StatCard title="Commandes en Attente" value="87" trend="-12%" icon={<span>⏳</span>} />
          <StatCard title="Erreurs API" value="2" trend="stable" icon={<span>⚠️</span>} />
        </section>

        {/* User Management */}
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-manrope uppercase tracking-widest text-[14px] text-on-surface-variant">Gestion de la Communauté</h2>
            <div className="relative group">
              <input type="text" placeholder="Chercher un client..." className="bg-surface-low border border-outline/20 rounded-xl px-10 py-2.5 text-sm w-64 focus:border-primary focus:outline-none transition-all" />
              <span className="absolute left-3.5 top-2.5 opacity-50">🔍</span>
            </div>
          </div>
          <DataTable data={users} columns={userColumns} />
        </section>
      </main>
    </div>
  );
}

function AdminSidebarItem({ label, active, icon }: { label: string, active?: boolean, icon: string }) {
  return (
    <button className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${active ? 'bg-secondary text-background font-bold shadow-lg shadow-secondary/20' : 'text-on-surface-variant hover:bg-surface-high hover:text-foreground'}`}>
      <span className="text-xl group-hover:scale-110 transition-transform">{icon}</span>
      <span className="text-sm">{label}</span>
    </button>
  );
}

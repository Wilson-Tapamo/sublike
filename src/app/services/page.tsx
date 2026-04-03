import React from 'react';
import { DataTable } from '@/components/ui/DataTable';
import Link from 'next/link';

export default function ServicesPage() {
  const categories = ["Tous", "Instagram", "TikTok", "YouTube", "Facebook", "Twitter"];
  
  const services = [
    { id: 101, name: 'Instagram Followers [Real & Active]', rate: '1.200 FCFA', min: '100', max: '50.000', category: 'Instagram' },
    { id: 102, name: 'Instagram Likes [High Quality]', rate: '450 FCFA', min: '50', max: '100.000', category: 'Instagram' },
    { id: 201, name: 'TikTok Video Views [Super Fast]', rate: '150 FCFA', min: '1.000', max: '1.000.000', category: 'TikTok' },
    { id: 202, name: 'TikTok Likes [Real Users]', rate: '850 FCFA', min: '100', max: '50.000', category: 'TikTok' },
    { id: 301, name: 'YouTube Views [Organic - No Drop]', rate: '3.500 FCFA', min: '500', max: '200.000', category: 'YouTube' },
    { id: 302, name: 'YouTube Subscribers [Premium]', rate: '12.000 FCFA', min: '100', max: '10.000', category: 'YouTube' },
  ];

  const columns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Service', accessor: 'name' as const },
    { header: 'Prix / 1000', accessor: 'rate' as const },
    { header: 'Min', accessor: 'min' as const },
    { header: 'Max', accessor: 'max' as const },
    { 
      header: 'Actions', 
      accessor: (item: any) => (
        <div className="flex gap-2">
          <button className="px-3 py-1 bg-surface-high border border-outline/10 rounded text-xs hover:bg-outline/5 transition-colors">Détails</button>
          <Link href="/orders/new" className="px-3 py-1 bg-primary/20 text-primary border border-primary/20 rounded text-xs font-bold hover:bg-primary/30 transition-colors">Commander</Link>
        </div>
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
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-high hover:text-foreground transition-all">
            <span className="text-xl">📊</span><span className="text-sm">Tableau de bord</span>
          </Link>
          <Link href="/services" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-background font-bold shadow-lg shadow-primary/20 transition-all">
            <span className="text-xl">📋</span><span className="text-sm">Services</span>
          </Link>
          {/* ... other items */}
        </nav>
      </aside>

      <main className="flex-grow p-10 space-y-8">
        <header className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-manrope">Liste des Services</h1>
            <p className="text-on-surface-variant text-sm">Découvrez nos services SMM haute performance au meilleur prix.</p>
          </div>
          <div className="relative group w-72">
            <input 
              type="text" 
              placeholder="Rechercher un service..." 
              className="w-full bg-surface-low border border-outline/20 rounded-xl px-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
            <span className="absolute left-4 top-3.5 text-on-surface-variant group-focus-within:text-primary transition-colors">
              🔍
            </span>
          </div>
        </header>

        {/* Categories bar */}
        <div className="flex gap-2 p-1 bg-surface-low border border-outline/10 rounded-2xl w-fit">
          {categories.map((cat, i) => (
            <button 
              key={i} 
              className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${
                i === 0 ? 'bg-surface-high text-primary border border-outline/10 shadow-sm' : 'text-on-surface-variant hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Table */}
        <DataTable data={services} columns={columns} />

        <div className="bg-surface-low p-6 rounded-2xl border border-outline/10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-secondary/10 text-secondary rounded-xl">⚡</div>
            <div>
              <h4 className="font-bold text-foreground">Besoin d'une commande personnalisée ?</h4>
              <p className="text-sm text-on-surface-variant">Contactez notre support pour des tarifs de gros ou des services exclusifs.</p>
            </div>
          </div>
          <button className="px-6 py-3 border border-outline/20 rounded-xl font-bold hover:bg-surface-high transition-all">Support 24/7</button>
        </div>
      </main>
    </div>
  );
}

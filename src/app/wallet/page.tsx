import React from 'react';
import { StatCard } from '@/components/ui/StatCard';
import { DataTable } from '@/components/ui/DataTable';

export default function WalletPage() {
  const transactions = [
    { id: 'TXN001', amount: '50.000 FCFA', type: 'DEPOSIT', method: 'Orange Money', date: '03 Avr 2024', status: 'SUCCESS' },
    { id: 'TXN002', amount: '15.000 FCFA', type: 'SPEND', method: 'Pack Influenceur', date: '02 Avr 2024', status: 'SUCCESS' },
    { id: 'TXN003', amount: '2.500 FCFA', type: 'REFUND', method: 'Instagram Followers', date: '01 Avr 2024', status: 'SUCCESS' },
  ];

  const columns = [
    { header: 'ID', accessor: 'id' as const },
    { header: 'Montant', accessor: 'amount' as const },
    { 
      header: 'Type', 
      accessor: (item: any) => (
        <span className={`font-bold ${item.type === 'DEPOSIT' ? 'text-secondary' : item.type === 'SPEND' ? 'text-primary' : 'text-yellow-500'}`}>
          {item.type}
        </span>
      ) 
    },
    { header: 'Méthode / Description', accessor: 'method' as const },
    { header: 'Date', accessor: 'date' as const },
    { 
      header: 'Statut', 
      accessor: (item: any) => (
        <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded">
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
          {/* ... other items */}
          <SidebarItem label="Tableau de bord" icon="📊" />
          <SidebarItem label="Portefeuille" active icon="💳" />
        </nav>
      </aside>

      <main className="flex-grow p-10 space-y-12">
        <header className="space-y-1">
          <h1 className="text-3xl font-bold font-manrope">Portefeuille & Paiements</h1>
          <p className="text-on-surface-variant text-sm">Gérez vos fonds et l'historique de vos rechargements.</p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <StatCard title="Solde Disponible" value="25.500 FCFA" icon={<span>💰</span>} />
            <div className="bg-surface-low border border-outline/10 p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold font-manrope">Ajouter des fonds</h3>
              <div className="grid grid-cols-2 gap-4">
                <PaymentMethod label="Orange Money" icon="📱" />
                <PaymentMethod label="MTN MoMo" icon="📱" />
                <PaymentMethod label="Wave" icon="🌊" />
                <PaymentMethod label="PayPal / Visa" icon="💳" />
              </div>
              <div className="space-y-4 pt-4 border-t border-outline/10">
                <input 
                  type="number" 
                  placeholder="Montant en FCFA" 
                  className="w-full bg-surface-high border border-outline/20 rounded-xl px-4 py-4 text-lg font-bold font-manrope focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none" 
                />
                <button className="w-full py-4 bg-primary text-background font-bold rounded-xl hover:bg-primary-dim transition-all shadow-lg shadow-primary/20">
                  Procéder au paiement
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-manrope">Historique Récent</h2>
            <DataTable data={transactions} columns={columns} />
          </div>
        </section>
      </main>
    </div>
  );
}

function PaymentMethod({ label, icon }: { label: string, icon: string }) {
  return (
    <button className="flex flex-col items-center gap-2 p-4 bg-surface-high border border-outline/10 rounded-2xl hover:border-primary/50 transition-all group">
      <span className="text-2xl group-hover:scale-125 transition-transform">{icon}</span>
      <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant group-hover:text-foreground">{label}</span>
    </button>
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

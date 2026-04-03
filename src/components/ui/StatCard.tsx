import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, trend, icon }) => {
  return (
    <div className="bg-surface-high p-6 rounded-xl border border-outline/10 shadow-sm transition-all hover:bg-surface-high/80 group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
          {icon}
        </div>
        {trend && (
          <span className="text-secondary text-sm font-medium">
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-on-surface-variant text-sm font-medium uppercase tracking-wider mb-1">
        {title}
      </h3>
      <p className="text-2xl font-bold text-foreground font-manrope">
        {value}
      </p>
    </div>
  );
};

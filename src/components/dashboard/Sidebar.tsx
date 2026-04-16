
"use client";

import React from 'react';
import { Wallet, User, Ghost, ShoppingBag, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}

const SidebarItem = ({ icon: Icon, label, active }: SidebarItemProps) => (
  <div className={cn(
    "flex flex-col items-center gap-1 cursor-pointer transition-colors w-full py-2 group",
    active ? "text-primary" : "text-gray-400 hover:text-white"
  )}>
    <div className={cn(
      "p-2 rounded-full border transition-all",
      active ? "bg-primary border-primary text-white" : "bg-neutral-800 border-neutral-700 group-hover:bg-neutral-700"
    )}>
      <Icon size={16} />
    </div>
    <span className="text-[8px] uppercase font-bold text-center leading-tight">
      {label}
    </span>
  </div>
);

export const Sidebar = () => {
  return (
    <aside className="w-[60px] bg-neutral-950 border-r border-white/5 flex flex-col items-center py-6 gap-6 z-50">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-900 to-black border border-white/10 flex items-center justify-center mb-4">
        <span className="text-blue-400 font-bold text-lg">S</span>
      </div>
      
      <div className="flex flex-col w-full items-center gap-4">
        <SidebarItem icon={Wallet} label="Wallet" active />
        <SidebarItem icon={User} label="Identity" />
        <SidebarItem icon={Ghost} label="Persona" />
        <SidebarItem icon={ShoppingBag} label="Market" />
        <SidebarItem icon={MoreHorizontal} label="More" />
      </div>
    </aside>
  );
};

"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { DigitalIncubator } from './DigitalIncubator';
import { cn } from '@/lib/utils';

const nftItems = [
  { title: "Legendary", gradient: "from-[#242736] via-[#7e5ccf] to-[#212836]" },
  { title: "Epic", gradient: "from-[#2f7aac] via-[#87d1ec] to-[#f0d08d]" },
  { title: "Rare", gradient: "from-[#0d1321] via-[#5165f5] to-[#080d18]" },
  { title: "Uncommon", gradient: "from-[#2d1f1a] via-[#5b4038] to-[#111827]" }
];

const walletStats = [
  { label: "Mint", value: "12 Items", sub: "This month" },
  { label: "Buy", value: "8 Items", sub: "Last 30 days" },
  { label: "Sell", value: "3 Items", sub: "Last 30 days" },
  { label: "Pending", value: "2 Listings", sub: "Awaiting buyer" }
];

export const NFTWallet = () => {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-3 p-6 bg-white/80 backdrop-blur-md border-neutral-200 flex flex-col items-center justify-center gap-4 text-center">
          <div>
            <h3 className="text-sm font-semibold text-neutral-600 mb-1 uppercase tracking-tight">Total Balance</h3>
            <div className="text-4xl font-black text-neutral-900">$2,613.24</div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="text-[11px] font-bold h-9 px-6 bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-700">Send</Button>
            <Button variant="outline" className="text-[11px] font-bold h-9 px-6 bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-700">Receive</Button>
            <Button className="text-[11px] font-bold h-9 px-6 bg-secondary hover:bg-secondary/90 text-white border-none">Sell Item</Button>
          </div>
        </Card>
        
        <div className="lg:col-span-1">
          <DigitalIncubator className="h-full" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black text-neutral-900 uppercase tracking-widest ml-1">NFT Collection</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {nftItems.map((item, i) => (
            <div key={i} className="relative h-52 rounded-2xl overflow-hidden shadow-xl border border-white/20 group cursor-pointer">
              <div className={cn("absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-110", item.gradient)} />
              <div className="absolute top-4 -right-10 rotate-45 bg-neutral-900/90 text-white text-[9px] font-bold uppercase tracking-widest py-1.5 px-12 backdrop-blur-sm">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black text-neutral-900 uppercase tracking-widest ml-1">Wallet Info</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {walletStats.map((stat, i) => (
            <Card key={i} className="p-4 bg-white/80 backdrop-blur-md border-neutral-200 flex flex-col justify-center transition-all hover:border-primary/20 cursor-default">
              <div className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest mb-1">{stat.label}</div>
              <div className="text-lg font-black text-neutral-900 leading-tight">{stat.value}</div>
              <div className="text-[10px] text-neutral-500">{stat.sub}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
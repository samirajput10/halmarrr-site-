
"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const assets = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$67,648.41', change: '+0.49%', holdings: '0', value: '$0.00', icon: '₿', iconColor: 'bg-[#f1a13a]' },
  { name: 'Bitcoin SV', symbol: 'BSV', price: '$13.74', change: '-0.82%', holdings: '0.00001025', value: '$0.000141', icon: '₿', iconColor: 'bg-[#eccb42] text-[#775d00]' },
  { name: 'MyDAO', symbol: 'MYDAO', price: '—', change: '—', holdings: '—', value: '—', icon: '◉', iconColor: 'bg-[#a16d2f]' },
  { name: 'Bitcoin Cash', symbol: 'BCH', price: '$473.73', change: '+1.48%', holdings: '—', value: '—', icon: 'Ƀ', iconColor: 'bg-[#49b37b]' },
];

export const AssetTable = () => {
  return (
    <Card className="overflow-hidden bg-white/80 backdrop-blur-md border-neutral-200">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-white/50">
            <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider w-[35%]">Coin</th>
            <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Price</th>
            <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Change</th>
            <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Holdings</th>
            <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">Value</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset, idx) => (
            <tr key={idx} className="border-t border-neutral-100/50 hover:bg-neutral-50/50 transition-colors">
              <td className="p-3">
                <div className="flex items-center gap-3">
                  <div className={cn("w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold text-white", asset.iconColor)}>
                    {asset.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-neutral-900">{asset.name}</div>
                    <div className="text-[9px] text-neutral-500 font-bold uppercase">{asset.symbol}</div>
                  </div>
                </div>
              </td>
              <td className="p-3 text-xs text-neutral-700">{asset.price}</td>
              <td className={cn(
                "p-3 text-xs font-semibold",
                asset.change.startsWith('+') ? "text-emerald-600" : asset.change === '—' ? "text-neutral-400" : "text-rose-600"
              )}>
                {asset.change}
              </td>
              <td className="p-3 text-xs text-neutral-700">{asset.holdings}</td>
              <td className="p-3 text-xs text-neutral-900 font-bold">{asset.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

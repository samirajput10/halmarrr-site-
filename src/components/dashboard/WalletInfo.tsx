
"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Copy, ShieldCheck, CreditCard } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const InfoItem = ({ label, value, subValue, icon: Icon, onAction }: any) => (
  <Card className="p-4 bg-white/80 backdrop-blur-md border-neutral-200 group transition-all hover:border-primary/30">
    <div className="flex justify-between items-start mb-2">
      <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">{label}</span>
      {Icon && <Icon size={14} className="text-neutral-300 group-hover:text-primary transition-colors cursor-pointer" onClick={onAction} />}
    </div>
    <div className="text-sm font-bold text-neutral-900 mb-1">{value}</div>
    <div className="text-[10px] text-neutral-500">{subValue}</div>
  </Card>
);

export const WalletInfo = () => {
  const copyAddress = () => {
    navigator.clipboard.writeText("1Mr77rGvE4XfVjZ6bXwE67S67T9BFK");
    toast({
      title: "Address Copied",
      description: "Wallet address copied to clipboard.",
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <InfoItem 
        label="Wallet Name" 
        value="Primary Vault" 
        subValue="Established 2024 • Main use" 
        icon={CreditCard}
      />
      <InfoItem 
        label="Wallet Address" 
        value="1Mr77...BFK" 
        subValue="Tap icon to copy" 
        icon={Copy}
        onAction={copyAddress}
      />
      <InfoItem 
        label="Security" 
        value="2FA Enabled" 
        subValue="Biometrics active" 
        icon={ShieldCheck}
      />
    </div>
  );
};

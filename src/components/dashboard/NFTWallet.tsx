
"use client";

import React from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DigitalIncubator } from "./DigitalIncubator";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

const nftItems = [
  { 
    title: "Legendary", 
    placeholderId: "nft-legendary",
    gradient: "from-[#242736] via-[#7e5ccf] to-[#212836]"
  },
  { 
    title: "Epic", 
    placeholderId: "nft-epic",
    gradient: "from-[#2f7aac] via-[#87d1ec] to-[#f0d08d]"
  },
  { 
    title: "Rare", 
    placeholderId: "nft-rare",
    gradient: "from-[#0d1321] via-[#5165f5] to-[#080d18]"
  },
  { 
    title: "Uncommon", 
    placeholderId: "nft-uncommon",
    gradient: "from-[#2d1f1a] via-[#5b4038] to-[#111827]"
  }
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
        <Card className="lg:col-span-3 p-6 bg-white/5 backdrop-blur-xl border-white/10 flex flex-col items-center justify-center gap-4 text-center">
          <div>
            <h3 className="text-sm font-semibold text-neutral-400 mb-1 uppercase tracking-tight">
              Total Balance
            </h3>
            <div className="text-4xl font-black text-white">$2,613.24</div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="text-[11px] font-bold h-9 px-6 bg-transparent hover:bg-white/10 border-white/10 text-white"
            >
              Send
            </Button>
            <Button
              variant="outline"
              className="text-[11px] font-bold h-9 px-6 bg-transparent hover:bg-white/10 border-white/10 text-white"
            >
              Receive
            </Button>
            <Button className="text-[11px] font-bold h-9 px-6 bg-secondary hover:bg-secondary/90 text-white border-none">
              Sell Item
            </Button>
          </div>
        </Card>

        <div className="lg:col-span-1">
          <DigitalIncubator className="h-full" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">
          NFT Collection
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {nftItems.map((item, i) => {
            const placeholder = PlaceHolderImages.find(img => img.id === item.placeholderId);
            return (
              <div
                key={i}
                className={cn(
                  "relative h-52 rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer bg-gradient-to-br",
                  item.gradient
                )}
              >
                {placeholder && (
                  <Image
                    src={placeholder.imageUrl}
                    alt={item.title}
                    fill
                    className="object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-100"
                    data-ai-hint={placeholder.imageHint}
                  />
                )}

                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />

                <div className="absolute top-4 -right-10 rotate-45 bg-black/80 text-white text-[9px] font-bold uppercase tracking-widest py-1.5 px-12 backdrop-blur-sm">
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">
          Wallet Info
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {walletStats.map((stat, i) => (
            <Card
              key={i}
              className="p-4 bg-white/5 backdrop-blur-xl border-white/10 flex flex-col justify-center transition-all hover:border-primary/20 cursor-default"
            >
              <div className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest mb-1">
                {stat.label}
              </div>
              <div className="text-lg font-black text-white leading-tight">
                {stat.value}
              </div>
              <div className="text-[10px] text-neutral-400">{stat.sub}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

"use client";

import React, { useState } from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { DigitalIncubator } from '@/components/dashboard/DigitalIncubator';
import { AssetTable } from '@/components/dashboard/AssetTable';
import { WalletInfo } from '@/components/dashboard/WalletInfo';
import { NFTWallet } from '@/components/dashboard/NFTWallet';
import { StorageSection } from '@/components/dashboard/StorageSection';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/toaster';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('wallet');
  const robotImage = PlaceHolderImages.find(img => img.id === 'robot-assistant');
  const backgroundImage = PlaceHolderImages.find(img => img.id === 'ethereal-mountains');

  return (
    <div className="flex h-screen w-full relative overflow-hidden font-body bg-background">
      {/* Global Background Image */}
      {backgroundImage && (
        <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
          <Image 
            src={backgroundImage.imageUrl} 
            alt={backgroundImage.description}
            fill
            className="object-cover"
            priority
            unoptimized
            data-ai-hint={backgroundImage.imageHint}
          />
        </div>
      )}
      
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto relative z-10 px-8 py-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          
          <div className="flex items-center gap-2 mb-2">
            <Tabs defaultValue="wallet" value={activeTab} onValueChange={setActiveTab} className="w-auto">
              <TabsList className="bg-white/5 border border-white/10 p-1">
                <TabsTrigger value="wallet" className="text-[10px] font-bold uppercase data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">Wallet</TabsTrigger>
                <TabsTrigger value="nft" className="text-[10px] font-bold uppercase data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">NFT Wallet</TabsTrigger>
                <TabsTrigger value="storage" className="text-[10px] font-bold uppercase data-[state=active]:bg-white/10 data-[state=active]:text-white text-neutral-400">Storage</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {activeTab === 'wallet' && (
            <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-top-2 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <Card className="lg:col-span-3 p-6 bg-white/5 backdrop-blur-xl border-white/10 flex flex-col items-center justify-center gap-4 text-center">
                  <div>
                    <h3 className="text-sm font-semibold text-neutral-400 mb-1 uppercase tracking-tight">Total Balance</h3>
                    <div className="text-4xl font-black text-white">$0.000141</div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="text-[11px] font-bold h-9 px-6 bg-transparent hover:bg-white/10 border-white/10 text-white">Send</Button>
                    <Button variant="outline" className="text-[11px] font-bold h-9 px-6 bg-transparent hover:bg-white/10 border-white/10 text-white">Receive</Button>
                    <Button className="text-[11px] font-bold h-9 px-6 bg-secondary hover:bg-secondary/90 text-white border-none">Swap USDT</Button>
                  </div>
                </Card>
                
                <div className="lg:col-span-1">
                  <DigitalIncubator className="h-full" />
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">Digital Assets</h2>
                <AssetTable />
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">Wallet Info</h2>
                <WalletInfo />
              </div>
            </div>
          )}

          {activeTab === 'nft' && <NFTWallet />}
          
          {activeTab === 'storage' && <StorageSection />}
        </div>

        {/* Decorative Robot */}
        {robotImage && (
          <div className="fixed right-0 bottom-0 pointer-events-none z-10 opacity-5 hidden xl:block">
            <Image 
              src={robotImage.imageUrl} 
              alt={robotImage.description}
              width={350}
              height={700}
              className="object-contain object-right-bottom"
              data-ai-hint={robotImage.imageHint}
            />
          </div>
        )}
      </main>

      <Toaster />
    </div>
  );
}

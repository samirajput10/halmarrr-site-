
import React from 'react';
import { Sidebar } from '@/components/dashboard/Sidebar';
import { DigitalIncubator } from '@/components/dashboard/DigitalIncubator';
import { AssetTable } from '@/components/dashboard/AssetTable';
import { WalletInfo } from '@/components/dashboard/WalletInfo';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/toaster';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function DashboardPage() {
  const robotImage = PlaceHolderImages.find(img => img.id === 'robot-assistant');

  return (
    <div className="flex h-screen w-full relative overflow-hidden font-body">
      <div className="mountains" />
      
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto relative z-10 px-8 py-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          
          <div className="flex items-center gap-2 mb-2">
            <Tabs defaultValue="wallet" className="w-auto">
              <TabsList className="bg-white/40 border border-white/20 p-1">
                <TabsTrigger value="wallet" className="text-[10px] font-bold uppercase data-[state=active]:bg-white data-[state=active]:text-primary">Wallet</TabsTrigger>
                <TabsTrigger value="nft" className="text-[10px] font-bold uppercase data-[state=active]:bg-white data-[state=active]:text-primary">NFT Wallet</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <Card className="lg:col-span-3 p-6 bg-white/80 backdrop-blur-md border-neutral-200 flex flex-col items-center justify-center gap-4 text-center">
              <div>
                <h3 className="text-sm font-semibold text-neutral-600 mb-1 uppercase tracking-tight">Total Balance</h3>
                <div className="text-4xl font-black text-neutral-900">$0.000141</div>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="text-[11px] font-bold h-9 px-6 bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-700">Send</Button>
                <Button variant="outline" className="text-[11px] font-bold h-9 px-6 bg-white hover:bg-neutral-50 border-neutral-200 text-neutral-700">Receive</Button>
                <Button className="text-[11px] font-bold h-9 px-6 bg-secondary hover:bg-secondary/90 text-white border-none">Swap USDT</Button>
              </div>
            </Card>
            
            <div className="lg:col-span-1">
              <DigitalIncubator />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-black text-neutral-900 uppercase tracking-widest ml-1">Digital Assets</h2>
            <AssetTable />
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-black text-neutral-900 uppercase tracking-widest ml-1">Wallet Info</h2>
            <WalletInfo />
          </div>
        </div>

        {/* Robot Assistant Visual - Decorative */}
        {robotImage && (
          <div className="fixed right-0 bottom-0 pointer-events-none z-0 opacity-40 mix-blend-multiply transition-opacity hover:opacity-10 hidden xl:block">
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

      {/* Decorative Top Shards */}
      <div className="fixed top-10 right-10 w-24 h-24 pointer-events-none opacity-20">
        <div className="absolute top-0 right-10 w-8 h-12 bg-white rotate-45" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
        <div className="absolute top-6 right-0 w-10 h-10 bg-white -rotate-12" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }} />
      </div>

      <Toaster />
    </div>
  );
}

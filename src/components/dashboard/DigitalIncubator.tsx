
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { incubatorLoreGeneration, IncubatorLoreGenerationOutput } from '@/ai/flows/incubator-lore-generation';
import { incubatorTraitSuggestion } from '@/ai/flows/incubator-trait-suggestion';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const DigitalIncubator = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IncubatorLoreGenerationOutput | null>(null);

  const startIncubation = async () => {
    setLoading(true);
    try {
      // Generate lore first
      const lore = await incubatorLoreGeneration({ themeOrKeywords: "Mythical, Cybernetic, Void" });
      setResult(lore);
    } catch (error) {
      console.error("Incubation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-4 bg-gradient-to-b from-[#f7f1de] to-[#f1db88] relative overflow-hidden group border-amber-200/50 min-h-[140px] flex flex-col items-center justify-center cursor-pointer transition-all hover:shadow-lg">
      <div className="relative flex flex-col items-center justify-center w-full h-full">
        {!result ? (
          <>
            <div className="w-10 h-14 relative mb-2 animate-pulse">
               <div className="absolute inset-0 rounded-[50%_50%_45%_45%/58%_58%_42%_42%] egg-gradient shadow-[inset_0_0_0_2px_rgba(255,245,204,0.45)]" />
            </div>
            <Button 
              variant="ghost" 
              className="font-bold text-neutral-800 hover:bg-black/5" 
              onClick={startIncubation}
              disabled={loading}
            >
              {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Sparkles className="mr-2 h-4 w-4 text-amber-600" />}
              {loading ? "INCUBATING..." : "START INCUBATOR"}
            </Button>
          </>
        ) : (
          <div className="text-center p-2">
            <h3 className="text-xs font-bold text-neutral-900 mb-1">{result.name}</h3>
            <p className="text-[10px] text-neutral-700 line-clamp-2 leading-tight mb-2">
              {result.backstory}
            </p>
            <div className="flex flex-wrap gap-1 justify-center">
              {result.traits.slice(0, 2).map((trait, i) => (
                <Badge key={i} variant="secondary" className="text-[8px] py-0 bg-white/40 text-neutral-800 border-none">
                  {trait}
                </Badge>
              ))}
            </div>
            <Button 
              variant="link" 
              className="h-auto p-0 text-[10px] mt-2 font-bold text-amber-800"
              onClick={() => setResult(null)}
            >
              Reset
            </Button>
          </div>
        )}
      </div>
      
      {/* Background shards effect */}
      <div className="absolute -right-4 top-0 w-16 h-full opacity-20 pointer-events-none">
        <div className="absolute top-2 right-4 w-8 h-12 bg-white rotate-12 clip-path-poly" />
        <div className="absolute bottom-4 right-2 w-6 h-10 bg-white -rotate-12 clip-path-poly" />
      </div>
    </Card>
  );
};

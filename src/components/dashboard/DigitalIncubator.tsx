"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { incubatorLoreGeneration, IncubatorLoreGenerationOutput } from '@/ai/flows/incubator-lore-generation';
import { Loader2, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface DigitalIncubatorProps {
  className?: string;
}

export const DigitalIncubator = ({ className }: DigitalIncubatorProps) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IncubatorLoreGenerationOutput | null>(null);

  const startIncubation = async () => {
    setLoading(true);
    try {
      const lore = await incubatorLoreGeneration({ themeOrKeywords: "Mythical, Cybernetic, Void" });
      setResult(lore);
    } catch (error) {
      console.error("Incubation failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className={cn(
      "p-4 bg-gradient-to-b from-[#f7f1de] to-[#f1db88] relative overflow-hidden group border-amber-200/50 min-h-[140px] flex flex-col items-center justify-center cursor-pointer transition-all hover:shadow-lg",
      className
    )}>
      <div className="relative flex flex-col items-center justify-center w-full h-full">
        {!result ? (
          <>
            <div className="w-12 h-16 relative mb-2 animate-pulse">
               <div className="absolute inset-0 egg-element" />
            </div>
            <Button 
              variant="ghost" 
              className="font-bold text-neutral-800 hover:bg-black/5 text-[11px]" 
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
    </Card>
  );
};
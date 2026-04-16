"use client";

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DigitalIncubator } from './DigitalIncubator';
import { FileText, Image as ImageIcon, Video, MoreVertical, HardDrive, Upload } from 'lucide-react';
import { cn } from '@/lib/utils';

const storageCategories = [
  { label: "Documents", count: "142 Files", size: "1.2 GB", icon: FileText, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Images", count: "853 Items", size: "4.8 GB", icon: ImageIcon, color: "text-purple-500", bg: "bg-purple-50" },
  { label: "Videos", count: "12 Items", size: "12.4 GB", icon: Video, color: "text-amber-500", bg: "bg-amber-50" },
  { label: "Other", count: "45 Files", size: "0.6 GB", icon: HardDrive, color: "text-neutral-500", bg: "bg-neutral-50" }
];

const recentFiles = [
  { name: "Portfolio_Backup_v2.zip", type: "ZIP", size: "245 MB", date: "2 hours ago" },
  { name: "Identity_Verification.pdf", type: "PDF", size: "1.4 MB", date: "Yesterday" },
  { name: "Dashboard_Sketch.png", type: "PNG", size: "8.2 MB", date: "Feb 24, 2024" },
  { name: "Project_Proposal.docx", type: "DOCX", size: "0.5 MB", date: "Feb 22, 2024" }
];

export const StorageSection = () => {
  return (
    <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <Card className="lg:col-span-3 p-6 bg-white/80 backdrop-blur-md border-neutral-200 flex flex-col justify-center gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-neutral-600 mb-1 uppercase tracking-tight">Cloud Storage</h3>
              <div className="text-2xl font-black text-neutral-900">19.0 GB <span className="text-sm font-medium text-neutral-400">of 50 GB used</span></div>
            </div>
            <Button size="sm" className="bg-primary text-white hover:bg-primary/90 text-[11px] font-bold h-9 px-4">
              <Upload className="mr-2 h-3.5 w-3.5" /> UPLOAD FILE
            </Button>
          </div>
          
          <div className="space-y-2">
            <Progress value={38} className="h-2 bg-neutral-100" />
            <div className="flex justify-between text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
              <span>Used: 19.0 GB (38%)</span>
              <span>Free: 31.0 GB</span>
            </div>
          </div>
        </Card>
        
        <div className="lg:col-span-1">
          <DigitalIncubator className="h-full" />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black text-neutral-900 uppercase tracking-widest ml-1">Categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {storageCategories.map((cat, i) => (
            <Card key={i} className="p-4 bg-white/80 backdrop-blur-md border-neutral-200 flex flex-col items-center text-center transition-all hover:border-primary/20 hover:shadow-sm cursor-pointer group">
              <div className={cn("p-3 rounded-xl mb-3 transition-colors", cat.bg, cat.color)}>
                <cat.icon size={20} />
              </div>
              <div className="text-[11px] font-bold text-neutral-900 mb-0.5">{cat.label}</div>
              <div className="text-[9px] font-bold text-neutral-400 uppercase mb-1">{cat.count}</div>
              <div className="text-[10px] font-bold text-neutral-600">{cat.size}</div>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-black text-neutral-900 uppercase tracking-widest ml-1">Recent Files</h2>
        <Card className="overflow-hidden bg-white/80 backdrop-blur-md border-neutral-200">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/50">
                <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider">File Name</th>
                <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-center">Type</th>
                <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-center">Size</th>
                <th className="p-3 text-[10px] font-bold text-neutral-500 uppercase tracking-wider text-right">Modified</th>
                <th className="p-3 w-10"></th>
              </tr>
            </thead>
            <tbody>
              {recentFiles.map((file, idx) => (
                <tr key={idx} className="border-t border-neutral-100/50 hover:bg-neutral-50/50 transition-colors">
                  <td className="p-3">
                    <div className="text-xs font-semibold text-neutral-900 truncate max-w-[200px]">{file.name}</div>
                  </td>
                  <td className="p-3 text-center">
                    <span className="text-[9px] font-bold text-neutral-500 bg-neutral-100 px-1.5 py-0.5 rounded">{file.type}</span>
                  </td>
                  <td className="p-3 text-center text-xs text-neutral-600">{file.size}</td>
                  <td className="p-3 text-right text-[10px] text-neutral-500 font-medium">{file.date}</td>
                  <td className="p-3 text-right">
                    <button className="text-neutral-300 hover:text-neutral-600 transition-colors">
                      <MoreVertical size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
};
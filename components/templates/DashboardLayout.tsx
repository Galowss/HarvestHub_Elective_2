"use client";

import React from "react";
import type { DashboardLayoutProps } from "@/interfaces/components";

export function DashboardLayout({ children, sidebar, header }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {header}
      
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 bg-white border-r min-h-screen">
          <div className="p-6">
            {sidebar}
          </div>
        </aside>
        
        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

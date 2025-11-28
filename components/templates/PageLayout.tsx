"use client";

import React from "react";
import { Navbar } from "../organisms/Navbar";
import type { PageLayoutProps } from "@/interfaces/components";

export function PageLayout({ children, title, showNavbar = true, showFooter = false }: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {showNavbar && (
        <Navbar
          user={undefined}
          onLogout={() => console.log("Logout")}
        />
      )}
      
      <main className="flex-1">
        {title && (
          <div className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
            </div>
          </div>
        )}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
      
      {showFooter && (
        <footer className="bg-gray-800 text-white py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm">
              © 2025 HarvestHub. All rights reserved.
            </p>
          </div>
        </footer>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Avatar } from "../atoms/Avatar";
import { Button } from "../atoms/Button";
import type { NavbarProps } from "@/interfaces/components";

export function Navbar({ user, onLogout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 text-xl sm:text-2xl font-bold hover:opacity-80">
            <span>🌱</span>
            <span>HarvestHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/products" className="hover:underline">
              Products
            </Link>
            
            {user?.role === "user" && (
              <>
                <Link href="/dashboard/user/cart" className="hover:underline">
                  Cart
                </Link>
                <Link href="/dashboard/user/orders" className="hover:underline">
                  Orders
                </Link>
              </>
            )}
            
            {user?.role === "farmer" && (
              <>
                <Link href="/dashboard/farmer/orders" className="hover:underline">
                  Orders
                </Link>
                <Link href="/dashboard/farmer/profile" className="hover:underline">
                  My Products
                </Link>
              </>
            )}

            {user && (
              <div className="flex items-center gap-3">
                <Link href={`/dashboard/${user.role}/profile`}>
                  <Avatar
                    src={user.avatar}
                    alt={user.name}
                    size="sm"
                    fallback={user.name.charAt(0)}
                  />
                </Link>
                <Button
                  onClick={onLogout}
                  variant="danger"
                  size="sm"
                >
                  Logout
                </Button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-green-600"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-3">
            <Link href="/products" className="block hover:underline">
              Products
            </Link>
            
            {user?.role === "user" && (
              <>
                <Link href="/dashboard/user/cart" className="block hover:underline">
                  Cart
                </Link>
                <Link href="/dashboard/user/orders" className="block hover:underline">
                  Orders
                </Link>
              </>
            )}
            
            {user?.role === "farmer" && (
              <>
                <Link href="/dashboard/farmer/orders" className="block hover:underline">
                  Orders
                </Link>
                <Link href="/dashboard/farmer/profile" className="block hover:underline">
                  My Products
                </Link>
              </>
            )}
            
            {user && (
              <>
                <Link
                  href={`/dashboard/${user.role}/profile`}
                  className="block hover:underline"
                >
                  Profile
                </Link>
                <Button
                  onClick={onLogout}
                  variant="danger"
                  size="sm"
                  className="w-full"
                >
                  Logout
                </Button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

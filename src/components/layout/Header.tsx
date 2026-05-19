"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, Wind, Flame, ChevronDown } from "lucide-react";
import { BUSINESS_INFO, SERVICES } from "@/lib/constants";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Financing", href: "/financing" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-primary-navy/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
          : "bg-primary-navy py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-primary-electric text-white overflow-hidden shadow-md">
              <Wind className="absolute w-6 h-6 animate-pulse text-sky-200" />
              <Flame className="absolute w-4 h-4 text-orange-400 bottom-1 right-1" />
            </div>
            <div>
              <span className="text-white font-heading font-bold text-xl tracking-tight leading-none block">
                TWIN AIR
              </span>
              <span className="text-primary-sky font-sans text-xs font-semibold tracking-widest uppercase block">
                Heating & Cooling
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.name === "Services" && pathname.startsWith("/services"));
              
              if (link.name === "Services") {
                return (
                  <div key={link.name} className="relative group py-2">
                    <button
                      className={`flex items-center space-x-1 text-sm font-medium transition-colors hover:text-primary-sky cursor-pointer ${
                        isActive ? "text-primary-sky font-semibold" : "text-slate-300"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute left-0 mt-2 w-64 rounded-2xl bg-primary-navy border border-white/10 shadow-2xl p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50">
                      <Link
                        href="/services"
                        className="block px-4 py-2.5 rounded-xl text-[10px] font-bold text-primary-sky hover:bg-white/5 transition-colors uppercase tracking-wider border-b border-white/5 mb-1 text-left"
                      >
                        All Services Directory
                      </Link>
                      <div className="max-h-80 overflow-y-auto custom-scrollbar-thin">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.id}
                            href={`/services/${service.id}`}
                            className="block px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 hover:bg-white/5 hover:text-primary-sky transition-colors text-left"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary-sky ${
                    isActive ? "text-primary-sky font-semibold" : "text-slate-300"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Call / Contact Info (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center space-x-2 text-white hover:text-primary-sky transition-colors group"
            >
              <div className="bg-white/10 p-2 rounded-full group-hover:bg-primary-electric transition-colors">
                <Phone className="w-4 h-4 text-primary-sky group-hover:text-white" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">
                  Call 24/7 Support
                </span>
                <span className="text-sm font-bold block">{BUSINESS_INFO.phone}</span>
              </div>
            </a>
            <Link
              href="/contact"
              className="bg-accent-orange hover:bg-accent-orange/95 text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Schedule Service
            </Link>
          </div>

          {/* Mobile hamburger button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-white focus:outline-none p-1"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[500px] border-b border-white/10" : "max-h-0"
        } bg-primary-navy`}
      >
        <div className="px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.name === "Services" && pathname.startsWith("/services"));
            
            if (link.name === "Services") {
              return (
                <div key={link.name} className="space-y-1 text-left">
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-base font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-white/10 text-primary-sky"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`pl-4 overflow-hidden transition-all duration-300 ${
                      mobileServicesOpen ? "max-h-[350px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <Link
                      href="/services"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-1.5 rounded-md text-xs font-bold text-primary-sky uppercase tracking-wider"
                    >
                      All Services Directory
                    </Link>
                    {SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        onClick={() => setIsOpen(false)}
                        className="block px-3 py-1.5 rounded-md text-sm font-medium text-slate-300 hover:text-white"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors text-left ${
                  isActive
                    ? "bg-white/10 text-primary-sky"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-3">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="flex items-center space-x-3 text-white py-2 text-left"
            >
              <Phone className="w-5 h-5 text-primary-sky" />
              <div>
                <span className="text-xs text-slate-400 block">Emergency Line</span>
                <span className="text-base font-bold">{BUSINESS_INFO.phone}</span>
              </div>
            </a>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="bg-accent-orange text-center hover:bg-accent-orange/95 text-white font-semibold py-3 rounded-lg shadow-md block transition-all"
            >
              Schedule Service
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

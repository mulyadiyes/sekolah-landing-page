import { Button } from "@/components/ui/button";
import type { NavLink } from "@/types";
import { GraduationCap, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks: NavLink[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Program Kami", href: "#program" },
  { label: "Pimpinan", href: "#pimpinan" },
  { label: "Kontak", href: "#kontak" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        scrolled
          ? "bg-card border-b border-border shadow-warm"
          : "bg-card/90 backdrop-blur-sm border-b border-border/60"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-2.5 group"
            onClick={() => handleNav("#beranda")}
            aria-label="Kembali ke beranda"
            data-ocid="nav.logo"
          >
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-warm group-hover:shadow-elevated transition-smooth">
              <GraduationCap className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="text-left">
              <p className="font-display text-base font-bold text-foreground leading-tight">
                Sekolah
              </p>
              <p className="font-display text-base font-bold text-primary leading-tight">
                Cita Bangsa
              </p>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-smooth"
                data-ocid={`nav.link.${link.href.replace("#", "")}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              onClick={() => handleNav("#kontak")}
              variant="outline"
              size="sm"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              data-ocid="nav.hubungi_button"
            >
              Hubungi Kami
            </Button>
            <Button
              onClick={() => handleNav("#program")}
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
              data-ocid="nav.daftar_button"
            >
              Daftar Sekarang
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Tutup menu" : "Buka menu"}
            data-ocid="nav.mobile_toggle"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border fade-in">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg text-left transition-smooth"
                  data-ocid={`nav.mobile.link.${link.href.replace("#", "")}`}
                >
                  {link.label}
                </button>
              ))}
              <div className="flex gap-2 pt-3 px-4">
                <Button
                  onClick={() => handleNav("#kontak")}
                  variant="outline"
                  size="sm"
                  className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  data-ocid="nav.mobile.hubungi_button"
                >
                  Hubungi Kami
                </Button>
                <Button
                  onClick={() => handleNav("#program")}
                  size="sm"
                  className="flex-1 bg-primary text-primary-foreground"
                  data-ocid="nav.mobile.daftar_button"
                >
                  Daftar Sekarang
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

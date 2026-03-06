"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#antes-depois", label: "Antes e Depois" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#agendamento", label: "Agende sua avaliação" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.nav
        className="mx-auto mt-4 w-[min(1120px,100%-32px)] rounded-full px-4 py-3 flex items-center justify-between border border-white/40 bg-white/60 backdrop-blur-xl shadow-soft"
        animate={{
          backgroundColor: scrolled
            ? "rgba(255,255,255,0.92)"
            : "rgba(255,255,255,0.6)",
          backdropFilter: scrolled ? "blur(18px)" : "blur(14px)",
        }}
        transition={{ duration: 0.3 }}
        aria-label="Navegação principal"
      >
        <Link
          href="#hero"
          className="flex items-center gap-2"
          aria-label="Ir para o topo da página"
        >
          <span className="h-9 w-9 rounded-full border border-accent/40 bg-primary/10 flex items-center justify-center text-sm font-semibold text-accent">
            PM
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-serif text-base tracking-tight text-neutral-900">
              Dra. Priscila Martins
            </span>
            <span className="text-xs text-neutral-500">
              Estética & bem-estar
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-neutral-700 hover:text-neutral-900 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a href="#agendamento" className="btn btn-accent text-sm shadow-soft">
            Agendar agora
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center rounded-full border border-neutral-200 bg-white/80 p-2 text-neutral-800"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden mx-auto mt-3 w-[min(1120px,100%-32px)] rounded-3xl border border-white/60 bg-white/95 backdrop-blur-xl shadow-soft px-6 py-5 space-y-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <nav className="flex flex-col gap-3" aria-label="Navegação mobile">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-1 text-sm text-neutral-800"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#agendamento"
                className="btn btn-accent w-full justify-center mt-2"
                onClick={() => setOpen(false)}
              >
                Agendar avaliação
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

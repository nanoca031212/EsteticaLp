"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Image from "next/image";
import { useState } from "react";

const items = [
  { title: "Limpeza de Pele", img: "/images/services/limpeza-pele.jpg" },
  {
    title: "Botox & Preenchimento",
    img: "/images/services/botox-preenchimento.jpg",
  },
  {
    title: "Drenagem Linfática",
    img: "/images/services/drenagem-linfatica.jpg",
  },
  { title: "Radiofrequência", img: "/images/services/radiofrequencia.jpg" },
  { title: "Peeling Químico", img: "/images/services/peeling-quimico.jpg" },
  {
    title: "Design de Sobrancelhas",
    img: "/images/services/design-sobrancelhas.jpg",
  },
];

export default function Servicos() {
  return (
    <section id="servicos" className="py-20 md:py-28">
      <div className="section">
        <motion.h2
          className="heading text-4xl text-neutral-900"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Serviços
        </motion.h2>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <ServiceCard key={s.title} title={s.title} img={s.img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  title,
  img,
  index,
}: {
  title: string;
  img: string;
  index: number;
}) {
  const [src, setSrc] = useState(img);
  return (
    <motion.div
      className="group"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={index * 0.5}
    >
      <div className="relative h-64 overflow-hidden rounded-2xl shadow-soft transition-transform duration-300 group-hover:scale-105">
        <Image
          src={src}
          alt={title}
          fill
          className="object-cover"
          unoptimized
          sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
          onError={() => setSrc("/images/fallback-service.svg")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-black/0" />
        <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
          <h3 className="text-white text-lg font-semibold">{title}</h3>
          <a
            href="#agendamento"
            className="opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all rounded-full bg-accent px-4 py-2 text-white text-sm"
          >
            Agendar
          </a>
        </div>
      </div>
    </motion.div>
  );
}

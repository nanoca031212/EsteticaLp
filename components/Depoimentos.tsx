"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import { useState } from "react";

const items = [
  { name: "Carla", text: "Atendimento impecável e resultados naturais.", img: "https://source.unsplash.com/80x80/?woman,studio,headshot&sig=101" },
  { name: "Fernanda", text: "A clínica é linda e a Dra. Priscila é super atenciosa.", img: "https://source.unsplash.com/80x80/?woman,portrait,smile&sig=102" },
  { name: "Juliana", text: "Me senti acolhida do início ao fim.", img: "https://source.unsplash.com/80x80/?woman,portrait,soft%20light&sig=103" },
  { name: "Patrícia", text: "Ambiente exclusivo, amei a experiência.", img: "https://source.unsplash.com/80x80/?woman,female,face&sig=104" },
  { name: "Letícia", text: "Resultados visíveis já nas primeiras sessões.", img: "https://source.unsplash.com/80x80/?woman,beauty,closeup&sig=105" },
  { name: "Natália", text: "Profissionalismo e carinho em cada detalhe.", img: "https://source.unsplash.com/80x80/?woman,portrait,clean%20background&sig=106" },
  { name: "Mariana", text: "Gostei muito dos protocolos personalizados.", img: "https://source.unsplash.com/80x80/?woman,editorial,portrait&sig=107" },
  { name: "Aline", text: "Ambiente sofisticado e acolhedor.", img: "https://source.unsplash.com/80x80/?woman,profile,portrait&sig=108" },
  { name: "Bianca", text: "Experiência maravilhosa, recomendo!", img: "https://source.unsplash.com/80x80/?woman,portrait,professional&sig=109" },
  { name: "Renata", text: "Voltarei com certeza.", img: "https://source.unsplash.com/80x80/?woman,portrait,studio%20lighting&sig=110" },
];

function Avatar({ src, alt }: { src: string; alt: string }) {
  const [s, setS] = useState(src);
  return (
    <Image
      src={s}
      alt={alt}
      width={40}
      height={40}
      className="h-10 w-10 object-cover rounded-full"
      unoptimized
      onError={() => setS("/images/fallback-avatar.svg")}
    />
  );
}

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="py-20 md:py-28">
      <div className="section">
        <h2 className="heading text-4xl text-neutral-900">Depoimentos</h2>
        <div className="mt-8">
          <Swiper
            modules={[Autoplay, A11y, Pagination]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {items.map((d, i) => (
              <SwiperSlide key={i}>
                <div className="rounded-2xl border border-neutral-100 bg-white p-6 shadow-soft">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 overflow-hidden rounded-full">
                      <Avatar src={d.img} alt={`Foto de ${d.name}`} />
                    </div>
                    <div>
                      <p className="font-semibold text-neutral-900">{d.name}</p>
                      <div className="text-accent">★★★★★</div>
                    </div>
                  </div>
                  <p className="mt-3 text-neutral-700">{d.text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

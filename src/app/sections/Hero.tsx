"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

function Hero() {
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);

  const handleImageHover = (index: number) => {
    setHoveredImage(hoveredImage === index ? null : index);
  };

  return (
    <section className="overflow-x-clip flex flex-col">
      <div className="w-full max-w-[1600px] mx-auto flex justify-center relative">
        <div className="container w-full pt-20 sm:pt-16 sm:min-h-[calc(100svh-88px)] flex items-end overflow-x-clip">
          <div className="w-full h-full flex items-end">
            <div className="flex items-end justify-between gap-5 flex-wrap w-full">
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="text-7xl md:text-[120px] lg:text-[140px] max-w-[738px] font-semibold uppercase font-pangram-sans leading-none bg-[url('/img/hero/dakar-hero-bg.webp')] text-white/10 bg-clip-text bg-no-repeat bg-cover bg-center"
              >
                Dakar World Arts & Culture Festival ‘25
              </motion.h1>
              <div className="flex pb-[1.3em] max-w-[416px] flex-col gap-3 text-lg leading-[150%]">
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.15,
                  }}
                  className="text-[#B8A998]"
                >
                  8th - 11th Sept 2025 | Grand Théâtre National
                </motion.span>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2,
                  }}
                  className=""
                >
                  The Dakar World Arts & Culture Festival 2025 invites the world
                  to Senegal’s capital for a celebration of creativity.
                  Experience film, music, fashion, cuisine and innovation as
                  Dakar shines as Africa’s cultural capital.
                </motion.p>
              </div>
            </div>
          </div>

          <div className="flex translate-x-[90%] flex-col gap-4.5 absolute right-0 bottom-30">
            {Array.from({ length: 3 }).map((_, index) => (
              <Image
                key={index}
                src={`/img/hero/hover${index + 1}.webp`}
                alt="Dakar shot"
                width={168}
                height={134}
                priority
                className={`w-[168px] cursor-pointer transition-transform duration-400 ease-in-out hover:-translate-x-[15%] hover:-translate-y-[15%] hover:rotate-6 h-auto ${
                  hoveredImage === index
                    ? "scale-110! -translate-y-[130%]! -translate-x-[130%]! rotate-12!"
                    : ""
                }`}
                onClick={() => handleImageHover(index)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="w-[100vw] pt-15 sm:pt-22 max-w-[1600px] mx-auto grid grid-cols-3 sm:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <motion.div
            key={index}
            className="w-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              ease: [0.42, 0, 0.58, 1],
              delay: index * 0.1,
            }}
            viewport={{ once: true, margin: "-200px" }}
          >
            <Image
              src={`/img/hero/hero${index + 1}.jpg`}
              alt="Dakar Image"
              width={288}
              height={167}
              className={`w-full h-[167px] object-cover ${
                index > 2 && "hidden sm:block"
              }`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Hero;

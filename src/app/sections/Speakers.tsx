"use client";
import Image from "next/image";
import { motion } from "motion/react";

function Speakers() {
  const speakers = [
    {
      name: "Ben Enwonwu",
      role: "Founder of African Connect",
      handle: "@ben_enwonwu",
      image: "ben_enwonwu.svg",
    },
    {
      name: "Awa Ndiaye",
      role: "Creative Director, LAG Design",
      handle: "@awan",
      image: "awa_ndiaye.svg",
    },
    {
      name: "Zainab Bello",
      role: "Founder, AfroFood Experience",
      handle: "@zain_b",
      image: "zainab_bello.svg",
    },
    {
      name: "Fatou Diarra",
      role: "Founder, AfroFood Experience",
      handle: "@fatoudiarra",
      image: "fatou_diarra.svg",
    },
    {
      name: "Lina Ortega",
      role: "Head of Innovation, Latin Arts Collective",
      handle: "@lina_la",
      image: "lina_ortega.svg",
    },
    {
      name: "Moussa Kane",
      role: "Founder, Dakar Music Futures",
      handle: "@moussa_kane",
      image: "moussa_kane.svg",
    },
    {
      name: "Alice Laruie",
      role: "Founder, RegistaCall",
      handle: "@alice_change",
      image: "alice_laruie.svg",
    },
    {
      name: "Kwame Ofori",
      role: "Partner, Creative Capital Africa",
      handle: "@kwameofori",
      image: "kwame_ofori.svg",
    },
    {
      name: "Omar Fall",
      role: "Entrepreneur & Angel Investor, Senegal Rising Ventures",
      handle: "@omar_fall",
      image: "omar_fall.svg",
    },
    {
      name: "Hassan Mansour",
      role: "Architect, Studio Horizon",
      handle: "@hassan_mansour",
      image: "hassan_mansour.svg",
    },
    {
      name: "Isabella Conte",
      role: "Festival Director, Venice Global Arts",
      handle: "@isabella_conte",
      image: "isabella_conte.svg",
    },
    {
      name: "Tunde Adeyemi",
      role: "Founder, NextGen Creators Hub",
      handle: "@tundeadeyemi",
      image: "tunde_adeyemi.svg",
    },
    {
      name: "Chantal Mbaye",
      role: "Founder, Women in Film Senegal",
      handle: "@chantel_mbaye",
      image: "chantal_mbaye.svg",
    },
    {
      name: "Nia Roberts",
      role: "Head of Partnerships, Spotify Africa",
      handle: "@niaroberts",
      image: "nia_roberts.svg",
    },
    {
      name: "Selim Badji",
      role: "Founder, Digital Africa Lab",
      handle: "@selim_badji",
      image: "selim_badji.svg",
    },
  ];

  const revealColors = ["#9C4427", "#A9711B", "#344F51", "#02624F"];

  return (
    <section className="w-full overflow-x-clip pt-16 sm:pt-28 sm:pb-30 pb-16 ">
      <div className="container">
        <div className="w-full h-full flex flex-col gap-20 items-start">
          <div className="flex flex-col gap-6">
            <span className="tracking-[0.08em] font-medium leading-[1.5] text-white/90">
              SPEAKERS
            </span>
            <h2 className="h2 max-w-158">
              Hear from the <span className="text-[#F9DDBD]">voices</span>{" "}
              shaping culture
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-15">
            {speakers.map((speaker, index) => (
              <div key={speaker.name} className="flex flex-col gap-6 relative">
                <div className="relative overflow-hidden">
                  <Image
                    src={`/img/speakers/${speaker.image}`}
                    alt={speaker.name}
                    width={305}
                    height={305}
                    className="w-full aspect-square object-cover"
                  />
                  <motion.div
                    className="absolute inset-0 w-full h-full"
                    style={{
                      backgroundColor: revealColors[index % 4],
                      transformOrigin: "bottom center",
                    }}
                    initial={{ height: "100%" }}
                    whileInView={{ height: "0%" }}
                    viewport={{ once: true, margin: "-200px" }}
                    transition={{
                      duration: 0.8,
                      ease: [0.77, 0, 0.175, 1],
                      delay: (index % 4) * 0.1,
                    }}
                  />
                </div>
                <div className="flex font-neue-montreal leading-none flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <h3 className="text-2xl font-neue-montreal leading-none font-medium">
                      {speaker.name}
                    </h3>
                    <span className="text-lg">{speaker.role}</span>
                  </div>
                  <a href="#" className="text-[#F9DDBD] text-lg">
                    {speaker.handle}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Speakers;

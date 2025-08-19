"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import SplitType from "split-type";
import Ticket from "../icons/ticket";

function About() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [splitText, setSplitText] = useState<SplitType | null>(null);

  useEffect(() => {
    if (headingRef.current) {
      // Initialize SplitType to split text into lines
      const split = new SplitType(headingRef.current, {
        types: "lines",
        tagName: "span",
      });

      setSplitText(split);

      // Cleanup function
      return () => {
        if (split) {
          split.revert();
        }
      };
    }
  }, []);

  // Animation variants for the lines
  const lineVariants = {
    hidden: {
      y: "100%",
    },
    visible: (i: number) => ({
      y: "0%",
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1], // Custom easing for smooth animation
        delay: i * 0.08, // Stagger delay for each line
      },
    }),
  };

  return (
    <section className="w-full overflow-x-clip relative py-40 sm:py-60">
      <div>
        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.42, 0, 0.58, 1] }}
          className="absolute w-30 z-0 sm:w-[140px] pointer-events-none translate-x-[-50%] opacity-40 sm:opacity-100 sm:translate-x-0 left-0 sm:-left-3 top-[50%] -translate-y-[50%]"
        >
          <CustomSvg />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.2 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease: [0.42, 0, 0.58, 1] }}
          className="absolute w-30 z-0 sm:w-[140px] pointer-events-none translate-x-[50%] opacity-40 sm:opacity-100 sm:translate-x-0 right-0 sm:-right-3 top-[50%] -translate-y-[50%] rotate-180"
        >
          <CustomSvg />
        </motion.div>
      </div>

      <div className="container relative z-2">
        <div className="mx-auto flex flex-col items-center text-center gap-10">
          <div className="flex flex-col items-center gap-5">
            <div className="overflow-hidden max-w-[432px]">
              <h2 ref={headingRef} className="h2">
                {splitText?.lines?.map((line, index) => (
                  <div key={index} className="overflow-hidden">
                    <motion.span
                      custom={index}
                      variants={lineVariants as never}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{
                        once: true,
                        margin: "-100px",
                      }}
                      className="block"
                    >
                      {line.textContent}
                    </motion.span>
                  </div>
                )) || "Where art meets culture"}
              </h2>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: [0.215, 0.61, 0.355, 1],
                delay: 0.2,
              }}
              viewport={{ once: true, margin: "-100px" }}
              className="max-w-148 text-white/90 text-lg leading-[150%]"
            >
              The Dakar World Arts & Culture Festival 2025 invites the world to
              Senegal&apos;s capital for a celebration of creativity. Experience
              film, music, fashion, cuisine and innovation as Dakar shines as
              Africa&apos;s cultural capital.
            </motion.p>
          </div>

          <motion.a
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.215, 0.61, 0.355, 1],
              delay: 0.25,
            }}
            href="#"
            className="btn"
          >
            Get your tickets <Ticket className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}

function CustomSvg() {
  return (
    <svg
      width="100%"
      height="auto"
      viewBox="0 0 131 297"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M46.5623 42.4065L18.3048 4.09126C17.9051 3.54931 17.0949 3.54931 16.6952 4.09126L-11.5623 42.4065C-11.8225 42.7594 -11.8225 43.2406 -11.5623 43.5935L16.6952 81.9087C17.0949 82.4507 17.9051 82.4507 18.3048 81.9087L46.5623 43.5935C46.8225 43.2406 46.8225 42.7594 46.5623 42.4065Z"
        stroke="#F9DDBD"
        strokeOpacity="0.55"
        strokeWidth="6"
      />
      <path
        d="M127.562 152.406L99.3048 114.091C98.9051 113.549 98.0949 113.549 97.6952 114.091L69.4377 152.406C69.1775 152.759 69.1775 153.241 69.4377 153.594L97.6952 191.909C98.0949 192.451 98.9051 192.451 99.3048 191.909L127.562 153.594C127.823 153.241 127.823 152.759 127.562 152.406Z"
        stroke="#F9DDBD"
        strokeOpacity="0.55"
        strokeWidth="6"
      />
      <path
        d="M28.7167 146.735L20.4262 135.336C19.2282 133.689 16.7718 133.689 15.5738 135.336L7.28328 146.735C6.51823 147.787 6.51823 149.213 7.28328 150.265L15.5738 161.664C16.7718 163.311 19.2282 163.311 20.4262 161.664L28.7167 150.265C29.4818 149.213 29.4818 147.787 28.7167 146.735Z"
        fill="#A24A2D"
      />
      <path
        d="M109.717 251.735L101.426 240.336C100.228 238.689 97.7718 238.689 96.5738 240.336L88.2833 251.735C87.5182 252.787 87.5182 254.213 88.2833 255.265L96.5738 266.664C97.7718 268.311 100.228 268.311 101.426 266.664L109.717 255.265C110.482 254.213 110.482 252.787 109.717 251.735Z"
        fill="#A24A2D"
      />
      <path
        d="M109.717 40.7355L101.426 29.336C100.228 27.6887 97.7718 27.6887 96.5738 29.336L88.2833 40.7355C87.5182 41.7874 87.5182 43.2126 88.2833 44.2645L96.5738 55.664C97.7718 57.3113 100.228 57.3113 101.426 55.664L109.717 44.2645C110.482 43.2126 110.482 41.7874 109.717 40.7355Z"
        fill="#A24A2D"
      />
      <path
        d="M69.7167 97.7355L61.4262 86.336C60.2282 84.6887 57.7718 84.6887 56.5738 86.336L48.2833 97.7355C47.5182 98.7874 47.5182 100.213 48.2833 101.265L56.5738 112.664C57.7718 114.311 60.2282 114.311 61.4262 112.664L69.7167 101.265C70.4818 100.213 70.4818 98.7874 69.7167 97.7355Z"
        fill="#233A3D"
      />
      <path
        d="M69.7167 195.735L61.4262 184.336C60.2282 182.689 57.7718 182.689 56.5738 184.336L48.2833 195.735C47.5182 196.787 47.5182 198.213 48.2833 199.265L56.5738 210.664C57.7718 212.311 60.2282 212.311 61.4262 210.664L69.7167 199.265C70.4818 198.213 70.4818 196.787 69.7167 195.735Z"
        fill="#233A3D"
      />
      <path
        d="M46.5623 253.406L18.3048 215.091C17.9051 214.549 17.0949 214.549 16.6952 215.091L-11.5623 253.406C-11.8225 253.759 -11.8225 254.241 -11.5623 254.594L16.6952 292.909C17.0949 293.451 17.9051 293.451 18.3048 292.909L46.5623 254.594C46.8225 254.241 46.8225 253.759 46.5623 253.406Z"
        stroke="#F9DDBD"
        strokeOpacity="0.55"
        strokeWidth="6"
      />
    </svg>
  );
}

export default About;

import Image from "next/image";
import Calendar from "../icons/calendar";
import ArrowRight from "../icons/arrowRight";
import Link from "next/link";

function Programme() {
  const imageClass =
    "h-full group-hover:scale-120 transition-transform duration-300 ease-in-out w-full object-cover";

  return (
    <section className="w-full overflow-x-clip pb-16 sm:pb-25 relative">
      <div className="container">
        <div className="flex flex-col gap-11">
          <h2 className="h2">programme</h2>

          <div className="flex flex-col items-center gap-16 w-full">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <Link href="#" className="flex group flex-col bg-[#9C4427] ">
                <div className="overflow-hidden h-[188px] w-full">
                  <Image
                    className={imageClass}
                    width={305}
                    height={188}
                    src="/img/programmes/programme-1.png"
                    alt="Programme"
                  />
                </div>

                <div className="p-4 pb-5 flex flex-col justify-between gap-12.5">
                  <div className="flex flex-col items-start gap-5">
                    <span className="uppercase w-auto text-white border-1 border-white/80 p-1.5 rounded-sm leading-none tracking-[0.05em] text-[10px]">
                      Music
                    </span>
                    <h3 className="h2 text-[2rem]">
                      Afrobeat Meets the World: Live Concert
                    </h3>
                  </div>

                  <div className="flex text-white/90 items-center gap-1.5">
                    <Calendar className="w-4 h-4" />

                    <time className="text-base">
                      <span className="">September 8</span>
                    </time>
                  </div>
                </div>
              </Link>

              <Link href="#" className="flex group flex-col bg-[#A9711B]">
                <div className="overflow-hidden h-[188px] w-full">
                  <Image
                    className={imageClass}
                    width={305}
                    height={188}
                    src="/img/programmes/programme-2.png"
                    alt="Programme"
                  />
                </div>

                <div className="p-4 pb-5 flex flex-col justify-between gap-12.5">
                  <div className="flex flex-col items-start gap-5">
                    <span className="uppercase w-auto text-white border-1 border-white/80 p-1.5 rounded-sm leading-none tracking-[0.05em] text-[10px]">
                      Art & Culture
                    </span>
                    <h3 className="h2 text-[2rem]">
                      Dakar Design Futures: African Fashion Runway{" "}
                    </h3>
                  </div>

                  <div className="flex text-white/90 items-center gap-1.5">
                    <Calendar className="w-4 h-4" />

                    <time className="text-base">
                      <span className="">September 9</span>
                    </time>
                  </div>
                </div>
              </Link>

              <div className="hidden md:block" />

              <Link href="#" className="flex group flex-col bg-[#344F51]">
                <div className="overflow-hidden h-[188px] w-full">
                  <Image
                    className={imageClass}
                    width={305}
                    height={188}
                    src="/img/programmes/programme-3.png"
                    alt="Programme"
                  />
                </div>

                <div className="p-4 pb-5 flex flex-col justify-between gap-12.5">
                  <div className="flex flex-col items-start gap-5">
                    <span className="uppercase w-auto text-white border-1 border-white/80 p-1.5 rounded-sm leading-none tracking-[0.05em] text-[10px]">
                      talk
                    </span>
                    <h3 className="h2 text-[2rem]">
                      Africa’s Creative Economy – Beyond Borders
                    </h3>
                  </div>

                  <div className="flex text-white/90 items-center gap-1.5">
                    <Calendar className="w-4 h-4" />

                    <time className="text-base">
                      <span className="">September 9</span>
                    </time>
                  </div>
                </div>
              </Link>

              <Link href="#" className="flex group flex-col bg-[#02624F]">
                <div className="overflow-hidden h-[188px] w-full">
                  <Image
                    className={imageClass}
                    width={305}
                    height={188}
                    src="/img/programmes/programme-4.png"
                    alt="Programme"
                  />
                </div>

                <div className="p-4 pb-5 flex flex-col justify-between gap-12.5">
                  <div className="flex flex-col items-start gap-5">
                    <span className="uppercase w-auto text-white border-1 border-white/80 p-1.5 rounded-sm leading-none tracking-[0.05em] text-[10px]">
                      exhibit
                    </span>
                    <h3 className="h2 text-[2rem]">Threads of Time </h3>
                  </div>

                  <div className="flex text-white/90 items-center gap-1.5">
                    <Calendar className="w-4 h-4" />

                    <time className="text-base">
                      <span className="">September 9</span>
                    </time>
                  </div>
                </div>
              </Link>

              <div className="hidden md:block" />

              <Link href="#" className="flex group flex-col bg-[#9C4427]">
                <div className="overflow-hidden h-[188px] w-full">
                  <Image
                    className={imageClass}
                    width={305}
                    height={188}
                    src="/img/programmes/programme-5.png"
                    alt="Programme"
                  />
                </div>
                <div className="p-4 pb-5 flex flex-col justify-between gap-12.5">
                  <div className="flex flex-col items-start gap-5">
                    <span className="uppercase w-auto text-white border-1 border-white/80 p-1.5 rounded-sm leading-none tracking-[0.05em] text-[10px]">
                      music
                    </span>
                    <h3 className="h2 text-[2rem]">
                      Night Beats: Electronic Fusion
                    </h3>
                  </div>

                  <div className="flex text-white/90 items-center gap-1.5">
                    <Calendar className="w-4 h-4" />

                    <time className="text-base">
                      <span className="">September 10</span>
                    </time>
                  </div>
                </div>
              </Link>

              <Link href="#" className="flex group flex-col bg-[#A9711B]">
                <div className="overflow-hidden h-[188px] w-full">
                  <Image
                    className={imageClass}
                    width={305}
                    height={188}
                    src="/img/programmes/programme-6.png"
                    alt="Programme"
                  />
                </div>

                <div className="p-4 pb-5 flex flex-col justify-between gap-12.5">
                  <div className="flex flex-col items-start gap-5">
                    <span className="uppercase w-auto text-white border-1 border-white/80 p-1.5 rounded-sm leading-none tracking-[0.05em] text-[10px]">
                      Art & Culture
                    </span>
                    <h3 className="h2 text-[2rem]">
                      Sabar & Storytelling Night
                    </h3>
                  </div>

                  <div className="flex text-white/90 items-center gap-1.5">
                    <Calendar className="w-4 h-4" />

                    <time className="text-base">
                      <span className="">September 10</span>
                    </time>
                  </div>
                </div>
              </Link>
            </div>

            <a href="#" className="btn">
              View all programmes
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Programme;

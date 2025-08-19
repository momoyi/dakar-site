import Image from "next/image";
import ArrowRight from "../icons/arrowRight";

function Newsletter() {
  return (
    <section className="w-full relative bg-[#E4582A] overflow-x-clip pt-16 sm:pt-26 sm:pb-52 pb-24 ">
      <div className="w-[100vw] max-w-[1600px] mx-auto">
        <div className="flex w-fit shrink-0 [animation:15s_linear_infinite_logo-loop] items-center gap-9">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="shrink-0 flex items-center gap-9">
              <span className="text-[44px] sm:text-[92px]/[100%] font-semibold uppercase font-pangram-sans">
                newsletter
              </span>
              <div className="w-2.5 h-2.5 bg-white" />
              <span className="text-[44px] sm:text-[92px]/[100%] font-semibold uppercase font-pangram-sans">
                newsletter
              </span>
              <div className="w-2.5 h-2.5 bg-white" />
              <span className="text-[44px] sm:text-[92px]/[100%] font-semibold uppercase font-pangram-sans">
                newsletter
              </span>
              <div className="w-2.5 h-2.5 bg-white" />
              <span className="text-[44px] sm:text-[92px]/[100%] font-semibold uppercase font-pangram-sans">
                newsletters
              </span>
              <div className="w-2.5 h-2.5 bg-white" />
            </div>
          ))}
        </div>
      </div>

      <div className="container pt-6 sm:pt-18">
        <form className="w-full flex flex-col gap-3 sm:gap-1 sm:flex-row sm:items-center max-w-125 sm:bg-white rounded-lg p-0 sm:p-2 sm:pl-5">
          <input
            type="email"
            placeholder="Your e-mail address"
            className="grow sm:rounded-none rounded-md sm:px-0 px-3 sm:py-0 py-2 sm:bg-transparent bg-white outline-none text-neutral-800 placeholder:text-neutral-500"
          />
          <button type="submit" className="btn btn-secondary">
            Get in touch <ArrowRight className="size-5" />
          </button>
        </form>
      </div>

      <Image
        src="/img/polygons.svg"
        alt="Newsletter"
        className="absolute bottom-0 left-0 w-full h-auto"
        width={1440}
        height={82}
      />
    </section>
  );
}

export default Newsletter;

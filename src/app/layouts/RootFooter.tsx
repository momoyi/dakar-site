import Image from "next/image";
import Link from "next/link";

function RootFooter() {
  const linkClass =
    " transition-colors text-[15px] duration-250 leading-[1.5] text-white/90 hover:text-[#F9DDBD]";

  return (
    <footer className="w-full pt-14 sm:pt-27 sm:pb-10 pb-16">
      <div className="container">
        <div className="flex gap-4 w-full justify-between items-start">
          <Link href="/">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={57}
              height={20}
              className="w-auto h-9"
            />
          </Link>
          <div className="flex items-start md:gap-30">
            <div className="flex flex-col min-w-40 gap-2.5">
              <Link href="#" className={linkClass}>
                About
              </Link>
              <Link href="#" className={linkClass}>
                Programme
              </Link>
              <Link href="#" className={linkClass}>
                Speakers
              </Link>
              <Link href="#" className={linkClass}>
                Exhibits
              </Link>
              <Link href="#" className={linkClass}>
                Become a sponsor
              </Link>
            </div>

            <div className="flex flex-col min-w-40 gap-2.5">
              <Link href="#" className={linkClass}>
                Privacy policy
              </Link>
              <Link href="#" className={linkClass}>
                Terms of use
              </Link>
            </div>

            <div className="flex flex-col min-w-40 gap-2.5">
              <Link href="#" className={linkClass}>
                Facebook
              </Link>
              <Link href="#" className={linkClass}>
                Instagram
              </Link>
              <Link href="#" className={linkClass}>
                Youtube
              </Link>
              <Link href="#" className={linkClass}>
                Twitter
              </Link>
              <Link href="#" className={linkClass}>
                LinkedIn
              </Link>
            </div>
          </div>
        </div>

        <div className="flex justify-between gap-4 pt-15 sm:pt-30 items-center">
          <Link
            href="#"
            className="hover:text-white/80 transition-colors text-sm"
          >
            Credits
          </Link>
          <span className="text-[15px] text-white/90">
            Copyright © 2025{" "}
            <span className="font-semibold text-[#F9DDBD] font-pangram-sans">
              DakarFestival
            </span>
            . All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default RootFooter;

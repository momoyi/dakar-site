import Image from "next/image";
import Ticket from "../icons/ticket";
import Link from "next/link";

function RootHeader() {
  const navItems = [
    {
      label: "About",
      href: "/about",
    },

    {
      label: "Programme",
      href: "/programme",
    },

    {
      label: "Speakers",
      href: "/speakers",
    },

    {
      label: "Exhibits",
      href: "/exhibits",
    },
    {
      label: "Become a sponsor",
      href: "/sponsors",
    },
  ];

  return (
    <header className="flex py-6 relative justify-between items-center container w-full overflow-x-clip">
      <Link href="/">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={57}
          height={20}
          className="w-auto h-5"
        />
      </Link>

      <ul className="absolute w-full h-full hidden md:flex flex-row items-center justify-center gap-8">
        {navItems.map((item) => (
          <li key={item.label}>
            <Link
              className="font-medium text-white/80 text-base leading-[110%] tracking-[-0.005em] hover:text-white transition-colors duration-250"
              href={item.href}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <button className="btn">
        Get your tickets
        <Ticket className="w-5 h-5" />
      </button>
    </header>
  );
}

export default RootHeader;

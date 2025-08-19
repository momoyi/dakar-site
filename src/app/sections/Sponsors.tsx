import Image from "next/image";
import ArrowRight from "../icons/arrowRight";

function Sponsors() {
  return (
    <section className="w-full bg-[#FDEFE0] text-[#1D160E] overflow-x-clip pt-20 sm:pt-32 ">
      <div className="container">
        <div className="flex flex-col items-start md:pl-42 gap-9 ">
          <div className="flex max-w-154 flex-col gap-3.5">
            <h2 className="h2">
              Your Brand, Center Stage at Africa’s Cultural Capital
            </h2>
            <p className="leading-[150%] text-sm">
              The Dakar World Arts & Culture Festival 2025 invites the world to
              Senegal’s capital for a celebration of creativity. Experience
              film, music, fashion, cuisine and innovation as Dakar shines as
              Africa’s cultural capital.
            </p>
          </div>

          <a href="#" className="btn btn-secondary">
            Get in touch
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      <div className="w-[100vw] mt-15 sm:mt-30 max-w-[1600px] mx-auto overflow-x-clip">
        <div className="flex items-center flex-row shrink-0 w-fit gap-4 animate-logo-loop">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex items-center gap-4">
              <Card>
                <Image
                  src={`/img/logos/openai.svg`}
                  alt="OpenAI logo"
                  width={64}
                  height={64}
                  className="size-16"
                />
              </Card>

              <Card>
                <Image
                  src={`/img/logos/cocacola.svg`}
                  alt="Coca-Cola logo"
                  width={122}
                  height={40}
                  className="h-10 w-auto"
                />
              </Card>

              <Card>
                <Image
                  src={`/img/logos/apple.svg`}
                  alt="Apple logo"
                  width={64}
                  height={64}
                  className="size-16"
                />
              </Card>

              <Card>
                <Image
                  src={`/img/logos/huawei.svg`}
                  alt="Huawei logo"
                  width={64}
                  height={64}
                  className="size-16"
                />
              </Card>

              <Card>
                <Image
                  src={`/img/logos/discord.svg`}
                  alt="Discord logo"
                  width={64}
                  height={64}
                  className="size-16"
                />
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="sm:size-70 size-50 bg-white flex items-center justify-center rounded-xl">
      {children}
    </div>
  );
}

export default Sponsors;

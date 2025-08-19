"use client";

import { useState, useRef } from "react";
import ArrowRight from "../icons/arrowRight";

function Exhibits() {
  const [gridPosition, setGridPosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const containerWidth = rect.width;
    const containerHeight = rect.height;

    // Get mouse position relative to container (0 to 1)
    const mouseX = (e.clientX - rect.left) / containerWidth;
    const mouseY = (e.clientY - rect.top) / containerHeight;

    // Grid is 130% width and 160% height, so max movement is 30% and 60%
    const maxMoveX = 30; // 30% of container width
    const maxMoveY = 60; // 60% of container height

    // Calculate movement (opposite direction, 0.7x sensitivity)
    // Mouse at 0 -> grid moves +maxMove, Mouse at 1 -> grid moves -maxMove
    const moveX = (0.5 - mouseX) * maxMoveX * 0.7;
    const moveY = (0.5 - mouseY) * maxMoveY * 0.7;

    setGridPosition({ x: moveX, y: moveY });
  };

  const artworks = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1748834670969-c26fa6aa5b02?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Abstract Painting",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=300&fit=crop",
      title: "Modern Sculpture",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1695902046846-96dbb9f27a53?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Portrait Study",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1679748075210-62ef0de22488?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Landscape",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1719169395435-9b650fd3c794?q=80&w=1076&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Still Life",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1630293136281-ef9fffd3a605?q=80&w=927&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Contemporary Art",
    },
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1596626417050-39c7f6ddd2c9?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Mixed Media",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1717913491672-ec2c1921e81f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Digital Art",
    },
    {
      id: 9,
      image:
        "https://images.unsplash.com/photo-1627837586900-56adbee910a1?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Modern Art",
    },
    {
      id: 10,
      image:
        "https://images.unsplash.com/photo-1726581261804-2734fa29bfa1?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Classic",
    },
    {
      id: 11,
      image:
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=2058&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Impressionism",
    },
    {
      id: 12,
      image:
        "https://images.unsplash.com/photo-1726581261804-2734fa29bfa1?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Expressionism",
    },
    {
      id: 13,
      image:
        "https://plus.unsplash.com/premium_photo-1719611418207-c8d00a2876cb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Surrealism",
    },
    {
      id: 14,
      image:
        "https://images.unsplash.com/photo-1643890211759-b3cce22cf737?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Cubism",
    },
    {
      id: 15,
      image:
        "https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Pop Art",
    },
    {
      id: 16,
      image:
        "https://plus.unsplash.com/premium_photo-1661681096189-810e2706cf39?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Minimalism",
    },
    {
      id: 17,
      image:
        "https://images.unsplash.com/photo-1642966017053-61b9c43701e9?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Conceptual",
    },
    {
      id: 18,
      image:
        "https://images.unsplash.com/photo-1652057014611-3cded0a00d20?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Landscape",
    },
    {
      id: 19,
      image:
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262?q=80&w=2058&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Portrait",
    },
    {
      id: 20,
      image:
        "https://images.unsplash.com/photo-1719169395468-77066c050d32?q=80&w=1048&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Still Life",
    },
    {
      id: 21,
      image:
        "https://images.unsplash.com/photo-1581465268300-73d71f4b36f7?q=80&w=1925&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Street Art",
    },
    {
      id: 22,
      image:
        "https://images.unsplash.com/photo-1641582163456-c3123a3f8063?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Graffiti",
    },
    {
      id: 23,
      image:
        "https://images.unsplash.com/photo-1634477578321-195348e181d0?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Textile Art",
    },
    {
      id: 24,
      image:
        "https://images.unsplash.com/photo-1640532927678-a44dcff6127d?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Ceramics",
    },
    {
      id: 25,
      image:
        "https://images.unsplash.com/photo-1566417898929-52af8d8cdab7?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      title: "Glass Art",
    },
    {
      id: 26,
      image:
        "https://images.unsplash.com/photo-1706776834989-82f23b24c07b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQwfHxhZnJpY2FuJTIwYXJ0JTIwYW5kJTIwY3JhZnR8ZW58MHx8MHx8fDA%3D",
      title: "Metalwork",
    },
    {
      id: 27,
      image:
        "https://images.unsplash.com/photo-1677053199368-6d6360d3cc9d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM4fHxhZnJpY2FuJTIwYXJ0JTIwYW5kJTIwY3JhZnR8ZW58MHx8MHx8fDA%3D",
      title: "Woodwork",
    },
    {
      id: 28,
      image:
        "https://images.unsplash.com/photo-1585353804485-d6dbf13142b2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTUyfHxhZnJpY2FuJTIwYXJ0JTIwYW5kJTIwY3JhZnR8ZW58MHx8MHx8fDA%3D",
      title: "Collage",
    },
    {
      id: 29,
      image:
        "https://images.unsplash.com/photo-1739641375145-1be09de8d313?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU0fHxhZnJpY2FuJTIwYXJ0JTIwYW5kJTIwY3JhZnR8ZW58MHx8MHx8fDA%3D",
      title: "Assemblage",
    },
    {
      id: 30,
      image:
        "https://images.unsplash.com/photo-1717913490721-143cbef9b108?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU2fHxhZnJpY2FuJTIwYXJ0JTIwYW5kJTIwY3JhZnR8ZW58MHx8MHx8fDA%3D",
      title: "Kinetic Art",
    },
    {
      id: 31,
      image:
        "https://images.unsplash.com/photo-1652355025914-225651459f3f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU4fHxhZnJpY2FuJTIwYXJ0JTIwYW5kJTIwY3JhZnR8ZW58MHx8MHx8fDA%3D",
      title: "Video Art",
    },
    {
      id: 32,
      image:
        "https://images.unsplash.com/photo-1651421976655-7b5cf94e26de?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTR8fGFmcmljYW4lMjBhcnQlMjBhbmQlMjBjcmFmdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Sound Art",
    },
    {
      id: 33,
      image:
        "https://images.unsplash.com/photo-1652355020414-82c9beb6ded9?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODd8fGFmcmljYW4lMjBhcnQlMjBhbmQlMjBjcmFmdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Interactive",
    },
    {
      id: 34,
      image:
        "https://images.unsplash.com/photo-1640532911970-d9564ea3e44a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzl8fGFmcmljYW4lMjBhcnQlMjBhbmQlMjBjcmFmdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Experimental",
    },
  ];

  return (
    <section className="w-full bg-[#FDEFE0] overflow-x-clip pt-8 sm:pt-16 sm:pb-30 pb-16 ">
      <div className="container">
        <div
          ref={containerRef}
          className="w-full h-[600px] rounded-lg flex justify-center items-center overflow-hidden bg-[#331F0A] cursor-move"
          onMouseMove={handleMouseMove}
        >
          <div
            className="grid shrink-0 grid-cols-6 p-6 grid-rows-4 min-w-[1000px] min-h-[400px] w-[130%] gap-4 sm:gap-8 h-[120%] sm:h-[160%] transition-transform duration-200 ease-out"
            style={{
              transform: `translate(${gridPosition.x}%, ${gridPosition.y}%)`,
            }}
          >
            {/* Top row */}
            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[0].image}
                  alt={artworks[0].title}
                  className="w-[90%] h-[90%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[1].image}
                  alt={artworks[1].title}
                  className="w-[75%] h-[80%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[2].image}
                  alt={artworks[2].title}
                  className="w-[65%] h-[80%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[3].image}
                  alt={artworks[3].title}
                  className="w-[65%] h-[100%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[4].image}
                  alt={artworks[4].title}
                  className="w-full h-[80%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[5].image}
                  alt={artworks[5].title}
                  className="w-[70%] h-[70%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            {/* Second row */}
            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[6].image}
                  alt={artworks[6].title}
                  className="w-[60%] h-[95%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[7].image}
                  alt={artworks[7].title}
                  className="w-[80%] h-[45%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-2 h-auto row-span-2">
              <div className="w-full relative h-full flex-col text-center justify-center flex gap-8 items-center">
                <div className="flex flex-col justify-center items-center gap-5">
                  <span className="text-base/[150%] uppercase tracking-[0.08em] font-medium">
                    Our exhibits
                  </span>
                  <h2 className="h2">
                    The <span className="text-[#F9DDBD]">Heart</span> of
                    Creativity on Display
                  </h2>
                </div>

                <a href="#" className="btn">
                  View all exhibits
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[8].image}
                  alt={artworks[8].title}
                  className="w-[90%] h-[95%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[9].image}
                  alt={artworks[9].title}
                  className="w-[70%] h-[70%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            {/* Third row */}
            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[10].image}
                  alt={artworks[10].title}
                  className="w-[50%] h-[95%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[11].image}
                  alt={artworks[11].title}
                  className="w-full h-[60%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[12].image}
                  alt={artworks[12].title}
                  className="w-[80%] h-[80%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[13].image}
                  alt={artworks[13].title}
                  className="w-[60%] h-[60%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            {/* Last row */}
            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[14].image}
                  alt={artworks[14].title}
                  className="w-[90%] aspect-square rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[15].image}
                  alt={artworks[15].title}
                  className="w-full h-full rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[16].image}
                  alt={artworks[16].title}
                  className="w-[90%] h-[90%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[17].image}
                  alt={artworks[17].title}
                  className="w-[58%] h-[90%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[18].image}
                  alt={artworks[18].title}
                  className="w-[72%] h-[72%] rounded-lg relative! object-cover"
                />
              </div>
            </div>

            <div className="col-span-1 h-auto row-span-1">
              <div className="w-full relative h-full justify-center flex gap-8 items-center">
                <img
                  src={artworks[19].image}
                  alt={artworks[19].title}
                  className="w-[60%] h-[60%] rounded-lg relative! object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Exhibits;

"use client";

import Loader from "@/components/shared/Loader";
import {
  readableName,
  readablePathname,
  readableUrl,
} from "@/helpers/readableForm";
import { windmonList } from "@/settings/windmonList";
import { Windmon } from "@/types/windmon";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

function Page() {
  return (
    <Suspense fallback={<Loader />}>
      <WindmonData />
    </Suspense>
  );
}

function WindmonData() {
  const pathname = usePathname();
  const [windmon, setWindmon] = useState<Windmon>({
    winddexNumber: 0,
    name: "",
    type: [],
    hp: 0,
    attack: 0,
    defense: 0,
    specialAttack: 0,
    specialDefense: 0,
    speed: 0,
    abilities: [],
    description: "",
    sprite: {
      front: "/public/sprites/front/{}.png",
      back: "/public/sprites/back/{}.png",
    },
    icon: "/public/sprites/icons/{}.png",
    moves: [],
  });

  useEffect(() => {
    const fetchWindmon = async () => {
      const monster = windmonList.find(
        (mon) => mon.name === readablePathname(pathname)
      );
      setWindmon((prev) => (monster ? monster : prev));
      console.log(monster);
    };

    fetchWindmon();
  }, [pathname]);

  return (
    <main className="flex flex-row items-center justify-center w-full px-4">
      <section className="py-4 w-4/5">
        <header className="flex flex-row items-center justify-between sticky top-[-1px] z-20 bg-background h-16 w-full border-b">
          <h2 className="text-3xl">{readableName(windmon.name)}</h2>
          <div className="flex flex-row items-center justify-center gap-4">
            {/* buttons and controls */}
          </div>
        </header>
        <div className="relative">
          <div className="mt-6 flex items-center w-full">
            <div className="w-full grid gap-x-4 gap-y-10 sm:gap-x-6 grid-cols-3 md:gap-y-10 lg:gap-x-8">
              <div className="relative h-full w-full bg-white flex items-center justify-center">
                <Image
                  priority
                  className="mx-auto h-full w-auto object-contain"
                  height={192}
                  width={192}
                  placeholder="blur"
                  blurDataURL={readableUrl(windmon.icon, windmon.name)}
                  quality={100}
                  src={readableUrl(windmon.icon, windmon.name)}
                  alt={windmon.name}
                ></Image>
              </div>
              <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                <h2 className="text-3xl">Winddex Data</h2>
                <div className="flex flex-col items-center justify-center gap-2">
                  <span>Winddex Number: {windmon.winddexNumber}</span>
                  <span>Windmon: {windmon.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;

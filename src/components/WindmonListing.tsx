"use client";

import React, { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";
import { Windmon } from "@/types/windmon";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { typeChart } from "../settings/types";
import Image from "next/image";

interface WindmonListingProps {
  windmon: Windmon;
  index: number;
}

function WindmonListing({ windmon, index }: WindmonListingProps) {
  const [isVisible, setisVisible] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setisVisible(true);
    }, index * 25);

    return () => clearTimeout(timer);
  }, [index]);

  if (!isVisible) return <WindmonPlaceholder />;

  if (isVisible && windmon) {
    return (
      <Link
        href={`/windmon/${windmon.name}`}
        className={cn("invisible h-full w-full cursor-pointer group/main ", {
          "visible animate-in fade-in-5": isVisible,
        })}
      >
        <div className="flex flex-col w-full">
          <div className="group relative bg-zinc-100 aspect-square overflow-hidden">
            <div className="relative h-full w-full bg-white flex items-center justify-center">
              <Image
                priority
                className="mx-auto h-full w-auto object-contain"
                height={192}
                width={192}
                placeholder="blur"
                blurDataURL={windmon.icon
                  .replace("/public", "")
                  .replace(
                    "{}",
                    windmon.name
                      .replace("♀", "-f")
                      .replace("♂", "-m")
                      .replace(" ", "-")
                      .replace(".", "")
                      .replace("'", "")
                  )}
                quality={100}
                src={windmon.icon
                  .replace("/public", "")
                  .replace(
                    "{}",
                    windmon.name
                      .replace("-♀", "-f")
                      .replace("-♂", "-m")
                      .replace(" ", "-")
                      .replace(".", "-")
                      .replace("'", "")
                  )}
                alt={windmon.name}
              ></Image>
            </div>
          </div>

          <div className="flex flex-col w-full items-center justify-center px-2 pb-4 rounded-b-xl">
            <p className="mt-4 text-sm text-gray-500 line-clamp-1">
              #{windmon.winddexNumber.toString().padStart(3, "0")}
            </p>
            <h3 className="mt-1 font-medium text-lg text-gray-700 line-clamp-2 flex flex-row items-center justify-between">
              {windmon.name.charAt(0).toUpperCase() + windmon.name.slice(1)}
            </h3>
            <div className="mt-1 flex flex-row items-center justify-center gap-2">
              {windmon.type.map((type, index) => (
                <React.Fragment key={index}>
                  <p
                    className="font-medium text-sm"
                    style={{
                      color: `#${typeChart?.[type]?.color || "000000"}`,
                    }}
                  >
                    {type.charAt(0).toUpperCase() + type.slice(1)}
                  </p>
                  {index < windmon.type.length - 1 && <span>&middot;</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return <div>WindmonListing</div>;
}

function WindmonPlaceholder() {
  return (
    <div className="flex flex-col w-full">
      <div className="relative bg-zinc-100 aspect-square w-full-overflow-hidden rounded-xl">
        <Skeleton className="h-full w-full" />
      </div>
      <div className="flex flex-col items-center justify-center w-full">
        <Skeleton className="mt-4 w-12 h-4 rounded-lg" />
        <Skeleton className="mt-2 w-16 h-4 rounded-lg" />
        <Skeleton className="mt-2 w-2/3 h-4 rounded-lg" />
      </div>
    </div>
  );
}

export default WindmonListing;

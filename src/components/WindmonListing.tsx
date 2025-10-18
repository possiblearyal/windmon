"use client";

import React, { useEffect, useState } from "react";
import { Skeleton } from "./ui/skeleton";
import { Windmon } from "@/types/windmon";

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

"use client";

import Loader from "@/components/shared/Loader";
import { readablePathname } from "@/helpers/readableForm";
import { windmonList } from "@/settings/windmonList";
import { Windmon } from "@/types/windmon";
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
  const [windmon, setWindmon] = useState<Windmon>();

  useEffect(() => {
    const fetchWindmon = async () => {
      const monster = windmonList.find(
        (mon) => mon.name === readablePathname(pathname)
      );
      setWindmon(monster);
      console.log(monster);
    };

    fetchWindmon();

    return () => {
      setWindmon(undefined);
    };
  }, [pathname]);

  return <div>WindmonData</div>;
}

export default Page;

"use client";

import { usePathname } from "next/navigation";
import React, { Suspense, useState } from "react";

function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <WindmonData />
    </Suspense>
  );
}

function WindmonData() {
  const pathname = usePathname();
  const [windmon, setWindmon] = useState<string>(
    pathname.replace("/windmon/", "").replaceAll("/", "")
  );
  console.log(windmon);

  return <div>WindmonData</div>;
}

export default Page;

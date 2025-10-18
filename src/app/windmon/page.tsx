import WindmonListing from "@/components/WindmonListing";
import { windmonList } from "@/settings/windmonList";
import React from "react";

function Page() {
  return (
    <main className="flex flex-row items-center justify-center w-full px-4">
      <section className="py-8 w-4/5">
        <header className="flex flex-row items-center justify-between sticky top-[-1px] z-20 bg-background h-16 w-full border-b">
          <h2 className="text-3xl">Windmon</h2>
          <div className="flex flex-row items-center justify-center gap-4">
            {/* buttons and controls */}
          </div>
        </header>
        <div className="relative">
          <div className="mt-6 flex items-center w-full">
            <div className="w-full grid gap-x-4 gap-y-10 sm:gap-x-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 md:gap-y-10 lg:gap-x-8">
              {windmonList.map((windmon, index) => {
                return (
                  <WindmonListing windmon={windmon} key={index} index={index} />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Page;

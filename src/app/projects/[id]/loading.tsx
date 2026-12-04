import React from "react";

export default function ProjectDetailLoading() {
  return (
    <main className="relative min-h-screen w-full bg-[#FFFFFF] text-[#090d16] flex flex-col justify-between">
      <header className="fixed top-0 inset-x-0 z-50 bg-[#F3F3F1]/90 backdrop-blur-md pt-[env(safe-area-inset-top,0px)] border-b border-slate-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between text-[#090d16]">
          <span className="font-hero text-lg sm:text-xl tracking-[0.06em] text-[#090d16] font-bold">
            AZFAR
          </span>
          <span className="inline-flex items-center px-5 py-2 rounded-full bg-[#090d16] text-white font-inter text-xs font-semibold opacity-75">
            Loading project...
          </span>
        </div>
      </header>

      <section className="w-full bg-[#FFFFFF] pt-28 sm:pt-32 pb-16 px-4 sm:px-8 lg:px-16">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col gap-4 max-w-4xl">
            <div className="h-6 w-32 rounded-full bg-[#F3F3F1] border border-slate-200/80 animate-pulse" />
            <div className="h-12 sm:h-14 w-3/4 rounded-2xl bg-[#F3F3F1] animate-pulse" />
            <div className="h-6 w-2/3 rounded-xl bg-slate-100 animate-pulse" />
          </div>

          <div className="mt-8 sm:mt-10 w-full h-[250px] xs:h-[310px] sm:h-[430px] md:h-[520px] bg-[#F3F3F1] rounded-[24px] sm:rounded-[36px] border border-slate-200/80 animate-pulse" />
        </div>
      </section>
    </main>
  );
}

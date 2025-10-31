"use client";
import { useNameInput } from "@/context/NameProviderContext";
import { getClassSystemDataByUserName } from "@/data/class-system";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useMemo, useEffect, useCallback } from "react";

const Page = () => {
  const router = useRouter();
  const { userName } = useNameInput();
  const classSystemData = useMemo(
    () => getClassSystemDataByUserName(userName),
    [userName]
  );

  // Force cleanup and optimization when component mounts
  useEffect(() => {
    // Force garbage collection hint
    if ("gc" in window && typeof window.gc === "function") {
      window.gc();
    }

    // Optimize scroll behavior
    const optimizeScrolling = () => {
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        document.body.style.overflow = "";
      }, 100);
    };

    optimizeScrolling();

    return () => {
      // Cleanup on unmount
      document.body.style.overflow = "";
    };
  }, []);

  // Memoize scroll container ref callback
  const scrollContainerRef = useCallback((node: HTMLDivElement | null) => {
    if (node) {
      // Apply performance optimizations to scroll container
      node.style.transform = "translateZ(0)"; // Force hardware acceleration
      node.style.backfaceVisibility = "hidden";
      node.style.perspective = "1000px";
    }
  }, []);

  return (
    <div
      className="min-h-screen w-screen bg-cover bg-center bg-no-repeat flex items-center justify-center p-2 sm:p-4 page-container"
      style={{
        backgroundImage: "url(/horror-bg.jpg)",
      }}
    >
      <div
        className="bg-black/90 border-2 border-cyan-400 shadow-[0_0_15px_rgba(0,217,255,0.4)] max-w-2xl w-full max-h-[95vh] flex flex-col transform-gpu"
        style={{ contain: "layout style" }}
      >
        {/* Fixed Header */}
        <div className="border-b border-cyan-400 p-3 sm:p-4 md:p-6 pb-2 sm:pb-3 shrink-0">
          <h1
            className="text-cyan-400 text-xl sm:text-2xl md:text-3xl font-bold text-center tracking-wider"
            style={{ textShadow: "0 0 8px rgba(0,217,255,0.6)" }}
          >
            ABYSS CONNECTED
          </h1>
        </div>

        {/* Scrollable Content */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6"
          style={{
            scrollBehavior: "smooth",
            willChange: "scroll-position",
            contain: "layout style paint",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="mb-3 sm:mb-4">
            <Image
              src={`/classes/${classSystemData.id}.png`}
              alt="Abyss Logo"
              width={300}
              height={300}
              className="mx-auto w-full h-full object-cover"
              priority
            />
            <p className="italic text-white/50 text-center my-2">
              &apos;{classSystemData.quote}&apos;
            </p>
          </div>

          <div className="flex flex-col gap-y-1 sm:gap-y-2 text-sm sm:text-base">
            <div className="flex flex-row gap-x-2 text-cyan-400">
              <span className="font-semibold">Name:</span>
              <span className="wrap-break-word capitalize">{userName}</span>
            </div>
            <div className="flex flex-row gap-x-2 text-cyan-400">
              <span className="font-semibold">Class:</span>
              <span className="wrap-break-word">{classSystemData.name}</span>
            </div>
            <div className="flex flex-row gap-x-2 text-cyan-400">
              <span className="font-semibold">Title:</span>
              <span className="wrap-break-word">{classSystemData.title}</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-x-2 text-cyan-400">
              <span className="font-semibold">Summary:</span>
              <span className="wrap-break-word flex-1">
                {classSystemData.summary}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-x-2 text-cyan-400">
              <span className="font-semibold">Skills:</span>
              <span className="wrap-break-word flex-1">
                [ {classSystemData.traits.join(", ")} ]
              </span>
            </div>
            <div className="flex flex-row gap-x-2 text-cyan-400">
              <span className="font-semibold">Element:</span>
              <span className="wrap-break-word">{classSystemData.element}</span>
            </div>
            <div className="flex flex-row gap-x-2 text-cyan-100">
              <span className="font-semibold">Unique:</span>
              <span className="wrap-break-word">
                {classSystemData.signature_ability}
              </span>
            </div>
            <div className="flex flex-row gap-x-2 text-cyan-100">
              <span className="font-semibold">Alignment:</span>
              <span className="wrap-break-word">
                {classSystemData.alignment}
              </span>
            </div>
          </div>

          {/* Quest Section */}
          <div className="flex flex-col gap-y-2 sm:gap-y-3 mt-3 sm:mt-4">
            <div className="bg-red-500/10 border border-red-500 p-2 sm:p-3">
              <p className="text-red-400 font-bold mb-1 sm:mb-2 text-sm sm:text-base flex items-center gap-1">
                <span>⚠</span>
                <span>CURSE</span>
              </p>
              <p className="text-gray-300 text-xs sm:text-sm wrap-break-word">
                {classSystemData.curse}
              </p>
            </div>
            <div className="bg-green-500/10 border border-green-500 p-2 sm:p-3">
              <p className="text-green-400 font-bold mb-1 sm:mb-2 text-sm sm:text-base flex items-center gap-1">
                <span>⍟</span>
                <span>BLESSING</span>
              </p>
              <p className="text-gray-300 text-xs sm:text-sm wrap-break-word">
                {classSystemData.blessing}
              </p>
            </div>
          </div>
          <button
            onClick={() => router.replace("/")}
            className="bg-cyan-400/20 border-2 border-cyan-400 text-cyan-400 py-2 sm:py-3 px-4 sm:px-8 w-full cursor-pointer text-sm sm:text-lg font-bold shadow-[0_0_5px_rgba(0,217,255,0.8)] transition-all duration-300 hover:bg-cyan-400/30 hover:shadow-[0_0_15px_rgba(0,217,255,0.6)] active:scale-95 mt-3 sm:mt-4"
          >
            Try Another Name
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;

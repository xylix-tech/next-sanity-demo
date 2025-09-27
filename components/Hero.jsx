"use client";
import Image from "next/image";
import { urlFor } from "@/lib/sanity";

export default function Hero({ heroData }) {
  return (
    <section className="relative h-screen flex items-center justify-center">
      {heroData?.backgroundImage && (
        <Image
          src={urlFor(heroData?.backgroundImage).url()}
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4">{heroData?.title}</h1>
        <p className="text-xl mb-8">{heroData?.subtitle}</p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold">
          {heroData?.buttonText}
        </button>
      </div>
    </section>
  );
}

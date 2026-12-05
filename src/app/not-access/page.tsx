"use client";

import { Motions, TitleMotion } from "@/components/motions/Motions";
import SpecularButton from "@/components/ui/SpecularButton";
import Link from "next/link";

export default function NotAccess() {
  return (
    <section className="bg-bg-primary relative h-screen w-full overflow-hidden">
      {/* Background */}
      <Motions
        classMotion="absolute inset-0 h-full w-full"
        duration={1.5}
        delay={0}
        scale={1.12}
        ease="expoOut"
      >
        <div className="h-full w-full bg-[url('/images/backgrounds/Rectangle.webp')] bg-cover bg-center bg-no-repeat" />
      </Motions>

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 px-5 text-center">
        {/* 404 */}
        <Motions duration={1} delay={0.15} y={60} scale={0.5} ease="bounce">
          <span className="before:content-[''] before:left-0 before:right-0 before:bg-red-500/80 before:rounded-2xl before:absolute before:h-3 before:top-[57%] text-primary text-8xl font-bold drop-shadow-lg sm:text-9xl">
            Access
          </span>
        </Motions>

        {/* Title */}
        <TitleMotion
          title="You do not have access"
          titleClass="font-GavencyFree text-4xl text-primary drop-shadow-md sm:text-6xl"
          classMotion="overflow-hidden"
          duration={0.8}
          staggerChildren={0.12}
          delayChildren={0.1}
          ease="expoOut"
          y="120%"
          rotate={5}
        />

        {/* Description */}
        <Motions
          duration={0.8}
          delay={0.6}
          y={35}
          ease="soft"
          classMotion="max-w-132"
        >
          <p className="text-primary text-base leading-8 font-medium sm:text-xl">
            We are sorry, you do not have the necessary access to this page.
          </p>
        </Motions>

        {/* Button */}
        <Motions
          duration={0.8}
          delay={0.9}
          y={30}
          scale={0.8}
          ease="bounce"
          classMotion="mt-8"
        >
          <Link href="/">
            <SpecularButton
              size="lg"
              bg_color="bg-primary!"
              radius={10}
              tint="#ffffff"
              tintOpacity={0}
              textColor="#f5f5f5"
              lineColor="#ffffff"
              baseColor="#525252"
              intensity={1}
              autoAnimate
              idleIntensity={0}
              shineSize={6}
              shineFade={50}
              thickness={2}
              glow={1.4}
              followMouse
              proximity={250}
            >
              Back Home
            </SpecularButton>
          </Link>
        </Motions>
      </div>
    </section>
  );
}

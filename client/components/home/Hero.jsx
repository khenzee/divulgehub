"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const MotionLink = motion.create(Link);

/**
 * Reusable animated hero link component:
 * - Independent continuous vertical floating animation (buoyant effect)
 * - Two-tier vertical text reveal on hover/focus (slides upward smoothly)
 * - Directional indicator icon with synchronized translation & rotation
 * - Respects prefers-reduced-motion for accessibility
 */
const AnimatedHeroLink = ({
  href = "#",
  label,
  containerClassName = "",
  className = "",
  floatY = [-5, 5, -5],
  floatDuration = 5,
  floatDelay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const transitionConfig = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };

  const primaryTextVariants = {
    initial: { y: 0 },
    hover: { y: shouldReduceMotion ? 0 : "-100%" },
  };

  const secondaryTextVariants = {
    initial: { y: shouldReduceMotion ? 0 : "100%" },
    hover: { y: 0 },
  };

  const iconVariants = {
    initial: { x: 0, y: 0, rotate: 0 },
    hover: {
      x: shouldReduceMotion ? 0 : 2.5,
      y: shouldReduceMotion ? 0 : -2.5,
      rotate: shouldReduceMotion ? 0 : 12,
    },
  };

  return (
    <motion.div
      className={containerClassName}
      animate={shouldReduceMotion ? { y: 0 } : { y: floatY }}
      transition={{
        duration: floatDuration,
        repeat: Infinity,
        ease: "easeInOut",
        delay: floatDelay,
      }}
    >
      <MotionLink
        href={href}
        initial="initial"
        whileHover="hover"
        whileFocus="hover"
        className={`group inline-flex items-center gap-2 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-foreground ${className}`}
      >
        {/* Two-layer text container */}
        <span className="relative block overflow-hidden leading-tight">
          {/* Primary text */}
          <motion.span
            className="block whitespace-nowrap"
            variants={primaryTextVariants}
            transition={transitionConfig}
          >
            {label}
          </motion.span>

          {/* Secondary text (revealed on hover) */}
          <motion.span
            className="absolute inset-0 block select-none whitespace-nowrap"
            aria-hidden="true"
            variants={secondaryTextVariants}
            transition={transitionConfig}
          >
            {label}
          </motion.span>
        </span>

        {/* Directional indicator icon */}
        <motion.span
          className="inline-flex items-center justify-center shrink-0"
          variants={iconVariants}
          transition={transitionConfig}
        >
          <ArrowUpRight className="w-4 h-4 stroke-[2.25]" aria-hidden="true" />
        </motion.span>
      </MotionLink>
    </motion.div>
  );
};

const Hero = () => {
  return (
    <div className="h-svh bg-background">
      <div className="h-full bg-foreground relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src={"/divulgeherobg.png"}
            alt="divulge pattern"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <section className="relative h-full px-6 pb-12 md:px-12 md:pb-12 lg:px-20 lg:pb-16 text-white flex justify-center items-center">
          <div className="max-w-5xl text-center flex flex-col justify-center items-center">
            <div className="relative w-fit">
              <h1 className="z-5 capitalize leading-none tracking-tight mb-6">
                Building Solutions.
                <br /> Unlocking Potential.
              </h1>

              {/* Link 1: Build a Solution */}
              <AnimatedHeroLink
                href="#"
                label="Build a Solution"
                containerClassName="z-1 absolute -top-20 left-0"
                className="text-base bg-accent-green text-foreground px-8 py-4 font-semibold rotate-12"
                floatY={[-5, 5, -5]}
                floatDuration={5}
                floatDelay={0}
              />

              {/* Link 2: Explore Our Academy */}
              <AnimatedHeroLink
                href="#"
                label="Explore Our Academy"
                containerClassName="z-1 absolute md:top-35 lg:-right-10 right-0"
                className="text-base text-foreground px-7 bg-orange-500 py-3.5 font-semibold -rotate-12"
                floatY={[4, -4, 4]}
                floatDuration={5.8}
                floatDelay={0.7}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Hero;

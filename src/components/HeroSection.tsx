"use client";

import { motion } from "framer-motion";
import { Button } from "@/src/components/ui/Button";
import { SectionLabel } from "@/src/components/ui/SectionLabel";
import { AnimatedCounter } from "@/src/components/ui/AnimatedCounter";
import { Container } from "@/src/components/ui/Container";

const stats = [
  { countTo: 25, suffix: "+", label: "Years" },
  { countTo: 99.9, suffix: "%", label: "Quality", decimals: 1 },
  { countTo: 50, suffix: "+", label: "Countries" },
];

const textContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-white">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero_continent_vid.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-white/20" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[420px] bg-[radial-gradient(circle_at_top,_rgba(0,229,204,0.08),_transparent_30%)]" />
      <div className="pointer-events-none absolute left-[10%] top-28 z-10 h-8 w-8 rounded-full bg-[rgba(0,229,204,0.1)] blur-xl float-1" />
      <div className="pointer-events-none absolute right-[5%] top-52 z-10 h-5 w-5 rounded-full bg-[rgba(0,180,216,0.08)] blur-xl float-2" />

      <Container className="relative z-20 mx-auto grid min-h-[calc(100vh-5rem)] gap-14 py-20 lg:grid-cols-1 lg:items-center">
        <motion.div initial="hidden" animate="visible" variants={textContainer} className="space-y-8 max-w-2xl">
          <motion.div variants={textItem}>
            <SectionLabel>INDUSTRY LEADER</SectionLabel>
          </motion.div>

          <motion.h1
            variants={textItem}
            className="text-4xl font-semibold leading-tight tracking-[-0.04em] text-[color:var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            Precision Engineering.
            <span className="block text-[color:var(--accent)]">/ Global Performance.</span>
          </motion.h1>

          <motion.p variants={textItem} className="max-w-xl text-base leading-8 text-[color:var(--text-body)] sm:text-lg">
            Delivering high-performance stainless steel submersible pumps for industrial and offshore applications with unmatched reliability, efficiency, and global service coverage.
          </motion.p>

          <motion.div variants={textItem} className="flex flex-col gap-4 sm:flex-row">
            <Button className="rounded-full px-6 py-3 text-sm shadow-[0_8px_24px_rgba(0,229,204,0.16)]">Request Pricing</Button>
            <Button variant="ghost" className="rounded-full px-6 py-3 text-sm">Explore Solutions</Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid gap-4 xl:grid-cols-4"
        >
          {stats.map((item) => (
            <AnimatedCounter
              key={item.label}
              countTo={item.countTo}
              suffix={item.suffix}
              label={item.label}
              decimals={item.decimals}
            />
          ))}
          <div className="rounded-[1.75rem] border border-[color:var(--border-light)] bg-white p-6 text-center shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
            <p className="text-4xl font-semibold text-[color:var(--text-primary)]">ISO</p>
            <p className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-[color:var(--text-muted)]">Certified</p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

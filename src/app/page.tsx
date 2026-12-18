import { BrandBackdrop } from "@/components/fx/BrandBackdrop";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { Meaning } from "@/components/home/Meaning";
import { PillarsPath } from "@/components/home/PillarsPath";
import { LinesRail } from "@/components/home/LinesRail";
import { ShirtFlip } from "@/components/home/ShirtFlip";
import { Origin } from "@/components/home/Origin";
import { Featured } from "@/components/home/Featured";
import { Experience } from "@/components/home/Experience";
import { InstagramCta } from "@/components/home/InstagramCta";

export default function Home() {
  return (
    <>
      <BrandBackdrop />
      <Hero />
      <Manifesto />
      <Meaning />
      <PillarsPath />
      <LinesRail />
      <ShirtFlip />
      <Origin />
      <Featured />
      <Experience />
      <InstagramCta />
    </>
  );
}

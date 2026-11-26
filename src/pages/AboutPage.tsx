import { Link } from "react-router-dom";
import {
  ArrowRight,
  Buildings,
  GraduationCap,
  Plant,
  UsersThree,
} from "@phosphor-icons/react";
import { PageReveal } from "@/components/layout/PageReveal";
import { TechnicalArsenal } from "@/components/portfolio/TechnicalArsenal";
import { PROFILE } from "@/data/portfolio";

export function AboutPage() {
  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-4 sm:px-6">
        {/* Editorial Intro */}
        <header className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-8">
            <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
              About · {PROFILE.name}
            </span>
            <h1 className="heading-3 sm:heading-1 hero-text-gradient">
              Connecting physical engineering with intelligent software.
            </h1>
            <p className="title-2 text-[#D4D4D8]">{PROFILE.aboutIdentity}</p>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6 lg:col-span-4">
            <div className="flex items-center gap-3">
              <GraduationCap size={22} weight="regular" className="text-white" aria-hidden="true" />
              <span className="caption-3 uppercase tracking-wider text-[#A3A3A3]">
                Education
              </span>
            </div>
            <div>
              <h2 className="title-2 text-white">{PROFILE.education.degree}</h2>
              <p className="body-6 mt-1 text-[#A3A3A3]">
                {PROFILE.education.institution}
              </p>
            </div>
          </div>
        </header>

        {/* Personal Narrative */}
        <PageReveal className="grid grid-cols-1 gap-8 rounded-2xl border border-[#272727] bg-[#181818] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
              Engineering Philosophy
            </span>
            <h2 className="heading-4 mt-2 text-white">
              Two worlds. One engineering discipline.
            </h2>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            {PROFILE.bioParagraphs.map((para) => (
              <p key={para} className="body-3 text-[#D4D4D8]">
                {para}
              </p>
            ))}
          </div>
        </PageReveal>

        {/* Pillars: Entrepreneurship, Leadership, Research */}
        <PageReveal className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <div>
              <Plant size={22} weight="regular" className="text-[#F59E0B]" aria-hidden="true" />
              <h3 className="heading-5 mt-3 text-white">Entrepreneurship</h3>
              <p className="body-6 mt-2 text-[#A3A3A3]">
                Co founder of ALGORA BIO SYSTEMS with Lingala Snigdha and Anil Chowdary, building microalgae photobioreactors and multi stage air treatment units backed by Top 10 MSME recognition.
              </p>
            </div>
            <Link
              to="/projects/algora"
              className="button-sm inline-flex items-center gap-1 text-[#F59E0B] hover:text-white"
            >
              <span>Inspect ALGORA</span>
              <ArrowRight size={14} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <div>
              <UsersThree size={22} weight="regular" className="text-white" aria-hidden="true" />
              <h3 className="heading-5 mt-3 text-white">Team Leadership</h3>
              <p className="body-6 mt-2 text-[#A3A3A3]">
                Led cross functional engineering teams across national challenges, earning First Place at SimVerse 2025 and Special Recognition as Team Leader at Postathon 2025.
              </p>
            </div>
            <Link
              to="/achievements"
              className="button-sm inline-flex items-center gap-1 text-white hover:text-[#A3A3A3]"
            >
              <span>View milestones</span>
              <ArrowRight size={14} weight="regular" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
            <div>
              <Buildings size={22} weight="regular" className="text-[#3B82F6]" aria-hidden="true" />
              <h3 className="heading-5 mt-3 text-white">Research & Systems</h3>
              <p className="body-6 mt-2 text-[#A3A3A3]">
                Investigating remote sensing semantic segmentation with EADF-Net on LoveDA, multimodal medical diagnostics, and full stack embedded instrumentation.
              </p>
            </div>
            <Link
              to="/research"
              className="button-sm inline-flex items-center gap-1 text-[#3B82F6] hover:text-white"
            >
              <span>Explore research</span>
              <ArrowRight size={14} weight="regular" aria-hidden="true" />
            </Link>
          </div>
        </PageReveal>

        {/* Technical Arsenal */}
        <TechnicalArsenal />
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowUpRight, FileText, Flask, ShieldCheck } from "@phosphor-icons/react";
import { PageReveal } from "@/components/layout/PageReveal";
import { EadfMetricsChart } from "@/components/portfolio/ArchitectureDiagram";
import {
  PATENT_SLOTS,
  RESEARCH_TRACKS,
  getProjectBySlug,
} from "@/data/portfolio";

export function ResearchPage() {
  const eadfNet = getProjectBySlug("eadf-net");

  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 sm:px-6">
        <header className="max-w-3xl">
          <div className="mb-3 flex items-center gap-2">
            <Flask size={18} weight="regular" className="text-[#3B82F6]" aria-hidden="true" />
            <span className="caption-4 font-mono uppercase tracking-widest text-[#3B82F6]">
              Research & Intellectual Property
            </span>
          </div>
          <h1 className="heading-3 sm:heading-1 hero-text-gradient">
            Computer vision, clinical AI, and biological hardware engineering.
          </h1>
          <p className="body-3 mt-4 text-[#A3A3A3]">
            Investigations spanning LoveDA remote sensing semantic segmentation, MedSAM multimodal clinical diagnostics, and microalgae photobioreactor engineering.
          </p>
        </header>

        {/* EADF-Net Metrics */}
        {eadfNet?.metrics ? (
          <PageReveal>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="heading-4 text-white">EADF-Net on LoveDA</h2>
              <Link
                to="/projects/eadf-net"
                className="button-sm inline-flex items-center gap-1 text-[#3B82F6] hover:text-white"
              >
                <span>Full architecture breakdown</span>
                <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
              </Link>
            </div>
            <EadfMetricsChart metrics={eadfNet.metrics} />
          </PageReveal>
        ) : null}

        {/* Active Research Tracks */}
        <PageReveal>
          <h2 className="heading-4 mb-6 text-white">Active Research Directions</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {RESEARCH_TRACKS.map((track) => (
              <Link
                key={track.id}
                to={`/projects/${track.projectSlug}`}
                className="interactive-press group flex flex-col justify-between gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6 transition-colors duration-300 hover:border-[#313131] hover:bg-[#1F1F1F]"
              >
                <div>
                  <span className="caption-5 font-mono uppercase tracking-wider text-[#3B82F6]">
                    {track.domain}
                  </span>
                  <h3 className="heading-5 mt-2 text-white">{track.title}</h3>
                  <p className="body-6 mt-3 text-[#A3A3A3]">{track.summary}</p>
                </div>
                <span className="button-sm inline-flex items-center gap-1 text-white">
                  <span>Inspect project</span>
                  <ArrowUpRight size={16} weight="regular" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </PageReveal>

        {/* Publication & Checkpoint Placeholder Block */}
        <PageReveal className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
          <div className="mb-4 flex items-center gap-3">
            <FileText size={20} weight="regular" className="text-white" aria-hidden="true" />
            <h2 className="heading-5 text-white">Manuscript & Checkpoint Metadata</h2>
          </div>
          <p className="body-6 mb-4 text-[#A3A3A3]">
            Verified publication titles, conference venues, DOIs, and public checkpoint links are maintained in structured slots below without speculative citations.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
              <span className="caption-5 font-mono text-[#A3A3A3]">Publication Venue</span>
              <p className="title-4 mt-1 text-white">{"{{Venue / Journal Pending Entry}}"}</p>
            </div>
            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
              <span className="caption-5 font-mono text-[#A3A3A3]">DOI / Preprint</span>
              <p className="title-4 mt-1 text-white">{"{{DOI / Preprint Link Pending Entry}}"}</p>
            </div>
            <div className="rounded-xl border border-[#272727] bg-[#1F1F1F] p-4">
              <span className="caption-5 font-mono text-[#A3A3A3]">Weights Checkpoint</span>
              <p className="title-4 mt-1 text-white">{"{{EADF-Net Checkpoint URL Pending}}"}</p>
            </div>
          </div>
        </PageReveal>

        {/* Patent & Intellectual Property Section (Zero invented filing numbers/grants) */}
        <PageReveal className="rounded-2xl border border-[#272727] bg-[#181818] p-6">
          <div className="mb-4 flex items-center gap-3">
            <ShieldCheck size={22} weight="regular" className="text-[#F59E0B]" aria-hidden="true" />
            <div>
              <span className="caption-5 font-mono uppercase tracking-wider text-[#F59E0B]">
                Intellectual Property
              </span>
              <h2 className="heading-5 text-white">Patent Filings</h2>
            </div>
          </div>
          <p className="body-6 mb-6 max-w-3xl text-[#A3A3A3]">
            Patent applications have been filed for hardware prototypes. Official patent titles, application numbers, filing dates, and grant statuses are kept strictly as verified placeholders until official registry records are inserted.
          </p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {PATENT_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col gap-3 rounded-xl border border-[#272727] bg-[#1F1F1F] p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="caption-4 font-mono text-[#F59E0B]">
                    {slot.prototypeArea}
                  </span>
                  <span className="caption-5 rounded-md border border-[#272727] bg-[#181818] px-2 py-1 text-[#A3A3A3]">
                    Application Filed
                  </span>
                </div>
                <p className="title-3 text-white">{slot.titlePlaceholder}</p>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="caption-5 block text-[#A3A3A3]">Application Number</span>
                    <span className="caption-4 font-mono text-[#D4D4D8]">
                      {slot.applicationNumberPlaceholder}
                    </span>
                  </div>
                  <div>
                    <span className="caption-5 block text-[#A3A3A3]">Filing Date</span>
                    <span className="caption-4 font-mono text-[#D4D4D8]">
                      {slot.filingDatePlaceholder}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </PageReveal>
      </div>
    </div>
  );
}

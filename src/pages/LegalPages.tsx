import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "@phosphor-icons/react";

export function PrivacyPage() {
  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 sm:px-6">
        <Link
          to="/"
          className="interactive-press caption-3 inline-flex min-h-10 w-fit items-center gap-2 rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-[#A3A3A3] hover:text-white"
        >
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          <span>Return Home</span>
        </Link>

        <h1 className="heading-3 sm:heading-2 text-white">Privacy Policy</h1>
        <div className="flex flex-col gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
          <p className="body-3 text-[#D4D4D8]">
            This portfolio is a static client side web presentation for Gaddam Harieswar Reddy. It does not set advertising cookies or run hidden cross site behavioral trackers.
          </p>
          <p className="body-6 text-[#A3A3A3]">
            Contact form inputs are validated directly inside your browser and are not transmitted to third party analytics vendors without explicit configuration.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage() {
  return (
    <div id="main-content" className="min-h-dvh bg-[#000000] pb-24 pt-28 text-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 sm:px-6">
        <Link
          to="/"
          className="interactive-press caption-3 inline-flex min-h-10 w-fit items-center gap-2 rounded-xl border border-[#272727] bg-[#181818] px-3 py-2 text-[#A3A3A3] hover:text-white"
        >
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          <span>Return Home</span>
        </Link>

        <h1 className="heading-3 sm:heading-2 text-white">Terms of Use</h1>
        <div className="flex flex-col gap-4 rounded-2xl border border-[#272727] bg-[#181818] p-6">
          <p className="body-3 text-[#D4D4D8]">
            Project summaries, architectural schematics, and research notes represent engineering work by Gaddam Harieswar Reddy and respective project co founders or teammates.
          </p>
          <p className="body-6 text-[#A3A3A3]">
            Planned features (such as in the Agentic Embedded IDE roadmap) and placeholder artifacts are clearly designated and do not constitute commercial performance guarantees.
          </p>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div
      id="main-content"
      className="flex min-h-dvh items-center justify-center bg-[#000000] px-4 pb-24 pt-28 text-white sm:px-6"
    >
      <div className="flex max-w-lg flex-col items-center gap-6 rounded-2xl border border-[#272727] bg-[#181818] p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#272727] bg-[#1F1F1F]">
          <Compass size={28} weight="regular" className="text-[#F59E0B]" aria-hidden="true" />
        </div>
        <div>
          <span className="caption-4 font-mono uppercase tracking-widest text-[#A3A3A3]">
            Error 404
          </span>
          <h1 className="heading-3 mt-2 text-white">Uncharted coordinates</h1>
          <p className="body-6 mt-3 text-[#A3A3A3]">
            The requested destination does not exist inside this portfolio. Return to the main surface or jump straight into either engineering universe.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 py-2 text-black hover:bg-white/90"
          >
            <span>Return Home</span>
          </Link>
          <Link
            to="/hardware"
            className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-4 py-2 text-white hover:bg-[#272727]"
          >
            <span>Hardware</span>
          </Link>
          <Link
            to="/software"
            className="interactive-press button-md inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#272727] bg-[#1F1F1F] px-4 py-2 text-white hover:bg-[#272727]"
          >
            <span>Software</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

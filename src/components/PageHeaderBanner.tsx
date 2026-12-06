import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderBannerProps {
  badge: string;
  titlePrefix: string;
  titleAccent: string;
  description: string;
  metaText?: string;
}

export default function PageHeaderBanner({
  badge,
  titlePrefix,
  titleAccent,
  description,
  metaText,
}: PageHeaderBannerProps) {
  return (
    <section className="relative bg-slate-950 text-white py-14 sm:py-20 overflow-hidden border-b border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-600/20 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-300 hover:text-orange-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 px-3.5 py-1.5 rounded-full text-orange-400 text-xs sm:text-sm font-semibold">
            <span>{badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {titlePrefix}{" "}
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              {titleAccent}
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
            {description}
          </p>

          {metaText && (
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              {metaText}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

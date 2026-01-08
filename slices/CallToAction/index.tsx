import { FC } from "react";
import { Content, KeyTextField, RichTextField, asText } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";

/**
 * Props for `Cta`.
 */
export type CtaProps = SliceComponentProps<Content.CtaSlice>;

/**
 * Type guard to check if a field is a RichTextField
 */
function isRichTextField(field: unknown): field is RichTextField {
  return Array.isArray(field) && field.length > 0 &&
         typeof field[0] === 'object' && field[0] !== null && 'type' in field[0];
}

/**
 * Helper to safely extract text from Prismic fields
 */
function getTextValue(field: KeyTextField | RichTextField | unknown): string {
  if (typeof field === 'string') {
    return field;
  }
  if (isRichTextField(field)) {
    return asText(field) || '';
  }
  return '';
}

/**
 * Component for "Cta" Slices.
 */
const Cta: FC<CtaProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
    >
      {/* Animated background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.08),rgba(255,255,255,0))]" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="relative rounded-3xl overflow-hidden border border-white/10 backdrop-blur-sm bg-gradient-to-br from-white/5 to-white/[0.02] shadow-2xl">
          {/* Glow effect */}
          <div className="absolute -inset-[1px] bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-3xl opacity-20 blur-xl" />

          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center space-y-8">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-purple-100">
                {getTextValue(slice.primary.heading)}
              </span>
            </h2>

            {/* Description */}
            {slice.primary.description && (
              <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
                {getTextValue(slice.primary.description)}
              </p>
            )}

            {/* CTA Button */}
            <div className="flex justify-center pt-4">
              <PrismicNextLink
                field={slice.primary.button_link}
                className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg font-semibold rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(59,130,246,0.6)] hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">{getTextValue(slice.primary.button_label)}</span>
                <svg
                  className="relative z-10 w-6 h-6 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </PrismicNextLink>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;

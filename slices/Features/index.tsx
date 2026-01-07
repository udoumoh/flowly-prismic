import { FC } from "react";
import { Content, asText, RichTextField, KeyTextField } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import {PrismicNextImage} from "@prismicio/next";

/**
 * Props for `Features`.
 */
export type FeaturesProps = SliceComponentProps<Content.FeaturesSlice>;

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
 * Component for "Features" Slices.
 */
const Features: FC<FeaturesProps> = ({ slice }) => {
  return (
    <section id="features" className="relative py-32 px-6 bg-slate-950 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.08),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(139,92,246,0.08),rgba(255,255,255,0))]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
            <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
            </svg>
            <span className="text-sm font-medium text-blue-300">Features</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
            Everything you need
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Powerful features designed to help you succeed
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {slice.primary.features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card glow effect */}
              <div className="absolute -inset-px bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />

              {/* Card content */}
              <div className="relative h-full p-8 bg-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-slate-900/80 transition-all duration-300">
                {/* Icon container */}
                <div className="mb-6 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-xl blur-lg" />
                  <div className="relative w-14 h-14 flex items-center justify-center bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-xl border border-white/10">
                    <PrismicNextImage
                      field={feature.icon}
                      alt=""
                      className="w-7 h-7 object-contain brightness-0 invert"
                    />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-indigo-400 transition-all duration-300">
                  {getTextValue(feature.feature_title)}
                </h3>

                <p className="text-gray-400 leading-relaxed font-light">
                  {getTextValue(feature.feature_description)}
                </p>

                {/* Arrow indicator */}
                <div className="mt-6 flex items-center gap-2 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-sm font-medium">Learn more</span>
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

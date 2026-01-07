import { FC } from "react";
import { Content, asText, RichTextField, KeyTextField} from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicNextImage } from "@prismicio/next";

/**
 * Props for `Hero`.
 */
export type HeroProps = SliceComponentProps<Content.HeroSlice>;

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
 * Component for "Hero" Slices.
 */
const Hero: FC<HeroProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
    >
      {/* Animated background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.15),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.1),rgba(255,255,255,0))]" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <div className="relative max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div className="space-y-8 z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-sm font-medium text-blue-300">Latest Technology</span>
          </div>

          {/* Heading */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-400">
              {getTextValue(slice.primary.heading)}
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-xl font-light">
            {getTextValue(slice.primary.subheading)}
          </p>

          {/* CTA Button */}
          <div className="flex flex-wrap gap-4 pt-4">
            <PrismicNextLink
              field={slice.primary.cta_link}
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:scale-105"
            >
              <span className="relative z-10">{getTextValue(slice.primary.cta_text)}</span>
              <svg
                className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </PrismicNextLink>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-8 border-t border-white/10">
            <div>
              <div className="text-3xl font-bold text-white">{slice.primary.uptime}%</div>
              <div className="text-sm text-gray-400 mt-1">Uptime</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">{slice.primary.number_of_users}k+</div>
              <div className="text-sm text-gray-400 mt-1">Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">{slice.primary.support_hours}</div>
              <div className="text-sm text-gray-400 mt-1">Support</div>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="relative group">
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
          <div className="relative rounded-3xl overflow-hidden border border-white/10 backdrop-blur-sm bg-white/5 shadow-2xl">
            <PrismicNextImage
              field={slice.primary.hero_image}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

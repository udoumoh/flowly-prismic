"use client";

import { FC, useState, useEffect } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps} from "@prismicio/react";
import { PrismicNextLink } from "@prismicio/next";
import { PrismicNextImage } from "@prismicio/next";

/**
 * Props for `Header`.
 */
export type HeaderProps = SliceComponentProps<Content.HeaderSlice>;

/**
 * Component for "Header" Slices.
 */
const Header: FC<HeaderProps> = ({ slice }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <header
        data-slice-type={slice.slice_type}
        data-slice-variation={slice.variation}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        {/* Subtle gradient glow */}
        <div className="absolute inset-0 bg-linear-to-r from-blue-500/5 via-transparent to-indigo-500/5 pointer-events-none" />

        <nav className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 z-10">
              <PrismicNextLink href="/" className="block group">
                {slice.primary.logo.url && (
                  <div className="relative">
                    <div className="absolute -inset-2 bg-linear-to-r from-blue-500 to-indigo-500 rounded-lg opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                    <PrismicNextImage
                      field={slice.primary.logo}
                      className="relative h-10 sm:h-12 w-auto transition-transform duration-300 group-hover:scale-105"
                      alt=""
                    />
                  </div>
                )}
              </PrismicNextLink>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex md:items-center md:gap-1 lg:gap-2">
              {slice.primary.links.map((link, index) => (
                <PrismicNextLink
                  key={index}
                  field={link.url}
                  className="group relative px-4 py-2 text-sm lg:text-base font-medium text-gray-300 hover:text-white transition-all duration-300"
                >
                  <span className="relative z-10">{link.label}</span>

                  {/* Hover background effect */}
                  <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 to-indigo-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-lg transition-colors duration-300" />

                  {/* Animated underline */}
                  <span className="absolute left-1/2 bottom-0 w-0 h-0.5 bg-linear-to-r from-blue-500 to-indigo-500 transition-all duration-300 group-hover:w-3/4 group-hover:left-[12.5%]" />
                </PrismicNextLink>
              ))}

              {/* CTA Button */}
              <div className="ml-4 lg:ml-6">
                <button className="group relative px-6 py-2.5 bg-linear-to-r from-blue-600 to-indigo-600 text-white text-sm font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:scale-105">
                  <span className="relative z-10">Get Started</span>
                  <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="md:hidden relative inline-flex items-center justify-center p-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 group"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 to-indigo-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <svg
                className="relative h-6 w-6 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
              isMobileMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="py-4 space-y-2 border-t border-white/10 mt-2">
              {slice.primary.links.map((link, index) => (
                <PrismicNextLink
                  key={index}
                  field={link.url}
                  className="group relative block px-4 py-3 text-base font-medium text-gray-300 hover:text-white rounded-lg transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="relative z-10">{link.label}</span>
                  <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 to-indigo-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-lg transition-colors duration-300" />
                </PrismicNextLink>
              ))}

              {/* Mobile CTA Button */}
              <button className="w-full group relative mt-4 px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white text-base font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                <span className="relative z-10">Get Started</span>
                <div className="absolute inset-0 bg-linear-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-20" />
    </>
  );
};

export default Header;

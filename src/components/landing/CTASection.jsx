import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChefHat, HandHeart, ArrowRight } from 'lucide-react';
import { ROUTES } from '../../constants/routes';

/**
 * Full-width dark forest-green CTA banner with community food-rescue photography.
 */
export function CTASection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden bg-[#052E16] py-20 text-white sm:py-24"
    >
      <img
        src="/images/community-kitchen-cta.jpg"
        alt="Indian volunteers loading insulated food rescue containers at golden hour"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#052E16]/95 via-[#052E16]/85 to-[#166534]/80"
      />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <h2
            id="final-cta-heading"
            className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            Together, We Can Make Every Meal Matter.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-100/90 sm:text-lg">
            Join a growing mission to reduce food waste and make surplus food
            accessible to communities in need.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to={`${ROUTES.LOGIN}?role=kitchen`}
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#10B981] px-7 py-3.5 font-heading text-sm font-bold text-[#052E16] shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:text-base"
            >
              <ChefHat className="h-5 w-5" aria-hidden="true" />
              <span>Join as a Kitchen</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to={`${ROUTES.LOGIN}?role=ngo`}
              className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/30 bg-white/10 px-7 py-3.5 font-heading text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] sm:w-auto sm:text-base"
            >
              <HandHeart className="h-5 w-5 text-emerald-300" aria-hidden="true" />
              <span>Join as an NGO</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

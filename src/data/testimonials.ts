import type { Testimonial } from "./types";

/**
 * Verified customer testimonials.
 *
 * The original project contains NO genuine testimonials (its seed deliberately
 * adds none). This list is therefore empty and the testimonials section is
 * hidden on the site.
 *
 * To add one: get the customer's permission, then add an entry with
 * `verified: true`. Never add ratings or reviews that were not given.
 */
export const TESTIMONIALS: Testimonial[] = [];

export const verifiedTestimonials = () => TESTIMONIALS.filter((t) => t.verified);

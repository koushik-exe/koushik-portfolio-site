import type { Metadata } from "next";

import { TestimonialsWorkspace } from "@/components/admin/testimonials-workspace";
import { getAdminTestimonials } from "@/lib/data/admin";

export const metadata: Metadata = {
  title: "Testimonials | Admin",
  robots: { index: false, follow: false },
};

export default async function AdminTestimonialsPage() {
  const testimonials = await getAdminTestimonials();

  return (
    <div className="mx-auto w-full max-w-content">
      <TestimonialsWorkspace
        testimonials={testimonials.map((testimonial) => ({
          id: testimonial.id,
          quote: testimonial.quote,
          name: testimonial.name,
          consent: testimonial.consent,
          published: testimonial.published,
          createdAt: testimonial.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}

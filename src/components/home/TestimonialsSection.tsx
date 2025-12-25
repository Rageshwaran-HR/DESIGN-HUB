import { Star } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Aarav, UKG',
    content: 'Think Rite has been transformative for my son. The teachers are incredibly dedicated and the learning environment is perfect for young children.',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Parent of Ananya, LKG',
    content: 'The attention to safety and the quality of education at Think Rite is unmatched. My daughter looks forward to school every day!',
    rating: 5,
  },
  {
    name: 'Meera Patel',
    role: 'Parent of Arjun, Nursery',
    content: 'We were amazed at how quickly Arjun developed his social skills and confidence. The holistic approach to learning is exactly what we wanted.',
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-highlight-light text-highlight-foreground text-sm font-medium mb-4">
              Testimonials
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              What{' '}
              <span className="gradient-text-warm">Parents Say</span>{' '}
              About Us
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from families who have entrusted us with their children's early education journey.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.name} delay={index * 150}>
              <div className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-large transition-all duration-500 card-hover border border-border/50 h-full flex flex-col">
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-highlight fill-current" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground flex-1 mb-6 italic">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-light flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

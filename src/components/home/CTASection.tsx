import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Calendar } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const CTASection = () => {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-40 h-40 bg-primary-foreground/10 blob" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary-foreground/10 blob-alt" />
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-primary-foreground/5 rounded-full" />
      </div>

      <div className="container-custom relative z-10">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Give Your Child the{' '}
              <span className="text-highlight">Best Start?</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-10">
              Join our family of happy learners. Schedule a visit today and discover the Think Rite difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/admissions">
                <Button
                  variant="highlight"
                  size="xl"
                  className="group w-full sm:w-auto"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book a Campus Visit
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="tel:+1234567890">
                <Button
                  variant="hero-outline"
                  size="xl"
                  className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call Us Now
                </Button>
              </a>
            </div>

            <p className="text-primary-foreground/60 text-sm mt-8">
              Admissions open for 2025-26. Limited seats available.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;

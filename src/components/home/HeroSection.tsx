import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Star, Shield, Heart } from 'lucide-react';
import heroImage from '@/assets/hero-children.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen hero-gradient overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/20 blob float" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent/30 blob-alt float-delayed" />
        <div className="absolute bottom-40 left-1/4 w-20 h-20 bg-highlight/30 rounded-full float" />
        <div className="absolute bottom-20 right-1/3 w-16 h-16 bg-secondary/40 blob float-delayed" />
      </div>

      <div className="container-custom pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="relative z-10 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-fade-in-down">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm font-medium">Rated #1 Preschool in the City</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight mb-6 animate-fade-in-up">
              Where Young Minds{' '}
              <span className="gradient-text">Learn to Think</span>{' '}
              <span className="text-accent">Right</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0 animate-fade-in-up delay-200">
              Nurturing curiosity, creativity, and confidence in children aged 2-8 through innovative, play-based learning in a safe and caring environment.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-fade-in-up delay-300">
              <Link to="/admissions">
                <Button variant="hero" size="lg" className="group">
                  Enquire Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="group">
                  <Play className="w-5 h-5 mr-1" />
                  Take a Virtual Tour
                </Button>
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 animate-fade-in-up delay-400">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <span>Safe & Secure</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center">
                  <Heart className="w-5 h-5 text-accent" />
                </div>
                <span>500+ Happy Families</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-highlight-light flex items-center justify-center">
                  <Star className="w-5 h-5 text-highlight-foreground" />
                </div>
                <span>15+ Years Excellence</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-scale-in delay-200">
            <div className="relative rounded-3xl overflow-hidden shadow-large">
              <img
                src={heroImage}
                alt="Happy children learning at Think Rite Preschool"
                className="w-full h-auto object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl p-4 shadow-large animate-float hidden sm:block">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center"
                    >
                      <span className="text-xs font-medium text-primary">👦</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">200+ Students</p>
                  <p className="text-xs text-muted-foreground">Enrolled this year</p>
                </div>
              </div>
            </div>

            {/* Rating Card */}
            <div className="absolute -top-4 -right-4 bg-card rounded-2xl p-4 shadow-large animate-float-slow hidden sm:block">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 text-highlight fill-current" />
                  ))}
                </div>
                <span className="text-sm font-semibold text-foreground">4.9</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Parent Reviews</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Brain, Heart, Shield, Users, Lightbulb, Target, ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const features = [
  {
    icon: Brain,
    title: 'Research-Based Curriculum',
    description: 'Our teaching methods are backed by the latest in child development research.',
  },
  {
    icon: Heart,
    title: 'Caring Environment',
    description: 'Every child is valued, supported, and encouraged to reach their full potential.',
  },
  {
    icon: Shield,
    title: 'Safety First',
    description: 'CCTV monitoring, trained staff, and secure premises ensure your child\'s safety.',
  },
  {
    icon: Users,
    title: 'Low Student-Teacher Ratio',
    description: 'Small class sizes ensure personalized attention for every child.',
  },
  {
    icon: Lightbulb,
    title: 'Innovative Learning',
    description: 'Smart classrooms and hands-on activities make learning exciting.',
  },
  {
    icon: Target,
    title: 'Holistic Development',
    description: 'We focus on cognitive, emotional, social, and physical growth.',
  },
];

const WhyUsSection = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div>
            <ScrollReveal>
              <span className="inline-block px-4 py-2 rounded-full bg-primary-light text-primary text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Building Strong{' '}
                <span className="gradient-text">Foundations</span>{' '}
                for Tomorrow
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                At Think Rite, we believe every child deserves the best start in life. Our unique approach combines modern educational practices with timeless values.
              </p>
            </ScrollReveal>

            <div className="space-y-4 mb-8">
              {features.slice(0, 3).map((feature, index) => (
                <ScrollReveal key={feature.title} delay={index * 100}>
                  <div className="flex items-start gap-4 p-4 rounded-2xl bg-card hover:shadow-medium transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-foreground mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal>
              <Link to="/why-think-rite">
                <Button variant="hero" size="lg">
                  Discover More
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
            </ScrollReveal>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.slice(3).map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 100}>
                <div className="bg-card rounded-3xl p-6 shadow-soft hover:shadow-large transition-all duration-500 card-hover border border-border/50 h-full">
                  <div className="w-14 h-14 rounded-2xl bg-accent-light flex items-center justify-center mb-4">
                    <feature.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}

            {/* Stats Card */}
            <ScrollReveal delay={300}>
              <div className="bg-primary rounded-3xl p-6 text-primary-foreground col-span-full sm:col-span-1 h-full flex flex-col justify-center">
                <div className="text-5xl font-display font-bold mb-2">15+</div>
                <p className="text-primary-foreground/80">Years of Excellence in Early Education</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;

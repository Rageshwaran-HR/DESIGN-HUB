import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Brain, Heart, Shield, Users, Lightbulb, Target, Award, Globe, BookOpen, Palette } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const approaches = [
  {
    icon: Brain,
    title: 'Research-Based Curriculum',
    description: 'Our teaching methods are backed by the latest research in child development and early education neuroscience.',
  },
  {
    icon: Heart,
    title: 'Emotional Intelligence',
    description: 'We focus on developing emotional awareness, empathy, and social skills alongside academics.',
  },
  {
    icon: Lightbulb,
    title: 'Inquiry-Based Learning',
    description: 'Children learn by asking questions, exploring, and discovering answers through hands-on experiences.',
  },
  {
    icon: Palette,
    title: 'Creative Expression',
    description: 'Art, music, drama, and movement are integrated into daily learning to foster creativity.',
  },
  {
    icon: Globe,
    title: 'Global Perspective',
    description: 'We celebrate diversity and teach children about different cultures and the world around them.',
  },
  {
    icon: BookOpen,
    title: 'Multilingual Education',
    description: 'English, Hindi, and regional language instruction to build strong communication skills.',
  },
];

const safetyFeatures = [
  'CCTV surveillance in all areas',
  'Trained security personnel',
  'Secure entry/exit with biometric access',
  'Fire safety equipment and drills',
  'First aid trained staff',
  'Sanitized and hygienic environment',
  'Child-safe furniture and equipment',
  'Regular health check-ups',
];

const WhyThinkRite = () => {
  return (
    <>
      <Helmet>
        <title>Why Think Rite | Our Teaching Approach & Safety Standards</title>
        <meta
          name="description"
          content="Discover what makes Think Rite Preschool unique. Our research-based curriculum, safety-first approach, and focus on holistic child development."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 hero-gradient">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Why Think Rite
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  The <span className="gradient-text">Think Rite</span> Difference
                </h1>
                <p className="text-lg text-muted-foreground">
                  We combine innovative teaching methods, a safe environment, and a passionate team to provide the best early education experience.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Teaching Approach */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="inline-block px-4 py-2 rounded-full bg-accent-light text-accent-foreground text-sm font-medium mb-4">
                  Our Approach
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Innovative Teaching Methods
                </h2>
                <p className="text-lg text-muted-foreground">
                  Our curriculum integrates the best practices from Montessori, Reggio Emilia, and modern educational research.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {approaches.map((approach, index) => (
                <ScrollReveal key={approach.title} delay={index * 100}>
                  <div className="bg-card rounded-3xl p-8 shadow-soft hover:shadow-large transition-all duration-500 card-hover border border-border/50 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mb-6">
                      <approach.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                      {approach.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {approach.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Safety Section */}
        <section className="section-padding bg-muted/50">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <ScrollReveal>
                  <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center mb-6">
                    <Shield className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                    Safety is Our <span className="gradient-text">Top Priority</span>
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    Your child's safety and well-being are at the heart of everything we do. We've implemented comprehensive safety measures to ensure a secure learning environment.
                  </p>
                </ScrollReveal>

                <div className="grid sm:grid-cols-2 gap-4">
                  {safetyFeatures.map((feature, index) => (
                    <ScrollReveal key={feature} delay={index * 50}>
                      <div className="flex items-center gap-3 p-3 rounded-xl bg-card shadow-soft">
                        <div className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center shrink-0">
                          <Shield className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              <ScrollReveal delay={200}>
                <div className="bg-primary rounded-3xl p-8 lg:p-12">
                  <h3 className="font-display text-2xl font-bold text-primary-foreground mb-6">
                    Our Safety Commitment
                  </h3>
                  <ul className="space-y-4 text-primary-foreground/90">
                    <li className="flex items-start gap-3">
                      <Award className="w-5 h-5 shrink-0 mt-1" />
                      <span>All staff undergo thorough background checks and child safety training</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Users className="w-5 h-5 shrink-0 mt-1" />
                      <span>Low student-teacher ratio ensures constant supervision</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Target className="w-5 h-5 shrink-0 mt-1" />
                      <span>Daily sanitization and hygiene protocols strictly followed</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Heart className="w-5 h-5 shrink-0 mt-1" />
                      <span>Parents receive real-time updates through our communication app</span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-accent">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-accent-foreground mb-6">
                  Experience the Think Rite Difference
                </h2>
                <p className="text-xl text-accent-foreground/80 mb-8">
                  Schedule a campus visit to see our facilities, meet our teachers, and learn more about our programs.
                </p>
                <Link to="/contact">
                  <Button variant="default" size="lg" className="bg-foreground text-background hover:bg-foreground/90">
                    Book a Campus Visit
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </>
  );
};

export default WhyThinkRite;

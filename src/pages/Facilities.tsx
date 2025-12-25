import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Monitor, Shield, Palette, Trees, Utensils, Stethoscope, BookOpen, Bus } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import classroomImage from '@/assets/classroom.jpg';
import outdoorImage from '@/assets/outdoor-play.jpg';

const facilities = [
  {
    icon: Monitor,
    title: 'Smart Classrooms',
    description: 'Interactive whiteboards, projectors, and age-appropriate technology to make learning engaging and modern.',
  },
  {
    icon: Trees,
    title: 'Outdoor Play Area',
    description: 'Safe, spacious playground with age-appropriate equipment for physical development and fun.',
  },
  {
    icon: Palette,
    title: 'Art & Music Room',
    description: 'Dedicated spaces for creative expression through painting, crafts, music, and performing arts.',
  },
  {
    icon: BookOpen,
    title: 'Library',
    description: 'Child-friendly library with a rich collection of picture books, story books, and educational resources.',
  },
  {
    icon: Utensils,
    title: 'Cafeteria',
    description: 'Hygienic kitchen serving nutritious, balanced meals and snacks prepared under strict quality standards.',
  },
  {
    icon: Stethoscope,
    title: 'Medical Room',
    description: 'Fully equipped medical room with trained first-aid staff and regular health check-ups.',
  },
  {
    icon: Shield,
    title: 'Security Systems',
    description: 'CCTV surveillance, biometric access, trained security personnel, and secure pick-up/drop-off zones.',
  },
  {
    icon: Bus,
    title: 'Transport',
    description: 'Safe, GPS-tracked school buses with trained attendants covering major routes in the city.',
  },
];

const Facilities = () => {
  return (
    <>
      <Helmet>
        <title>Facilities | Think Rite Preschool - Smart Classrooms & Safe Environment</title>
        <meta
          name="description"
          content="Explore Think Rite Preschool's world-class facilities including smart classrooms, safe playgrounds, art rooms, library, and more."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 hero-gradient">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Our Facilities
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  World-Class{' '}
                  <span className="gradient-text">Learning Spaces</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Purpose-built facilities designed to inspire curiosity, ensure safety, and support holistic development.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Featured Images */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <ScrollReveal>
                <div className="relative rounded-3xl overflow-hidden shadow-large group">
                  <img
                    src={classroomImage}
                    alt="Modern smart classroom at Think Rite"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="font-display text-2xl font-bold text-background">Smart Classrooms</h3>
                    <p className="text-background/80">Technology-enhanced learning spaces</p>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={150}>
                <div className="relative rounded-3xl overflow-hidden shadow-large group">
                  <img
                    src={outdoorImage}
                    alt="Children playing in safe outdoor area"
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-6 left-6">
                    <h3 className="font-display text-2xl font-bold text-background">Outdoor Playground</h3>
                    <p className="text-background/80">Safe spaces for active play</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Facilities Grid */}
        <section className="section-padding bg-muted/50">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Everything Your Child Needs
                </h2>
                <p className="text-lg text-muted-foreground">
                  Our campus is thoughtfully designed to provide the best environment for learning, playing, and growing.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {facilities.map((facility, index) => (
                <ScrollReveal key={facility.title} delay={index * 75}>
                  <div className="bg-card rounded-3xl p-6 shadow-soft hover:shadow-large transition-all duration-500 card-hover border border-border/50 h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mb-4">
                      <facility.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {facility.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {facility.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-primary">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mb-6">
                  See Our Facilities in Person
                </h2>
                <p className="text-xl text-primary-foreground/80 mb-8">
                  Schedule a campus tour to experience our world-class facilities firsthand.
                </p>
                <Link to="/contact">
                  <Button variant="highlight" size="lg">
                    Book a Campus Tour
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

export default Facilities;

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Baby, BookOpen, GraduationCap, Sparkles, Users } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const programs = [
  {
    icon: Baby,
    name: 'Playgroup',
    age: '2-3 years',
    description: 'A gentle introduction to learning through sensory play and social interaction.',
    color: 'primary',
    bgClass: 'bg-primary-light',
    iconClass: 'text-primary',
  },
  {
    icon: Sparkles,
    name: 'Nursery',
    age: '3-4 years',
    description: 'Building foundational skills through creative activities and structured play.',
    color: 'accent',
    bgClass: 'bg-accent-light',
    iconClass: 'text-accent',
  },
  {
    icon: BookOpen,
    name: 'LKG',
    age: '4-5 years',
    description: 'Developing literacy and numeracy through engaging, interactive lessons.',
    color: 'secondary',
    bgClass: 'bg-secondary-light',
    iconClass: 'text-secondary-foreground',
  },
  {
    icon: Users,
    name: 'UKG',
    age: '5-6 years',
    description: 'Preparing for primary school with advanced learning and social skills.',
    color: 'highlight',
    bgClass: 'bg-highlight-light',
    iconClass: 'text-highlight-foreground',
  },
  {
    icon: GraduationCap,
    name: 'Primary',
    age: '6-8 years',
    description: 'Comprehensive primary education with focus on holistic development.',
    color: 'primary',
    bgClass: 'bg-primary-light',
    iconClass: 'text-primary',
  },
];

const ProgramsSection = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-accent-light text-accent-foreground text-sm font-medium mb-4">
              Our Programs
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Learning Journeys for{' '}
              <span className="gradient-text">Every Age</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Age-appropriate curriculum designed to nurture each child's unique potential through play-based learning and discovery.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {programs.map((program, index) => (
            <ScrollReveal key={program.name} delay={index * 100}>
              <div className="group bg-card rounded-3xl p-8 shadow-soft hover:shadow-large transition-all duration-500 card-hover border border-border/50">
                <div className={`w-16 h-16 rounded-2xl ${program.bgClass} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <program.icon className={`w-8 h-8 ${program.iconClass}`} />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {program.name}
                  </h3>
                  <span className={`px-3 py-1 rounded-full ${program.bgClass} text-xs font-medium`}>
                    {program.age}
                  </span>
                </div>
                <p className="text-muted-foreground mb-6">
                  {program.description}
                </p>
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center mt-12">
            <Link to="/programs">
              <Button variant="outline" size="lg">
                View All Programs
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProgramsSection;

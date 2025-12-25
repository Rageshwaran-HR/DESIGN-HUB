import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Baby, BookOpen, GraduationCap, Sparkles, Users, Clock, Calendar, CheckCircle } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const programs = [
  {
    icon: Baby,
    name: 'Playgroup',
    age: '2-3 years',
    timing: '9:00 AM - 12:00 PM',
    description: 'A gentle introduction to structured learning through sensory play, music, movement, and social interaction.',
    highlights: [
      'Sensory exploration activities',
      'Basic motor skill development',
      'Social interaction practice',
      'Music and movement sessions',
      'Story time and puppet shows',
    ],
    color: 'primary',
  },
  {
    icon: Sparkles,
    name: 'Nursery',
    age: '3-4 years',
    timing: '8:30 AM - 12:30 PM',
    description: 'Building foundational skills through creative activities, structured play, and early literacy introduction.',
    highlights: [
      'Pre-reading and pre-writing skills',
      'Number recognition (1-20)',
      'Art and craft activities',
      'Basic science exploration',
      'Physical education',
    ],
    color: 'accent',
  },
  {
    icon: BookOpen,
    name: 'LKG',
    age: '4-5 years',
    timing: '8:30 AM - 1:30 PM',
    description: 'Developing literacy and numeracy through engaging, interactive lessons and hands-on learning.',
    highlights: [
      'Phonics and early reading',
      'Basic addition and subtraction',
      'Environmental awareness',
      'Computer basics',
      'Language development',
    ],
    color: 'secondary',
  },
  {
    icon: Users,
    name: 'UKG',
    age: '5-6 years',
    timing: '8:30 AM - 2:00 PM',
    description: 'Preparing children for primary school with advanced learning concepts and social skills development.',
    highlights: [
      'Advanced reading and writing',
      'Mathematics concepts',
      'Science experiments',
      'Hindi and English language',
      'School readiness program',
    ],
    color: 'highlight',
  },
  {
    icon: GraduationCap,
    name: 'Primary (Grades 1-2)',
    age: '6-8 years',
    timing: '8:00 AM - 2:30 PM',
    description: 'Comprehensive primary education with focus on academic excellence and holistic development.',
    highlights: [
      'CBSE/State curriculum aligned',
      'English, Hindi, Mathematics',
      'EVS and General Knowledge',
      'Art, Music, and Sports',
      'Value education',
    ],
    color: 'primary',
  },
];

const Programs = () => {
  return (
    <>
      <Helmet>
        <title>Programs | Think Rite Preschool - Playgroup, Nursery, LKG, UKG, Primary</title>
        <meta
          name="description"
          content="Explore Think Rite's age-appropriate programs from Playgroup to Primary. Quality early education for children aged 2-8 years."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 hero-gradient">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Our Programs
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Learning Journeys for{' '}
                  <span className="gradient-text">Every Age</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Age-appropriate curriculum designed to nurture each child's unique potential through innovative, play-based learning and discovery.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Programs List */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="space-y-8">
              {programs.map((program, index) => (
                <ScrollReveal key={program.name} delay={index * 100}>
                  <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-soft hover:shadow-large transition-all duration-500 border border-border/50">
                    <div className="grid lg:grid-cols-3 gap-8 items-start">
                      {/* Left - Icon and Basic Info */}
                      <div>
                        <div className={`w-20 h-20 rounded-2xl bg-${program.color}-light flex items-center justify-center mb-6`}>
                          <program.icon className={`w-10 h-10 text-${program.color}`} />
                        </div>
                        <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-2">
                          {program.name}
                        </h2>
                        <div className="flex flex-wrap gap-3 mb-4">
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-muted text-sm">
                            <Calendar className="w-4 h-4" />
                            {program.age}
                          </span>
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-muted text-sm">
                            <Clock className="w-4 h-4" />
                            {program.timing}
                          </span>
                        </div>
                      </div>

                      {/* Middle - Description */}
                      <div>
                        <p className="text-muted-foreground mb-6">
                          {program.description}
                        </p>
                        <Link to="/admissions">
                          <Button variant="outline" className="group">
                            Enquire About This Program
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </Link>
                      </div>

                      {/* Right - Highlights */}
                      <div className="bg-muted/50 rounded-2xl p-6">
                        <h3 className="font-semibold text-foreground mb-4">Program Highlights</h3>
                        <ul className="space-y-3">
                          {program.highlights.map((highlight) => (
                            <li key={highlight} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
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
                  Not Sure Which Program is Right?
                </h2>
                <p className="text-xl text-primary-foreground/80 mb-8">
                  Schedule a visit and our admissions team will help you find the perfect program for your child.
                </p>
                <Link to="/contact">
                  <Button variant="highlight" size="lg">
                    Schedule a Visit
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

export default Programs;

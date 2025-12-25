import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Eye, Heart, Award, Users, BookOpen } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import heroImage from '@/assets/hero-children.jpg';

const values = [
  {
    icon: Heart,
    title: 'Compassion',
    description: 'We nurture every child with love, patience, and understanding.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for the highest standards in everything we do.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'We build strong partnerships with families and the community.',
  },
  {
    icon: BookOpen,
    title: 'Innovation',
    description: 'We embrace new ideas and methods in early education.',
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Think Rite Preschool</title>
        <meta
          name="description"
          content="Learn about Think Rite Preschool's vision, mission, and teaching philosophy. 15+ years of excellence in early childhood education."
        />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 hero-gradient relative overflow-hidden">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <ScrollReveal>
                  <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                    About Us
                  </span>
                  <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                    Shaping <span className="gradient-text">Future Leaders</span> Since 2009
                  </h1>
                  <p className="text-lg text-muted-foreground mb-8">
                    Think Rite Preschool was founded with a simple yet powerful vision: to create a nurturing environment where every child can discover their unique potential and develop a lifelong love for learning.
                  </p>
                  <Link to="/admissions">
                    <Button variant="hero" size="lg">
                      Join Our Family
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </Link>
                </ScrollReveal>
              </div>
              <ScrollReveal delay={200}>
                <div className="relative">
                  <img
                    src={heroImage}
                    alt="Children learning at Think Rite Preschool"
                    className="rounded-3xl shadow-large"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid md:grid-cols-2 gap-8">
              <ScrollReveal>
                <div className="bg-primary rounded-3xl p-8 lg:p-12 text-primary-foreground h-full">
                  <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mb-6">
                    <Eye className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold mb-4">Our Vision</h2>
                  <p className="text-primary-foreground/90 text-lg">
                    To be the leading early childhood education institution that inspires children to become confident, creative, and compassionate individuals who are prepared to thrive in a rapidly changing world.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={150}>
                <div className="bg-accent rounded-3xl p-8 lg:p-12 text-accent-foreground h-full">
                  <div className="w-16 h-16 rounded-2xl bg-accent-foreground/20 flex items-center justify-center mb-6">
                    <Target className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold mb-4">Our Mission</h2>
                  <p className="text-accent-foreground/90 text-lg">
                    To provide a safe, stimulating, and inclusive learning environment that nurtures each child's intellectual, emotional, social, and physical development through innovative, play-based education.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Teaching Philosophy */}
        <section className="section-padding bg-muted/50">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="inline-block px-4 py-2 rounded-full bg-highlight-light text-highlight-foreground text-sm font-medium mb-4">
                  Our Approach
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Teaching Philosophy
                </h2>
                <p className="text-lg text-muted-foreground">
                  At Think Rite, we believe that children learn best through exploration, play, and hands-on experiences. Our curriculum blends the best of multiple educational philosophies including Montessori, Reggio Emilia, and modern research-based practices.
                </p>
              </div>
            </ScrollReveal>

            {/* Values */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <ScrollReveal key={value.title} delay={index * 100}>
                  <div className="bg-card rounded-3xl p-6 shadow-soft hover:shadow-large transition-all duration-500 card-hover text-center h-full">
                    <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: '15+', label: 'Years of Excellence' },
                { number: '500+', label: 'Happy Families' },
                { number: '50+', label: 'Expert Teachers' },
                { number: '5000+', label: 'Alumni Students' },
              ].map((stat, index) => (
                <ScrollReveal key={stat.label} delay={index * 100}>
                  <div className="text-center">
                    <div className="font-display text-4xl lg:text-5xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default About;

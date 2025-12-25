import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import heroImage from '@/assets/hero-children.jpg';
import classroomImage from '@/assets/classroom.jpg';
import artImage from '@/assets/art-activity.jpg';
import outdoorImage from '@/assets/outdoor-play.jpg';

const galleryImages = [
  { src: heroImage, alt: 'Happy children learning together', category: 'Learning' },
  { src: classroomImage, alt: 'Modern smart classroom', category: 'Facilities' },
  { src: artImage, alt: 'Creative art activities', category: 'Activities' },
  { src: outdoorImage, alt: 'Outdoor play and fun', category: 'Outdoor' },
  { src: heroImage, alt: 'Group learning session', category: 'Learning' },
  { src: classroomImage, alt: 'Interactive classroom', category: 'Facilities' },
  { src: artImage, alt: 'Arts and crafts', category: 'Activities' },
  { src: outdoorImage, alt: 'Playground activities', category: 'Outdoor' },
  { src: heroImage, alt: 'Children at play', category: 'Activities' },
];

const Gallery = () => {
  return (
    <>
      <Helmet>
        <title>Gallery | Think Rite Preschool - Campus & Activities Photos</title>
        <meta
          name="description"
          content="View photos of Think Rite Preschool campus, classrooms, activities, and events. See our children learning and having fun."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 hero-gradient">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Gallery
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Moments of{' '}
                  <span className="gradient-text">Joy & Learning</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  A glimpse into the vibrant life at Think Rite Preschool. See our children explore, create, and grow.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
              {galleryImages.map((image, index) => (
                <ScrollReveal key={index} delay={index * 50}>
                  <div className={`group relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-medium ${
                    index % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                        index % 5 === 0 ? 'h-64 md:h-full' : 'h-48 lg:h-64'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium mb-2">
                        {image.category}
                      </span>
                      <p className="text-background text-sm">{image.alt}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-accent">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-accent-foreground mb-6">
                  Want to See More?
                </h2>
                <p className="text-xl text-accent-foreground/80 mb-8">
                  Visit our campus to experience the Think Rite environment in person.
                </p>
                <Link to="/contact">
                  <Button variant="default" size="lg" className="bg-foreground text-background hover:bg-foreground/90">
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

export default Gallery;

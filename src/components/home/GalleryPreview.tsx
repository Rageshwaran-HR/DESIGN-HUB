import ScrollReveal from '@/components/ScrollReveal';
import classroomImage from '@/assets/classroom.jpg';
import artImage from '@/assets/art-activity.jpg';
import outdoorImage from '@/assets/outdoor-play.jpg';

const galleryImages = [
  { src: classroomImage, alt: 'Modern smart classroom at Think Rite Preschool' },
  { src: artImage, alt: 'Creative art activities for children' },
  { src: outdoorImage, alt: 'Children playing in safe outdoor playground' },
];

const GalleryPreview = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-2 rounded-full bg-secondary-light text-secondary-foreground text-sm font-medium mb-4">
              Gallery
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              A Glimpse of{' '}
              <span className="gradient-text">Life at Think Rite</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="group relative rounded-3xl overflow-hidden shadow-medium card-hover aspect-square">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryPreview;

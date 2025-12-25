import { Helmet } from 'react-helmet-async';
import HeroSection from '@/components/home/HeroSection';
import ProgramsSection from '@/components/home/ProgramsSection';
import WhyUsSection from '@/components/home/WhyUsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import GalleryPreview from '@/components/home/GalleryPreview';
import CTASection from '@/components/home/CTASection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Think Rite Preschool | Where Young Minds Learn to Think Right</title>
        <meta
          name="description"
          content="Think Rite Preschool offers premium early education for children aged 2-8 years. Nurturing curiosity, creativity, and confidence through innovative play-based learning."
        />
        <meta name="keywords" content="preschool, kindergarten, early education, playgroup, nursery, LKG, UKG, primary school, child development" />
        <link rel="canonical" href="https://thinkrite.edu" />
      </Helmet>

      <main>
        <HeroSection />
        <ProgramsSection />
        <WhyUsSection />
        <TestimonialsSection />
        <GalleryPreview />
        <CTASection />
      </main>
    </>
  );
};

export default Index;

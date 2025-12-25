import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ArrowRight, Calendar, FileText, CheckCircle, Phone, Mail } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const ageGroups = [
  { id: 'playgroup', name: 'Playgroup (2-3 years)' },
  { id: 'nursery', name: 'Nursery (3-4 years)' },
  { id: 'lkg', name: 'LKG (4-5 years)' },
  { id: 'ukg', name: 'UKG (5-6 years)' },
  { id: 'primary', name: 'Primary (6-8 years)' },
];

const admissionSteps = [
  {
    step: 1,
    title: 'Submit Enquiry',
    description: 'Fill out the enquiry form with your child\'s details and preferred program.',
  },
  {
    step: 2,
    title: 'Campus Visit',
    description: 'Schedule a visit to tour our facilities and meet our teaching staff.',
  },
  {
    step: 3,
    title: 'Interaction Session',
    description: 'A friendly interaction session to understand your child\'s needs.',
  },
  {
    step: 4,
    title: 'Enrollment',
    description: 'Complete the enrollment process and welcome to Think Rite family!',
  },
];

const Admissions = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    childName: '',
    childAge: '',
    program: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Enquiry Submitted!',
      description: 'Thank you for your interest. Our admissions team will contact you within 24 hours.',
    });
    setFormData({
      parentName: '',
      email: '',
      phone: '',
      childName: '',
      childAge: '',
      program: '',
      message: '',
    });
  };

  return (
    <>
      <Helmet>
        <title>Admissions | Think Rite Preschool - Enroll Your Child Today</title>
        <meta
          name="description"
          content="Apply for admission to Think Rite Preschool. Simple enrollment process for Playgroup, Nursery, LKG, UKG, and Primary programs."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 hero-gradient">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Admissions 2025-26
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Begin Your Child's{' '}
                  <span className="gradient-text">Learning Journey</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Join our community of happy learners. Limited seats available for the upcoming academic year.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Admission Process */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="inline-block px-4 py-2 rounded-full bg-accent-light text-accent-foreground text-sm font-medium mb-4">
                  How It Works
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-6">
                  Simple Admission Process
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {admissionSteps.map((step, index) => (
                <ScrollReveal key={step.step} delay={index * 100}>
                  <div className="relative">
                    <div className="bg-card rounded-3xl p-6 shadow-soft h-full border border-border/50">
                      <div className="w-12 h-12 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-xl mb-4">
                        {step.step}
                      </div>
                      <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                    {index < admissionSteps.length - 1 && (
                      <ArrowRight className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 w-6 h-6 text-primary" />
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Enquiry Form */}
        <section className="section-padding bg-muted/50">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Form */}
              <ScrollReveal>
                <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-medium">
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-6">
                    Enquiry Form
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Parent's Name *
                        </label>
                        <Input
                          value={formData.parentName}
                          onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                          required
                          className="rounded-xl"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address *
                        </label>
                        <Input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="rounded-xl"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Phone Number *
                        </label>
                        <Input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="rounded-xl"
                          placeholder="+91 12345 67890"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Child's Name *
                        </label>
                        <Input
                          value={formData.childName}
                          onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                          required
                          className="rounded-xl"
                          placeholder="Child's full name"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Child's Age *
                        </label>
                        <Input
                          value={formData.childAge}
                          onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                          required
                          className="rounded-xl"
                          placeholder="e.g., 3 years 6 months"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Preferred Program *
                        </label>
                        <select
                          value={formData.program}
                          onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                          required
                          className="w-full h-11 px-4 rounded-xl border border-input bg-background text-foreground"
                        >
                          <option value="">Select a program</option>
                          {ageGroups.map((group) => (
                            <option key={group.id} value={group.id}>
                              {group.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Message (Optional)
                      </label>
                      <Textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="rounded-xl"
                        rows={4}
                        placeholder="Any specific questions or requirements..."
                      />
                    </div>
                    <Button variant="hero" size="lg" className="w-full">
                      Submit Enquiry
                      <ArrowRight className="w-5 h-5" />
                    </Button>
                  </form>
                </div>
              </ScrollReveal>

              {/* Info Side */}
              <div>
                <ScrollReveal>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-8">
                    Ready to Get Started?
                  </h2>
                </ScrollReveal>

                <div className="space-y-6">
                  <ScrollReveal delay={100}>
                    <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                          <Calendar className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">Admission Timeline</h3>
                          <p className="text-sm text-muted-foreground">
                            Applications open: January 2025<br />
                            Classes begin: April 2025
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={200}>
                    <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                          <FileText className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">Documents Required</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              Birth certificate
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              Passport size photos
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              Address proof
                            </li>
                            <li className="flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-primary" />
                              Previous school records (if applicable)
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={300}>
                    <div className="bg-primary rounded-2xl p-6">
                      <h3 className="font-semibold text-primary-foreground mb-4">Need Help?</h3>
                      <div className="space-y-3">
                        <a href="tel:+1234567890" className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                          <Phone className="w-5 h-5" />
                          +1 234 567 890
                        </a>
                        <a href="mailto:admissions@thinkrite.edu" className="flex items-center gap-3 text-primary-foreground/90 hover:text-primary-foreground transition-colors">
                          <Mail className="w-5 h-5" />
                          admissions@thinkrite.edu
                        </a>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Admissions;

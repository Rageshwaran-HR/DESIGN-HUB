import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Clock, ArrowRight, Send } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Message Sent!',
      description: 'Thank you for reaching out. We\'ll get back to you shortly.',
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Think Rite Preschool - Get in Touch</title>
        <meta
          name="description"
          content="Contact Think Rite Preschool for admissions, campus visits, or any enquiries. Call us or fill out the contact form."
        />
      </Helmet>

      <main>
        {/* Hero */}
        <section className="pt-32 pb-20 hero-gradient">
          <div className="container-custom">
            <ScrollReveal>
              <div className="text-center max-w-3xl mx-auto">
                <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  Contact Us
                </span>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  We'd Love to{' '}
                  <span className="gradient-text">Hear From You</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Have questions about admissions, programs, or facilities? Reach out and we'll be happy to help.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="lg:col-span-1">
                <ScrollReveal>
                  <h2 className="font-display text-2xl font-bold text-foreground mb-8">
                    Get in Touch
                  </h2>
                </ScrollReveal>

                <div className="space-y-6">
                  <ScrollReveal delay={100}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
                      <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Our Address</h3>
                        <p className="text-sm text-muted-foreground">
                          123 Education Lane<br />
                          Knowledge City, 560001
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={150}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
                      <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                        <Phone className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                        <p className="text-sm text-muted-foreground">
                          <a href="tel:+1234567890" className="hover:text-primary transition-colors">
                            +1 234 567 890
                          </a><br />
                          <a href="tel:+1234567891" className="hover:text-primary transition-colors">
                            +1 234 567 891
                          </a>
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={200}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
                      <div className="w-12 h-12 rounded-xl bg-highlight-light flex items-center justify-center shrink-0">
                        <Mail className="w-6 h-6 text-highlight-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Email</h3>
                        <p className="text-sm text-muted-foreground">
                          <a href="mailto:hello@thinkrite.edu" className="hover:text-primary transition-colors">
                            hello@thinkrite.edu
                          </a><br />
                          <a href="mailto:admissions@thinkrite.edu" className="hover:text-primary transition-colors">
                            admissions@thinkrite.edu
                          </a>
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={250}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-muted/50">
                      <div className="w-12 h-12 rounded-xl bg-secondary-light flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-secondary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">Office Hours</h3>
                        <p className="text-sm text-muted-foreground">
                          Mon - Fri: 8:00 AM - 5:00 PM<br />
                          Saturday: 9:00 AM - 1:00 PM
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <ScrollReveal>
                  <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-medium">
                    <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                      Send Us a Message
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Your Name *
                          </label>
                          <Input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                            className="rounded-xl"
                            placeholder="Full name"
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
                            Phone Number
                          </label>
                          <Input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="rounded-xl"
                            placeholder="+91 12345 67890"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Subject *
                          </label>
                          <Input
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            required
                            className="rounded-xl"
                            placeholder="How can we help?"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Message *
                        </label>
                        <Textarea
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                          className="rounded-xl"
                          rows={5}
                          placeholder="Your message..."
                        />
                      </div>
                      <Button variant="hero" size="lg" className="w-full sm:w-auto">
                        <Send className="w-5 h-5 mr-2" />
                        Send Message
                      </Button>
                    </form>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="bg-muted/50">
          <div className="container-custom py-8">
            <ScrollReveal>
              <div className="rounded-3xl overflow-hidden shadow-medium h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8252328668946!2d77.5945627!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBangalore%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1635959481230!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Think Rite Preschool Location"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;

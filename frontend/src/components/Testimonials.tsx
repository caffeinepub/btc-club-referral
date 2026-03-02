import { Card, CardContent } from './ui/card';
import { Quote, Sparkles } from 'lucide-react';
import type { Testimonial } from '../backend';

interface TestimonialsProps {
  currentTestimonial: Testimonial | null;
  automationEnabled?: boolean;
}

export default function Testimonials({ currentTestimonial, automationEnabled }: TestimonialsProps) {
  // Default testimonials if none exist
  const defaultTestimonials: Testimonial[] = [
    {
      name: 'Sarah Johnson',
      quote: 'This referral program has been amazing! I\'ve earned substantial rewards just by sharing with friends.',
      imageUrl: '/assets/generated/testimonial-person-1.dim_150x150.jpg',
      position: 'Early Adopter',
    },
    {
      name: 'Michael Chen',
      quote: 'Simple, transparent, and rewarding. The best referral program I\'ve participated in.',
      imageUrl: '/assets/generated/testimonial-person-2.dim_150x150.jpg',
      position: 'Community Member',
    },
  ];

  // If automation is enabled and we have a current testimonial, show only that one
  // Otherwise show default testimonials
  const displayTestimonials = automationEnabled && currentTestimonial 
    ? [currentTestimonial] 
    : defaultTestimonials;

  return (
    <section className="py-24 bg-gradient-to-b from-accent/5 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16">
            <div className="flex items-center justify-center gap-2 mb-4">
              <h2 className="text-4xl md:text-5xl font-bold">What Our Members Say</h2>
              {automationEnabled && (
                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 border border-green-500/20">
                  <Sparkles className="w-3 h-3 text-green-500" />
                  <span className="text-xs font-medium text-green-500">Live</span>
                </div>
              )}
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real stories from real people who are earning rewards every day.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className={`grid ${displayTestimonials.length === 1 ? 'md:grid-cols-1 max-w-2xl mx-auto' : 'md:grid-cols-2'} gap-8`}>
            {displayTestimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-border hover:border-bitcoin-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-bitcoin-primary/10 bg-card/50 backdrop-blur-sm"
              >
                <CardContent className="p-8 space-y-6">
                  {/* Quote Icon */}
                  <div className="w-12 h-12 rounded-full bg-bitcoin-primary/10 flex items-center justify-center">
                    <Quote className="w-6 h-6 text-bitcoin-primary" />
                  </div>

                  {/* Quote */}
                  <p className="text-lg leading-relaxed text-foreground">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <img
                      src={testimonial.imageUrl}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-bitcoin-primary/20"
                    />
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

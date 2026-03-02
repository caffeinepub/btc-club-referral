import { CheckCircle2 } from 'lucide-react';
import type { AboutSection } from '../backend';

interface AboutProps {
  content?: AboutSection;
}

export default function About({ content }: AboutProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              {content?.title || 'About Our Referral Program'}
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {content?.description || 'Learn more about how you can earn rewards by referring others.'}
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {(content?.benefits || [
              'Easy sign-up process',
              'Exclusive rewards for referrals',
              'Track your progress',
              'Helpful support team',
            ]).map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border hover:border-bitcoin-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-bitcoin-primary/10 group"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-bitcoin-primary/10 flex items-center justify-center group-hover:bg-bitcoin-primary/20 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-bitcoin-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-lg font-medium">{benefit}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 p-8 rounded-2xl bg-gradient-to-br from-bitcoin-primary/5 to-bitcoin-secondary/5 border border-bitcoin-primary/20">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">Ready to Get Started?</h3>
              <p className="text-muted-foreground">
                Join thousands of satisfied members who are already earning rewards through our referral program.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

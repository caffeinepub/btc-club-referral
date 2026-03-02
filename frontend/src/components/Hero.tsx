import { Button } from './ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { useTrackReferralClick, useButtonUrl } from '../hooks/useQueries';
import type { HeroSection } from '../backend';

interface HeroProps {
  content?: HeroSection;
}

export default function Hero({ content }: HeroProps) {
  const trackClick = useTrackReferralClick();
  const { data: buttonUrl } = useButtonUrl();

  const handleReferralClick = () => {
    if (!buttonUrl) return;
    trackClick.mutate();
    window.open(buttonUrl, '_blank', 'noopener,noreferrer');
  };

  const hasUrl = !!buttonUrl;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-background.dim_1200x600.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-bitcoin-primary/20" />
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-bitcoin-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-bitcoin-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bitcoin-primary/10 border border-bitcoin-primary/20 backdrop-blur-sm">
            <TrendingUp className="w-4 h-4 text-bitcoin-primary" />
            <span className="text-sm font-medium text-bitcoin-primary">Join the Bitcoin Revolution</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-bitcoin-primary via-bitcoin-secondary to-bitcoin-primary bg-clip-text text-transparent animate-gradient">
              {content?.headline || 'Earn Rewards with Our Referral Program!'}
            </span>
          </h1>

          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            {content?.description || "Join now and get exclusive benefits. It's easy and rewarding!"}
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              onClick={handleReferralClick}
              disabled={!hasUrl}
              title={!hasUrl ? 'Button URL not configured — set it in Admin > Page Settings' : undefined}
              className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white text-lg px-8 py-6 rounded-full shadow-lg shadow-bitcoin-primary/25 hover:shadow-xl hover:shadow-bitcoin-primary/40 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {content?.buttonText || 'Sign Up Now'}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {!hasUrl && (
            <p className="text-xs text-amber-500">
              ⚠️ Button URL not configured. Set it in Admin → Page Settings.
            </p>
          )}

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-bitcoin-primary rounded-full animate-pulse" />
              <span>Secure & Trusted</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-bitcoin-primary rounded-full animate-pulse delay-300" />
              <span>Instant Rewards</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-bitcoin-primary rounded-full animate-pulse delay-700" />
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

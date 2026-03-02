import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useTrackReferralClick, useButtonUrl } from '../hooks/useQueries';

export default function CallToAction() {
  const trackClick = useTrackReferralClick();
  const { data: buttonUrl } = useButtonUrl();

  const handleReferralClick = () => {
    if (!buttonUrl) return;
    trackClick.mutate();
    window.open(buttonUrl, '_blank', 'noopener,noreferrer');
  };

  const hasUrl = !!buttonUrl;

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/cta-background.dim_1200x400.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-bitcoin-primary/20 to-background/95" />
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-bitcoin-primary/20 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bitcoin-primary/10 border border-bitcoin-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-bitcoin-primary" />
            <span className="text-sm font-medium text-bitcoin-primary">Limited Time Offer</span>
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-bitcoin-primary via-bitcoin-secondary to-bitcoin-primary bg-clip-text text-transparent">
              Start Earning Today
            </span>
          </h2>

          {/* Description */}
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on this opportunity to earn exclusive rewards. Join now and start your journey to financial freedom.
          </p>

          {/* CTA Button */}
          <div className="pt-4">
            <Button
              size="lg"
              onClick={handleReferralClick}
              disabled={!hasUrl}
              title={!hasUrl ? 'Button URL not configured — set it in Admin > Page Settings' : undefined}
              className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white text-lg px-10 py-7 rounded-full shadow-2xl shadow-bitcoin-primary/30 hover:shadow-bitcoin-primary/50 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Join Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {!hasUrl && (
            <p className="text-xs text-amber-500">
              ⚠️ Button URL not configured. Set it in Admin → Page Settings.
            </p>
          )}

          {/* Trust Badge */}
          <p className="text-sm text-muted-foreground pt-4">
            🔒 Secure signup • No credit card required • Instant access
          </p>
        </div>
      </div>
    </section>
  );
}

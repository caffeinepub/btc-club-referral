import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ExternalLink } from 'lucide-react';
import { SiGoogle, SiFacebook, SiX, SiTiktok, SiReddit } from 'react-icons/si';

interface AdService {
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  hoverColor: string;
  description: string;
}

const adServices: AdService[] = [
  {
    name: 'Google Ads',
    url: 'https://ads.google.com',
    icon: SiGoogle,
    color: 'text-[#4285F4]',
    hoverColor: 'hover:shadow-[0_0_20px_rgba(66,133,244,0.4)]',
    description: 'Reach customers on Google Search, YouTube, and more',
  },
  {
    name: 'Facebook Ads',
    url: 'https://www.facebook.com/business/tools/ads-manager',
    icon: SiFacebook,
    color: 'text-[#1877F2]',
    hoverColor: 'hover:shadow-[0_0_20px_rgba(24,119,242,0.4)]',
    description: 'Create ads for Facebook and Instagram',
  },
  {
    name: 'Twitter Ads',
    url: 'https://ads.twitter.com',
    icon: SiX,
    color: 'text-foreground',
    hoverColor: 'hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]',
    description: 'Promote your content on X (Twitter)',
  },
  {
    name: 'TikTok Ads',
    url: 'https://ads.tiktok.com',
    icon: SiTiktok,
    color: 'text-[#000000] dark:text-[#FFFFFF]',
    hoverColor: 'hover:shadow-[0_0_20px_rgba(255,0,80,0.4)]',
    description: 'Reach TikTok\'s engaged audience',
  },
  {
    name: 'Reddit Ads',
    url: 'https://ads.reddit.com',
    icon: SiReddit,
    color: 'text-[#FF4500]',
    hoverColor: 'hover:shadow-[0_0_20px_rgba(255,69,0,0.4)]',
    description: 'Advertise to Reddit communities',
  },
];

export default function AdminTools() {
  const handleOpenAdService = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Advertising Platforms</CardTitle>
          <CardDescription>
            Quick access to your advertising dashboards for campaign management
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {adServices.map((service) => {
              const Icon = service.icon;
              return (
                <Button
                  key={service.name}
                  variant="outline"
                  className={`h-auto p-6 flex flex-col items-start gap-3 transition-all duration-300 ${service.hoverColor} hover:scale-105`}
                  onClick={() => handleOpenAdService(service.url)}
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className={`p-2 rounded-lg bg-accent/50 ${service.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-semibold text-base">{service.name}</div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="text-xs text-muted-foreground text-left w-full">
                    {service.description}
                  </p>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Campaign Tips</CardTitle>
          <CardDescription>Best practices for promoting your referral link</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-bitcoin-primary mt-2 flex-shrink-0" />
              <div>
                <p className="font-medium">Target the Right Audience</p>
                <p className="text-sm text-muted-foreground">
                  Use demographic and interest targeting to reach users interested in cryptocurrency and referral programs
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-bitcoin-primary mt-2 flex-shrink-0" />
              <div>
                <p className="font-medium">Test Multiple Ad Variations</p>
                <p className="text-sm text-muted-foreground">
                  Create A/B tests with different headlines, images, and calls-to-action to optimize performance
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-bitcoin-primary mt-2 flex-shrink-0" />
              <div>
                <p className="font-medium">Monitor Your Analytics</p>
                <p className="text-sm text-muted-foreground">
                  Track conversion rates and adjust your campaigns based on the analytics data in your dashboard
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-2 h-2 rounded-full bg-bitcoin-primary mt-2 flex-shrink-0" />
              <div>
                <p className="font-medium">Set Clear Budgets</p>
                <p className="text-sm text-muted-foreground">
                  Start with small daily budgets and scale up campaigns that show positive ROI
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

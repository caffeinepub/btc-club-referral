import { useEffect } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import {
  useGetPageContent,
  useGetCurrentTestimonial,
  useTrackPageVisit,
  useIsCallerAdmin,
  useGetAutomationStatus,
  usePageName,
} from './hooks/useQueries';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from 'next-themes';

export default function App() {
  const { identity } = useInternetIdentity();
  const { data: content, isLoading: contentLoading } = useGetPageContent();
  const { data: currentTestimonial, isLoading: testimonialLoading } = useGetCurrentTestimonial();
  const { data: automationStatus } = useGetAutomationStatus();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const { data: pageName } = usePageName();
  const trackPageVisit = useTrackPageVisit();

  // Track page visit on mount
  useEffect(() => {
    trackPageVisit.mutate();
  }, []);

  // Update document title using dynamic page name
  useEffect(() => {
    if (pageName) {
      document.title = pageName;
    } else if (content?.meta?.title) {
      document.title = content.meta.title;
    }
  }, [pageName, content?.meta?.title]);

  // Update document meta tags dynamically
  useEffect(() => {
    if (content?.meta) {
      // Update or create meta description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.setAttribute('name', 'description');
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute('content', content.meta.description);

      // Update or create meta keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', content.meta.keywords.join(', '));

      const siteName = pageName || content.meta.title;

      // Open Graph tags for social sharing
      const ogTags = [
        { property: 'og:title', content: siteName },
        { property: 'og:description', content: content.meta.description },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: siteName },
      ];

      ogTags.forEach(({ property, content: tagContent }) => {
        let tag = document.querySelector(`meta[property="${property}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('property', property);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', tagContent);
      });

      // Twitter Card tags
      const twitterTags = [
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: siteName },
        { name: 'twitter:description', content: content.meta.description },
        { name: 'twitter:site', content: siteName },
      ];

      twitterTags.forEach(({ name, content: tagContent }) => {
        let tag = document.querySelector(`meta[name="${name}"]`);
        if (!tag) {
          tag = document.createElement('meta');
          tag.setAttribute('name', name);
          document.head.appendChild(tag);
        }
        tag.setAttribute('content', tagContent);
      });
    }
  }, [content?.meta, pageName]);

  const isLoading = contentLoading || testimonialLoading || adminLoading;
  const isAuthenticated = !!identity;
  const showAdminPanel = isAuthenticated && (isAdmin === true);

  if (isLoading) {
    return (
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/10">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
        <Toaster />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen bg-background">
        <Header showAdminPanel={showAdminPanel} automationEnabled={automationStatus?.automationEnabled} />

        {showAdminPanel ? (
          <AdminPanel />
        ) : (
          <>
            <Hero content={content?.hero} />
            <About content={content?.about} />
            <Testimonials currentTestimonial={currentTestimonial ?? null} automationEnabled={automationStatus?.automationEnabled} />
            <CallToAction />
          </>
        )}

        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

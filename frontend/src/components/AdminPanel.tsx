import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import {
  BarChart3, FileText, MessageSquare, Save, Trash2, Plus,
  Settings, RefreshCw, Zap, Clock, Megaphone, Globe, Link2, Loader2
} from 'lucide-react';
import {
  useGetPageContent,
  useGetTestimonials,
  useGetAnalytics,
  useGetAutomationStatus,
  useUpdateContent,
  useUpdateMetaInfo,
  useAddTestimonial,
  useUpdateTestimonial,
  useRemoveTestimonial,
  useToggleAutomation,
  useManuallyUpdateTestimonial,
  useRotateTestimonial,
  usePageName,
  useButtonUrl,
  useUpdatePageName,
  useUpdateButtonUrl,
} from '../hooks/useQueries';
import AdminTools from './AdminTools';
import type { LandingPageContent, Testimonial, MetaInfo } from '../backend';

export default function AdminPanel() {
  const { data: content } = useGetPageContent();
  const { data: testimonials } = useGetTestimonials();
  const { data: analytics } = useGetAnalytics();
  const { data: automationStatus } = useGetAutomationStatus();
  const { data: currentPageName } = usePageName();
  const { data: currentButtonUrl } = useButtonUrl();

  const updateContent = useUpdateContent();
  const updateMetaInfo = useUpdateMetaInfo();
  const addTestimonial = useAddTestimonial();
  const updateTestimonial = useUpdateTestimonial();
  const removeTestimonial = useRemoveTestimonial();
  const toggleAutomation = useToggleAutomation();
  const manuallyUpdateTestimonial = useManuallyUpdateTestimonial();
  const rotateTestimonial = useRotateTestimonial();
  const updatePageName = useUpdatePageName();
  const updateButtonUrl = useUpdateButtonUrl();

  const [editedContent, setEditedContent] = useState<LandingPageContent | null>(null);
  const [editedMeta, setEditedMeta] = useState<MetaInfo | null>(null);
  const [newTestimonial, setNewTestimonial] = useState<Testimonial>({
    name: '',
    quote: '',
    imageUrl: '',
    position: '',
  });

  // Page Settings local state
  const [pageNameInput, setPageNameInput] = useState<string>('');
  const [buttonUrlInput, setButtonUrlInput] = useState<string>('');
  const [pageNameInitialized, setPageNameInitialized] = useState(false);
  const [buttonUrlInitialized, setButtonUrlInitialized] = useState(false);

  // Initialize local state from fetched values (only once)
  if (currentPageName !== undefined && !pageNameInitialized) {
    setPageNameInput(currentPageName);
    setPageNameInitialized(true);
  }
  if (currentButtonUrl !== undefined && !buttonUrlInitialized) {
    setButtonUrlInput(currentButtonUrl);
    setButtonUrlInitialized(true);
  }

  const currentContent = editedContent || content;
  const currentMeta = editedMeta || content?.meta;

  const handleSaveContent = () => {
    if (currentContent) {
      updateContent.mutate(currentContent);
      setEditedContent(null);
    }
  };

  const handleSaveMeta = () => {
    if (currentMeta) {
      updateMetaInfo.mutate(currentMeta);
      setEditedMeta(null);
    }
  };

  const handleAddTestimonial = () => {
    if (newTestimonial.name && newTestimonial.quote) {
      addTestimonial.mutate(newTestimonial);
      setNewTestimonial({ name: '', quote: '', imageUrl: '', position: '' });
    }
  };

  const handleToggleAutomation = () => {
    toggleAutomation.mutate();
  };

  const handleManualRotate = () => {
    manuallyUpdateTestimonial.mutate();
  };

  const handleTriggerRotation = () => {
    rotateTestimonial.mutate();
  };

  const handleSavePageName = () => {
    if (pageNameInput.trim()) {
      updatePageName.mutate(pageNameInput.trim());
    }
  };

  const handleSaveButtonUrl = () => {
    updateButtonUrl.mutate(buttonUrlInput.trim());
  };

  const pageVisits = analytics ? Number(analytics[0]) : 0;
  const referralClicks = analytics ? Number(analytics[1]) : 0;
  const conversionRate = pageVisits > 0 ? ((referralClicks / pageVisits) * 100).toFixed(2) : '0.00';

  const isAutomationEnabled = automationStatus?.automationEnabled || false;
  const currentTestimonialIndex = automationStatus?.testimonialIndex ? Number(automationStatus.testimonialIndex) : 0;

  return (
    <main className="pt-24 pb-16 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-muted-foreground">Manage your automated landing page system</p>
            </div>

            {/* Automation Status Badge */}
            <div className="flex items-center gap-3">
              {isAutomationEnabled && (
                <Badge variant="outline" className="bg-green-500/10 border-green-500/20 text-green-500">
                  <Zap className="w-3 h-3 mr-1" />
                  Automation Active
                </Badge>
              )}
            </div>
          </div>

          <Tabs defaultValue="analytics" className="space-y-6">
            <TabsList className="grid w-full grid-cols-6 max-w-4xl">
              <TabsTrigger value="analytics">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="automation">
                <Settings className="w-4 h-4 mr-2" />
                Automation
              </TabsTrigger>
              <TabsTrigger value="content">
                <FileText className="w-4 h-4 mr-2" />
                Content
              </TabsTrigger>
              <TabsTrigger value="testimonials">
                <MessageSquare className="w-4 h-4 mr-2" />
                Testimonials
              </TabsTrigger>
              <TabsTrigger value="pagesettings">
                <Globe className="w-4 h-4 mr-2" />
                Page Settings
              </TabsTrigger>
              <TabsTrigger value="tools">
                <Megaphone className="w-4 h-4 mr-2" />
                Ad Tools
              </TabsTrigger>
            </TabsList>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardDescription>Total Page Visits</CardDescription>
                    <CardTitle className="text-4xl">{pageVisits.toLocaleString()}</CardTitle>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader>
                    <CardDescription>Referral Link Clicks</CardDescription>
                    <CardTitle className="text-4xl">{referralClicks.toLocaleString()}</CardTitle>
                  </CardHeader>
                </Card>

                <Card>
                  <CardHeader>
                    <CardDescription>Conversion Rate</CardDescription>
                    <CardTitle className="text-4xl">{conversionRate}%</CardTitle>
                  </CardHeader>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Overview</CardTitle>
                  <CardDescription>Real-time tracking of your landing page effectiveness</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Click-through Rate</span>
                        <span className="text-sm text-muted-foreground">{conversionRate}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div
                          className="bg-bitcoin-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(parseFloat(conversionRate), 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Automation Tab */}
            <TabsContent value="automation" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hands-Off Mode</CardTitle>
                  <CardDescription>
                    Enable full automation for testimonial rotation and content management
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">Automation Status</p>
                        {isAutomationEnabled ? (
                          <Badge variant="outline" className="bg-green-500/10 border-green-500/20 text-green-500">
                            <Zap className="w-3 h-3 mr-1" />
                            Active
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-gray-500/10 border-gray-500/20 text-gray-500">
                            Inactive
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {isAutomationEnabled
                          ? 'System is automatically managing content and testimonials'
                          : 'Manual control mode - automation is disabled'}
                      </p>
                    </div>
                    <Switch
                      checked={isAutomationEnabled}
                      onCheckedChange={handleToggleAutomation}
                      disabled={toggleAutomation.isPending}
                    />
                  </div>

                  {isAutomationEnabled && (
                    <div className="space-y-4 p-4 bg-accent/5 rounded-lg border border-border">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Clock className="w-4 h-4 text-bitcoin-primary" />
                        <span>Automation Details</span>
                      </div>
                      <div className="grid gap-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Current Testimonial Index:</span>
                          <span className="font-medium">{currentTestimonialIndex}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={handleManualRotate}
                      disabled={manuallyUpdateTestimonial.isPending}
                    >
                      {manuallyUpdateTestimonial.isPending ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <RefreshCw className="w-4 h-4 mr-2" />
                      )}
                      Manual Rotate
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleTriggerRotation}
                      disabled={rotateTestimonial.isPending}
                    >
                      {rotateTestimonial.isPending ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Zap className="w-4 h-4 mr-2" />
                      )}
                      Trigger Rotation
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Content Tab */}
            <TabsContent value="content" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Hero Section</CardTitle>
                  <CardDescription>Edit the main hero section content</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="headline">Headline</Label>
                    <Input
                      id="headline"
                      value={currentContent?.hero.headline || ''}
                      onChange={(e) =>
                        setEditedContent({
                          ...(currentContent || content!),
                          hero: { ...(currentContent?.hero || content!.hero), headline: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={currentContent?.hero.description || ''}
                      onChange={(e) =>
                        setEditedContent({
                          ...(currentContent || content!),
                          hero: { ...(currentContent?.hero || content!.hero), description: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="buttonText">Button Text</Label>
                    <Input
                      id="buttonText"
                      value={currentContent?.hero.buttonText || ''}
                      onChange={(e) =>
                        setEditedContent({
                          ...(currentContent || content!),
                          hero: { ...(currentContent?.hero || content!.hero), buttonText: e.target.value },
                        })
                      }
                    />
                  </div>
                  <Button
                    onClick={handleSaveContent}
                    disabled={updateContent.isPending || !editedContent}
                    className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white"
                  >
                    {updateContent.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Save Content
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>SEO & Meta Tags</CardTitle>
                  <CardDescription>Optimize your page for search engines and social sharing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="metaTitle">Page Title</Label>
                    <Input
                      id="metaTitle"
                      value={currentMeta?.title || ''}
                      onChange={(e) =>
                        setEditedMeta({ ...(currentMeta || content!.meta), title: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="metaDescription">Meta Description</Label>
                    <Textarea
                      id="metaDescription"
                      value={currentMeta?.description || ''}
                      onChange={(e) =>
                        setEditedMeta({ ...(currentMeta || content!.meta), description: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="metaKeywords">Keywords (comma-separated)</Label>
                    <Input
                      id="metaKeywords"
                      value={currentMeta?.keywords.join(', ') || ''}
                      onChange={(e) =>
                        setEditedMeta({
                          ...(currentMeta || content!.meta),
                          keywords: e.target.value.split(',').map((k) => k.trim()).filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <Button
                    onClick={handleSaveMeta}
                    disabled={updateMetaInfo.isPending || !editedMeta}
                    className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white"
                  >
                    {updateMetaInfo.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    Save SEO Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Testimonials Tab */}
            <TabsContent value="testimonials" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Add New Testimonial</CardTitle>
                  <CardDescription>Add a new testimonial to your landing page</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="testimonialName">Name</Label>
                      <Input
                        id="testimonialName"
                        placeholder="John Doe"
                        value={newTestimonial.name}
                        onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="testimonialPosition">Position</Label>
                      <Input
                        id="testimonialPosition"
                        placeholder="Bitcoin Investor"
                        value={newTestimonial.position}
                        onChange={(e) => setNewTestimonial({ ...newTestimonial, position: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="testimonialQuote">Quote</Label>
                    <Textarea
                      id="testimonialQuote"
                      placeholder="This program changed my life..."
                      value={newTestimonial.quote}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="testimonialImage">Image URL</Label>
                    <Input
                      id="testimonialImage"
                      placeholder="https://example.com/photo.jpg"
                      value={newTestimonial.imageUrl}
                      onChange={(e) => setNewTestimonial({ ...newTestimonial, imageUrl: e.target.value })}
                    />
                  </div>
                  <Button
                    onClick={handleAddTestimonial}
                    disabled={addTestimonial.isPending || !newTestimonial.name || !newTestimonial.quote}
                    className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white"
                  >
                    {addTestimonial.isPending ? (
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <Plus className="w-4 h-4 mr-2" />
                    )}
                    Add Testimonial
                  </Button>
                </CardContent>
              </Card>

              {testimonials && testimonials.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Existing Testimonials</CardTitle>
                    <CardDescription>{testimonials.length} testimonial(s) in rotation</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {testimonials.map((testimonial, index) => (
                      <div key={index} className="p-4 border border-border rounded-lg space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeTestimonial.mutate(BigInt(index))}
                            disabled={removeTestimonial.isPending}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground italic">"{testimonial.quote}"</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Page Settings Tab */}
            <TabsContent value="pagesettings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-bitcoin-primary" />
                    Page Settings
                  </CardTitle>
                  <CardDescription>
                    Customize the page name and referral button URL so this page can be reused for different projects.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {/* Page Name */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-base font-semibold mb-1">Page Name</h3>
                      <p className="text-sm text-muted-foreground">
                        This name appears in the browser tab, header branding, and social sharing meta tags.
                      </p>
                    </div>
                    <div className="flex gap-3 items-end">
                      <div className="flex-1 space-y-2">
                        <Label htmlFor="pageNameInput">Page Name</Label>
                        <Input
                          id="pageNameInput"
                          placeholder="e.g. BTC Club Referral"
                          value={pageNameInput}
                          onChange={(e) => setPageNameInput(e.target.value)}
                        />
                      </div>
                      <Button
                        onClick={handleSavePageName}
                        disabled={updatePageName.isPending || !pageNameInput.trim()}
                        className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white"
                      >
                        {updatePageName.isPending ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="w-4 h-4 mr-2" />
                        )}
                        Save Name
                      </Button>
                    </div>
                    {currentPageName && (
                      <p className="text-xs text-muted-foreground">
                        Current: <span className="font-medium text-foreground">{currentPageName}</span>
                      </p>
                    )}
                  </div>

                  <Separator />

                  {/* Button URL */}
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-base font-semibold mb-1">Referral Button URL</h3>
                      <p className="text-sm text-muted-foreground">
                        The URL that the CTA buttons on the landing page will open when clicked. Use this to point visitors to any referral or signup link.
                      </p>
                    </div>
                    <div className="flex gap-3 items-end">
                      <div className="flex-1 space-y-2">
                        <Label htmlFor="buttonUrlInput">Button URL</Label>
                        <div className="relative">
                          <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="buttonUrlInput"
                            placeholder="https://example.com/signup?ref=yourcode"
                            value={buttonUrlInput}
                            onChange={(e) => setButtonUrlInput(e.target.value)}
                            className="pl-9"
                          />
                        </div>
                      </div>
                      <Button
                        onClick={handleSaveButtonUrl}
                        disabled={updateButtonUrl.isPending}
                        className="bg-bitcoin-primary hover:bg-bitcoin-primary/90 text-white"
                      >
                        {updateButtonUrl.isPending ? (
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="w-4 h-4 mr-2" />
                        )}
                        Save URL
                      </Button>
                    </div>
                    {currentButtonUrl && (
                      <p className="text-xs text-muted-foreground break-all">
                        Current:{' '}
                        <a
                          href={currentButtonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-bitcoin-primary hover:underline"
                        >
                          {currentButtonUrl}
                        </a>
                      </p>
                    )}
                    {!currentButtonUrl && (
                      <p className="text-xs text-amber-500">
                        ⚠️ No button URL set — CTA buttons will be disabled until a URL is configured.
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Ad Tools Tab */}
            <TabsContent value="tools">
              <AdminTools />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </main>
  );
}

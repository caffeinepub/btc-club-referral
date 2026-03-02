import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { LandingPageContent, Testimonial, AutomationStatus, MetaInfo } from '../backend';
import { toast } from 'sonner';

// Query: Get page content
export function useGetPageContent() {
  const { actor, isFetching } = useActor();

  return useQuery<LandingPageContent>({
    queryKey: ['pageContent'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPageContent();
    },
    enabled: !!actor && !isFetching,
  });
}

// Query: Get page name
export function usePageName() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['pageName'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPageName();
    },
    enabled: !!actor && !isFetching,
  });
}

// Query: Get button URL
export function useButtonUrl() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['buttonUrl'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getButtonUrl();
    },
    enabled: !!actor && !isFetching,
  });
}

// Query: Get all testimonials
export function useGetTestimonials() {
  const { actor, isFetching } = useActor();

  return useQuery<Testimonial[]>({
    queryKey: ['testimonials'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getTestimonials();
    },
    enabled: !!actor && !isFetching,
  });
}

// Query: Get current testimonial (for rotation)
export function useGetCurrentTestimonial() {
  const { actor, isFetching } = useActor();

  return useQuery<Testimonial | null>({
    queryKey: ['currentTestimonial'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCurrentTestimonial();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 5000, // Refresh every 5 seconds to show rotation
  });
}

// Query: Get analytics (admin only)
export function useGetAnalytics() {
  const { actor, isFetching } = useActor();

  return useQuery<[bigint, bigint]>({
    queryKey: ['analytics'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAnalytics();
    },
    enabled: !!actor && !isFetching,
    retry: false,
    refetchInterval: 10000, // Refresh every 10 seconds for real-time updates
  });
}

// Query: Get automation status (admin only)
export function useGetAutomationStatus() {
  const { actor, isFetching } = useActor();

  return useQuery<AutomationStatus>({
    queryKey: ['automationStatus'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAutomationStatus();
    },
    enabled: !!actor && !isFetching,
    retry: false,
    refetchInterval: 5000, // Refresh every 5 seconds
  });
}

// Query: Check if caller is admin
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isCallerAdmin();
      } catch {
        return false;
      }
    },
    enabled: !!actor && !isFetching,
  });
}

// Mutation: Update page name
export function useUpdatePageName() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newName: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePageName(newName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pageName'] });
      toast.success('Page name updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update page name: ${error.message}`);
    },
  });
}

// Mutation: Update button URL
export function useUpdateButtonUrl() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newUrl: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateButtonUrl(newUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['buttonUrl'] });
      toast.success('Button URL updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update button URL: ${error.message}`);
    },
  });
}

// Mutation: Update content
export function useUpdateContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (content: LandingPageContent) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateContent(content);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pageContent'] });
      toast.success('Content updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update content: ${error.message}`);
    },
  });
}

// Mutation: Update meta info
export function useUpdateMetaInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (meta: MetaInfo) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateMetaInfo(meta);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pageContent'] });
      toast.success('SEO metadata updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update metadata: ${error.message}`);
    },
  });
}

// Mutation: Add testimonial
export function useAddTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (testimonial: Testimonial) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addTestimonial(testimonial);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      queryClient.invalidateQueries({ queryKey: ['currentTestimonial'] });
      toast.success('Testimonial added successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to add testimonial: ${error.message}`);
    },
  });
}

// Mutation: Update testimonial
export function useUpdateTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ index, testimonial }: { index: bigint; testimonial: Testimonial }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateTestimonial(index, testimonial);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      queryClient.invalidateQueries({ queryKey: ['currentTestimonial'] });
      toast.success('Testimonial updated successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to update testimonial: ${error.message}`);
    },
  });
}

// Mutation: Remove testimonial
export function useRemoveTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (index: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.removeTestimonial(index);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['testimonials'] });
      queryClient.invalidateQueries({ queryKey: ['currentTestimonial'] });
      toast.success('Testimonial removed successfully');
    },
    onError: (error: Error) => {
      toast.error(`Failed to remove testimonial: ${error.message}`);
    },
  });
}

// Mutation: Toggle automation
export function useToggleAutomation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.toggleAutomation();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['automationStatus'] });
      toast.success('Automation settings updated');
    },
    onError: (error: Error) => {
      toast.error(`Failed to toggle automation: ${error.message}`);
    },
  });
}

// Mutation: Manually rotate testimonial
export function useManuallyUpdateTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.manuallyUpdateTestimonial();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentTestimonial'] });
      toast.success('Testimonial rotated');
    },
    onError: (error: Error) => {
      toast.error(`Failed to rotate testimonial: ${error.message}`);
    },
  });
}

// Mutation: Rotate testimonial (trigger automation)
export function useRotateTestimonial() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.rotateTestimonial();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentTestimonial'] });
      toast.success('Testimonial rotation triggered');
    },
    onError: (error: Error) => {
      toast.error(`Failed to trigger rotation: ${error.message}`);
    },
  });
}

// Mutation: Track page visit
export function useTrackPageVisit() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      return actor.trackPageVisit();
    },
  });
}

// Mutation: Track referral click
export function useTrackReferralClick() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      return actor.trackReferralClick();
    },
  });
}

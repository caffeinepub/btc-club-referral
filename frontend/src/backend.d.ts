import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MetaInfo {
    title: string;
    description: string;
    keywords: Array<string>;
}
export interface LandingPageContent {
    about: AboutSection;
    hero: HeroSection;
    meta: MetaInfo;
}
export interface AutomationStatus {
    testimonialIndex: bigint;
    automationEnabled: boolean;
    lastMetaUpdate: bigint;
}
export interface AboutSection {
    title: string;
    description: string;
    benefits: Array<string>;
}
export interface HeroSection {
    headline: string;
    description: string;
    buttonText: string;
}
export interface Testimonial {
    name: string;
    quote: string;
    imageUrl: string;
    position: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addTestimonial(testimonial: Testimonial): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAnalytics(): Promise<[bigint, bigint]>;
    getAutomationStatus(): Promise<AutomationStatus>;
    getButtonUrl(): Promise<string>;
    getCallerUserRole(): Promise<UserRole>;
    getCurrentTestimonial(): Promise<Testimonial | null>;
    getPageContent(): Promise<LandingPageContent>;
    getPageName(): Promise<string>;
    getTestimonials(): Promise<Array<Testimonial>>;
    isCallerAdmin(): Promise<boolean>;
    manuallyUpdateTestimonial(): Promise<void>;
    removeTestimonial(index: bigint): Promise<void>;
    rotateTestimonial(): Promise<void>;
    toggleAutomation(): Promise<void>;
    trackPageVisit(): Promise<void>;
    trackReferralClick(): Promise<void>;
    updateButtonUrl(newUrl: string): Promise<void>;
    updateContent(newContent: LandingPageContent): Promise<void>;
    updateMetaInfo(newMeta: MetaInfo): Promise<void>;
    updatePageName(newName: string): Promise<void>;
    updateTestimonial(index: bigint, testimonial: Testimonial): Promise<void>;
}

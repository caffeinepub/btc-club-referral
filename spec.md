# Specification

## Summary
**Goal:** Add a "Page Settings" section to the admin panel that allows customizing the site/page name and CTA button URL, making the landing page reusable for other projects.

**Planned changes:**
- Add `pageName` and `buttonUrl` fields to the backend content model with public getters and admin-only setter functions
- Add `usePageName`, `useButtonUrl`, `useUpdatePageName`, and `useUpdateButtonUrl` hooks in the frontend query layer
- Add a "Page Settings" section in the AdminPanel with text inputs for Page Name and Button URL, pre-populated with current values and save buttons that show success/error feedback
- Update page title, header branding, and OG/Twitter meta tags to use the dynamic `pageName` from the backend
- Update the Hero CTA button and CallToAction referral button to use the dynamic `buttonUrl` from the backend, with a fallback if the URL is not set

**User-visible outcome:** Admins can change the site name and referral button URL from the admin panel, allowing the page to be repurposed for different projects without code changes.

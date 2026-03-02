import Array "mo:core/Array";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Timer "mo:core/Timer";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Migration "migration";

import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

// New persistent fields must be manually migrated on upgrade!
(with migration = Migration.run)
actor {
  // Content Types
  public type Testimonial = {
    name : Text;
    quote : Text;
    imageUrl : Text;
    position : Text;
  };

  public type HeroSection = {
    headline : Text;
    description : Text;
    buttonText : Text;
  };

  public type AboutSection = {
    title : Text;
    description : Text;
    benefits : [Text];
  };

  public type MetaInfo = {
    title : Text;
    description : Text;
    keywords : [Text];
  };

  public type LandingPageContent = {
    hero : HeroSection;
    about : AboutSection;
    meta : MetaInfo;
  };

  public type AutomationStatus = {
    automationEnabled : Bool;
    lastMetaUpdate : Nat;
    testimonialIndex : Nat;
  };

  // State
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  var pageVisits = 0;
  var referralClicks = 0;

  var pageName : Text = "Referral Program";
  var buttonUrl : Text = "https://example.com/signup";

  var content : LandingPageContent = {
    hero = {
      headline = "Earn Rewards with Our Referral Program!";
      description = "Join now and get exclusive benefits. It's easy and rewarding!";
      buttonText = "Sign Up Now";
    };
    about = {
      title = "About Our Referral Program";
      description = "Learn more about how you can earn rewards by referring others.";
      benefits = [
        "Easy sign-up process",
        "Exclusive rewards for referrals",
        "Track your progress",
        "Helpful support team",
      ];
    };
    meta = {
      title = "Referral Program Landing Page";
      description = "Discover the best referral program and earn rewards by inviting friends.";
      keywords = ["referral", "rewards", "program", "benefits"];
    };
  };

  let testimonials = Map.empty<Nat, Testimonial>();

  var automationStatus : AutomationStatus = {
    automationEnabled = false;
    lastMetaUpdate = 0;
    testimonialIndex = 0;
  };

  // Query Functions
  public query ({ caller }) func getPageContent() : async LandingPageContent {
    content;
  };

  public query ({ caller }) func getPageName() : async Text {
    pageName;
  };

  public query ({ caller }) func getButtonUrl() : async Text {
    buttonUrl;
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    testimonials.values().toArray();
  };

  public query ({ caller }) func getCurrentTestimonial() : async ?Testimonial {
    let size = testimonials.size();
    if (size == 0) {
      return null;
    };
    let index = automationStatus.testimonialIndex % size;
    testimonials.get(index);
  };

  public query ({ caller }) func getAnalytics() : async (Nat, Nat) {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view analytics");
    };
    (pageVisits, referralClicks);
  };

  public query ({ caller }) func getAutomationStatus() : async AutomationStatus {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view automation status");
    };
    automationStatus;
  };

  // Update Functions (Admin Only)
  public shared ({ caller }) func updatePageName(newName : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update page name");
    };
    pageName := newName;
  };

  public shared ({ caller }) func updateButtonUrl(newUrl : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update button URL");
    };
    buttonUrl := newUrl;
  };

  public shared ({ caller }) func updateContent(newContent : LandingPageContent) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update content");
    };
    content := newContent;
  };

  public shared ({ caller }) func addTestimonial(testimonial : Testimonial) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add testimonials");
    };
    let nextIndex = testimonials.size();
    testimonials.add(nextIndex, testimonial);
  };

  public shared ({ caller }) func updateTestimonial(index : Nat, testimonial : Testimonial) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update testimonials");
    };
    if (index >= testimonials.size()) {
      Runtime.trap("Testimonial index out of bounds");
    };
    testimonials.add(index, testimonial);
  };

  public shared ({ caller }) func removeTestimonial(index : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can remove testimonials");
    };
    testimonials.remove(index);
  };

  public shared ({ caller }) func toggleAutomation() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can toggle automation");
    };
    automationStatus := {
      automationEnabled = not automationStatus.automationEnabled;
      lastMetaUpdate = automationStatus.lastMetaUpdate;
      testimonialIndex = automationStatus.testimonialIndex;
    };
  };

  // Tracking Functions
  public shared ({ caller }) func trackPageVisit() : async () {
    pageVisits += 1;
  };

  public shared ({ caller }) func trackReferralClick() : async () {
    referralClicks += 1;
  };

  public shared ({ caller }) func manuallyUpdateTestimonial() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manually update testimonials");
    };
    let size = testimonials.size();
    if (size == 0) {
      return;
    };
    automationStatus := {
      automationStatus with testimonialIndex = (automationStatus.testimonialIndex + 1) % size
    };
  };

  // Automation Tasks
  public shared ({ caller }) func rotateTestimonial() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can rotate testimonials");
    };
    ignore Timer.setTimer<system>(#seconds 0, func() : async () { await updateTestimonialTask() });
    await updateTestimonialTask();
  };

  public shared ({ caller }) func updateMetaInfo(newMeta : MetaInfo) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update meta info");
    };
    content := { content with meta = newMeta };
  };

  func updateTestimonialTask() : async () {
    if (automationStatus.automationEnabled) {
      let size = testimonials.size();
      if (size > 0) {
        automationStatus := {
          automationStatus with testimonialIndex = (automationStatus.testimonialIndex + 1) % size
        };
      };
    };
  };
};

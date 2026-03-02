import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";

module {
  type Testimonial = {
    name : Text;
    quote : Text;
    imageUrl : Text;
    position : Text;
  };

  type HeroSection = {
    headline : Text;
    description : Text;
    buttonText : Text;
  };

  type AboutSection = {
    title : Text;
    description : Text;
    benefits : [Text];
  };

  type MetaInfo = {
    title : Text;
    description : Text;
    keywords : [Text];
  };

  type LandingPageContent = {
    hero : HeroSection;
    about : AboutSection;
    meta : MetaInfo;
  };

  type AutomationStatus = {
    automationEnabled : Bool;
    lastMetaUpdate : Nat;
    testimonialIndex : Nat;
  };

  type OldActor = {
    accessControlState : AccessControl.AccessControlState;
    pageVisits : Nat;
    referralClicks : Nat;
    content : LandingPageContent;
    testimonials : Map.Map<Nat, Testimonial>;
    automationStatus : AutomationStatus;
  };

  type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    pageVisits : Nat;
    referralClicks : Nat;
    pageName : Text;
    buttonUrl : Text;
    content : LandingPageContent;
    testimonials : Map.Map<Nat, Testimonial>;
    automationStatus : AutomationStatus;
  };

  public func run(old : OldActor) : NewActor {
    {
      old with
      pageName = "Referral Program";
      buttonUrl = "https://example.com/signup";
    };
  };
};

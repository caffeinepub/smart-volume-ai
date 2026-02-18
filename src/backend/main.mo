import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User settings type
  public type AudioSettings = {
    autoVolumeEnabled : Bool;
    soundEnhancementEnabled : Bool;
    speakerVolumePercent : Nat8;
    headphoneVolumePercent : Nat8;
    bluetoothVolumePercent : Nat8;
  };

  // User profile type (required by frontend)
  public type UserProfile = {
    name : Text;
  };

  module AudioSettings {
    public func defaultSettings() : AudioSettings {
      {
        autoVolumeEnabled = true;
        soundEnhancementEnabled = true;
        speakerVolumePercent = 60;
        headphoneVolumePercent = 50;
        bluetoothVolumePercent = 70;
      };
    };
  };

  // Persistent storage for user settings
  let userAudioSettings = Map.empty<Principal, AudioSettings>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // User profile management (required by frontend)
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Get settings for the current authenticated user
  public query ({ caller }) func getCallerAudioSettings() : async AudioSettings {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access audio settings");
    };
    switch (userAudioSettings.get(caller)) {
      case (?settings) { settings };
      case (null) { AudioSettings.defaultSettings() };
    };
  };

  // Set or update settings for current user
  public shared ({ caller }) func saveCallerAudioSettings(settings : AudioSettings) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save audio settings");
    };
    userAudioSettings.add(caller, settings);
  };

  // Get audio settings for a specific user (admin only)
  public query ({ caller }) func getUserAudioSettings(user : Principal) : async AudioSettings {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view other users' audio settings");
    };
    switch (userAudioSettings.get(user)) {
      case (?settings) { settings };
      case (null) { Runtime.trap("No audio settings found for user") };
    };
  };
};

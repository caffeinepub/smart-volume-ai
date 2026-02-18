# Specification

## Summary
**Goal:** Clarify in the signed-in UI that this Internet Computer web app cannot generate or provide a downloadable Android APK.

**Planned changes:**
- Add clear, readable copy near the existing platform limitation notice (e.g., in or directly below PlatformLimitationNotice) stating that an APK cannot be generated/downloaded from this web app and would require a separate native Android build pipeline outside this project.
- Ensure no misleading “Download APK” link/button is presented (or, if present, it is clearly disabled and labeled as unavailable).

**User-visible outcome:** Signed-in users see an explicit note explaining that an Android APK download is not available from this app, preventing confusion or expectation of an APK download.

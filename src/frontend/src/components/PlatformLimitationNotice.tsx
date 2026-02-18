import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function PlatformLimitationNotice() {
  return (
    <Alert className="border-muted-foreground/20">
      <Info className="h-5 w-5 text-muted-foreground" />
      <AlertTitle className="text-base font-semibold">Platform Limitation</AlertTitle>
      <AlertDescription className="text-sm text-muted-foreground leading-relaxed mt-2 space-y-3">
        <p>
          This web application runs on the Internet Computer blockchain and functions as a settings
          dashboard. Browser-based applications cannot control Android device volume, detect media
          playback, or apply system audio effects (AudioManager, MediaSessionManager,
          LoudnessEnhancer, BassBoost). These capabilities require native Android development with
          system-level permissions. The settings you configure here are stored securely on-chain and
          could be used by a future native Android companion app.
        </p>
        <p>
          <strong>Note:</strong> This Internet Computer web app cannot generate or distribute an Android APK file. 
          Creating an APK requires a separate native Android build pipeline (Android Studio, Kotlin/Java, Gradle) 
          that is outside the scope of this blockchain-based web application project.
        </p>
      </AlertDescription>
    </Alert>
  );
}

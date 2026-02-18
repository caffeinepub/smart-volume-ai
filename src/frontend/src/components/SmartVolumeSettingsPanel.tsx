import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetCallerAudioSettings, useSaveCallerAudioSettings } from '../hooks/useAudioSettings';
import { Loader2, Speaker, Headphones, Bluetooth } from 'lucide-react';

export default function SmartVolumeSettingsPanel() {
  const { data: settings, isLoading } = useGetCallerAudioSettings();
  const { mutate: saveSettings, isPending } = useSaveCallerAudioSettings();

  // Local state for immediate UI updates
  const [autoVolumeEnabled, setAutoVolumeEnabled] = useState(true);
  const [soundEnhancementEnabled, setSoundEnhancementEnabled] = useState(true);
  const [speakerVolume, setSpeakerVolume] = useState(60);
  const [headphoneVolume, setHeadphoneVolume] = useState(50);
  const [bluetoothVolume, setBluetoothVolume] = useState(70);

  // Sync with backend data when loaded
  useEffect(() => {
    if (settings) {
      setAutoVolumeEnabled(settings.autoVolumeEnabled);
      setSoundEnhancementEnabled(settings.soundEnhancementEnabled);
      setSpeakerVolume(settings.speakerVolumePercent);
      setHeadphoneVolume(settings.headphoneVolumePercent);
      setBluetoothVolume(settings.bluetoothVolumePercent);
    }
  }, [settings]);

  const handleSave = () => {
    saveSettings({
      autoVolumeEnabled,
      soundEnhancementEnabled,
      speakerVolumePercent: speakerVolume,
      headphoneVolumePercent: headphoneVolume,
      bluetoothVolumePercent: bluetoothVolume,
    });
  };

  // Auto-save on any change (debounced via mutation)
  useEffect(() => {
    if (settings) {
      const timer = setTimeout(() => {
        handleSave();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [autoVolumeEnabled, soundEnhancementEnabled, speakerVolume, headphoneVolume, bluetoothVolume]);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent className="space-y-6">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Audio Settings</CardTitle>
            <CardDescription>Configure your volume preferences and enhancements</CardDescription>
          </div>
          {isPending && <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />}
        </div>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Toggles Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
            <div className="space-y-0.5">
              <Label htmlFor="auto-volume" className="text-base font-medium cursor-pointer">
                Auto Volume
              </Label>
              <p className="text-sm text-muted-foreground">
                Automatically adjust volume based on output device
              </p>
            </div>
            <Switch
              id="auto-volume"
              checked={autoVolumeEnabled}
              onCheckedChange={setAutoVolumeEnabled}
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-card hover:bg-accent/5 transition-colors">
            <div className="space-y-0.5">
              <Label htmlFor="sound-enhancement" className="text-base font-medium cursor-pointer">
                Sound Enhancement
              </Label>
              <p className="text-sm text-muted-foreground">
                Enable loudness enhancement and bass boost
              </p>
            </div>
            <Switch
              id="sound-enhancement"
              checked={soundEnhancementEnabled}
              onCheckedChange={setSoundEnhancementEnabled}
            />
          </div>
        </div>

        {/* Volume Sliders Section */}
        <div className="space-y-6 pt-4">
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">
            Volume Levels by Device
          </h3>

          {/* Speaker Volume */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Speaker className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="speaker-volume" className="text-sm font-medium">
                  Speaker volume
                </Label>
              </div>
              <span className="text-sm font-semibold text-accent-foreground min-w-[3ch] text-right">
                {speakerVolume}%
              </span>
            </div>
            <Slider
              id="speaker-volume"
              value={[speakerVolume]}
              onValueChange={(value) => setSpeakerVolume(value[0])}
              min={0}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          {/* Headphone Volume */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Headphones className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="headphone-volume" className="text-sm font-medium">
                  Headphone volume
                </Label>
              </div>
              <span className="text-sm font-semibold text-accent-foreground min-w-[3ch] text-right">
                {headphoneVolume}%
              </span>
            </div>
            <Slider
              id="headphone-volume"
              value={[headphoneVolume]}
              onValueChange={(value) => setHeadphoneVolume(value[0])}
              min={0}
              max={100}
              step={1}
              className="w-full"
            />
          </div>

          {/* Bluetooth Volume */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bluetooth className="w-4 h-4 text-muted-foreground" />
                <Label htmlFor="bluetooth-volume" className="text-sm font-medium">
                  Bluetooth volume
                </Label>
              </div>
              <span className="text-sm font-semibold text-accent-foreground min-w-[3ch] text-right">
                {bluetoothVolume}%
              </span>
            </div>
            <Slider
              id="bluetooth-volume"
              value={[bluetoothVolume]}
              onValueChange={(value) => setBluetoothVolume(value[0])}
              min={0}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

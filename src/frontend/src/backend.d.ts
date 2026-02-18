import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface AudioSettings {
    headphoneVolumePercent: number;
    autoVolumeEnabled: boolean;
    soundEnhancementEnabled: boolean;
    speakerVolumePercent: number;
    bluetoothVolumePercent: number;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerAudioSettings(): Promise<AudioSettings>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserAudioSettings(user: Principal): Promise<AudioSettings>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerAudioSettings(settings: AudioSettings): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}

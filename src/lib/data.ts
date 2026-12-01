import type { ComponentType } from "svelte";
import { Cpu, Languages, Shield } from "lucide-svelte";

export interface FeatureItem {
  key: "memory" | "languages" | "privacy";
  icon: ComponentType;
}

export interface CommandItem {
  key: "chat" | "language" | "clearMemory" | "help";
  name: string;
}

export interface PrivacySection {
  key: "collection" | "usage" | "retention" | "security";
  itemKeys?: ("userId" | "language" | "history" | "preferences")[];
  codeHighlight?: string;
}

export interface TermsSection {
  key: "acceptance" | "service" | "obligations" | "disclaimer";
}

export const FEATURES: FeatureItem[] = [
  { key: "memory", icon: Cpu },
  { key: "languages", icon: Languages },
  { key: "privacy", icon: Shield },
];

export const COMMANDS: CommandItem[] = [
  { key: "chat", name: "/chat [message]" },
  { key: "language", name: "/language [code]" },
  { key: "clearMemory", name: "/clear-memory" },
  { key: "help", name: "/help" },
];

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    key: "collection",
    itemKeys: ["userId", "language", "history", "preferences"],
  },
  { key: "usage" },
  { key: "retention", codeHighlight: "/clear-memory" },
  { key: "security" },
];

export const TERMS_SECTIONS: TermsSection[] = [
  { key: "acceptance" },
  { key: "service" },
  { key: "obligations" },
  { key: "disclaimer" },
];

import {
  Bot,
  Container,
  Coffee,
  Gamepad2,
  Github,
  Globe,
  Home,
  Layout,
  Link2,
  Linkedin,
  Mail,
  MessageSquare,
  Music,
  Palette,
  Play,
  Server,
  Twitter,
  type LucideIcon,
} from 'lucide-react';

import { TelegramIcon } from '@/components/icons/TelegramIcon';

/**
 * Registry mapping the icon names used in `src/data/profile.ts` to icon
 * components. Keeps the data file free of JSX while allowing icons to be
 * swapped by editing a single map.
 */
export const iconRegistry: Record<string, LucideIcon> = {
  bot: Bot,
  container: Container,
  coffee: Coffee,
  gamepad: Gamepad2,
  github: Github,
  globe: Globe,
  home: Home,
  layout: Layout,
  link: Link2,
  linkedin: Linkedin,
  mail: Mail,
  messageSquare: MessageSquare,
  music: Music,
  palette: Palette,
  play: Play,
  server: Server,
  telegram: TelegramIcon,
  twitter: Twitter,
};

export function getIcon(name: string): LucideIcon {
  return iconRegistry[name] ?? Server;
}

import {
  Bot,
  Container,
  Coffee,
  Gamepad2,
  Github,
  Globe,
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

/**
 * Registry mapping the icon names used in `src/data/profile.ts` to lucide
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
  layout: Layout,
  link: Link2,
  linkedin: Linkedin,
  mail: Mail,
  messageSquare: MessageSquare,
  music: Music,
  palette: Palette,
  play: Play,
  server: Server,
  twitter: Twitter,
};

export function getIcon(name: string): LucideIcon {
  return iconRegistry[name] ?? Server;
}

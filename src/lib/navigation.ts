import {
  BookOpen,
  Goal,
  LayoutGrid,
  Settings,
  Trophy,
  UserRound,
} from "lucide-react";

export const navigationItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { label: "My Profile-Short", href: "/profile", icon: UserRound },
  { label: "Goal", href: "/yearly-goals", icon: Goal },
  { label: "Achievements", href: "/achievements", icon: Trophy },
  { label: "My Learning", href: "/my-learning", icon: BookOpen },
  { label: "Settings", href: "/settings", icon: Settings },
] as const;

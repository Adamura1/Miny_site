import {
  House,
  Factory,
  Hotel,
  Network,
  Sun,
  Layers,
  FileCheck,
  Headset,
  Thermometer,
  KeyRound,
  ShieldCheck,
  Lightbulb,
  Video,
  SlidersHorizontal,
  Smartphone,
  Mic,
  Hand,
  DoorOpen,
  CalendarCheck,
  Wifi,
  Printer,
  Activity,
  Zap,
  Cpu,
  PenTool,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  House,
  Factory,
  Hotel,
  Network,
  Sun,
  Layers,
  FileCheck,
  Headset,
  Thermometer,
  KeyRound,
  ShieldCheck,
  Lightbulb,
  Video,
  SlidersHorizontal,
  Smartphone,
  Mic,
  Hand,
  DoorOpen,
  CalendarCheck,
  Wifi,
  Printer,
  Activity,
  Zap,
  Cpu,
  PenTool,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = map[name] ?? Layers;
  return <Cmp className={className} aria-hidden="true" />;
}

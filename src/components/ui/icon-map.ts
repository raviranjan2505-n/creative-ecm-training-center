import {
  ScanLine,
  CircuitBoard,
  Cpu,
  KeyRound,
  ShieldAlert,
  Activity,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

export type IconName =
  | "scan"
  | "board"
  | "cpu"
  | "key"
  | "airbag"
  | "sensor"
  | "graduation";

export const serviceIconMap: Record<IconName, LucideIcon> = {
  scan: ScanLine,
  board: CircuitBoard,
  cpu: Cpu,
  key: KeyRound,
  airbag: ShieldAlert,
  sensor: Activity,
  graduation: GraduationCap,
};

import { ClipboardList, Flag, Play, ShieldCheck, Zap } from "lucide-react";

export const AVAILABLE_ACTIONS = [
  { id: "send-email", label: "Send Email via SMTP" },
  { id: "generate-pdf", label: "Generate PDF Document" },
  { id: "slack-msg", label: "Send Slack Notification" },
];

export const SIDE_BAR_NODE_ITEMS = [
  {
    type: "start",
    label: "Start Node",
    icon: Play,
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    type: "task",
    label: "Task Node",
    icon: ClipboardList,
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    type: "approval",
    label: "Approval Step",
    icon: ShieldCheck,
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    type: "automated",
    label: "Automated Node",
    icon: Zap,
    color: "text-indigo-600",
    bg: "bg-indigo-100",
  },
  {
    type: "end",
    label: "End Node",
    icon: Flag,
    color: "text-red-600",
    bg: "bg-red-100",
  },
];

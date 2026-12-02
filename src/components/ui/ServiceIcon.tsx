import React from "react";
import {
  Code2,
  Landmark,
  Network,
  Workflow,
  Compass,
  ShieldCheck,
  Target,
  Layers,
  Cpu,
  Plug,
  Users,
  LifeBuoy,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";
import type { WhyChooseItem } from "@/data/company";

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "workflow":
      return <Workflow className={className} aria-hidden="true" />;
    case "compass":
      return <Compass className={className} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

export function WhyChooseIcon({
  name,
  className = "h-5 w-5",
}: {
  name: WhyChooseItem["icon"];
  className?: string;
}) {
  switch (name) {
    case "target":
      return <Target className={className} aria-hidden="true" />;
    case "layers":
      return <Layers className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "plug":
      return <Plug className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "lifeBuoy":
      return <LifeBuoy className={className} aria-hidden="true" />;
  }
}

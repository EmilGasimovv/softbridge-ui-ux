import * as React from "react";
import { Droplets, Flame, Users, Trees, Clock, Sparkles } from "lucide-react";
import { FeatureItem } from "@/types/landing";
import { Section } from "@/components/ui/section";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const iconMap = {
  droplets: Droplets,
  flame: Flame,
  users: Users,
  trees: Trees,
  clock: Clock,
  sparkles: Sparkles,
};

export interface FeatureGridProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  features: FeatureItem[];
}

export function FeatureGrid({
  id = "about",
  eyebrow = "Niyə bura?",
  title,
  subtitle,
  features,
}: FeatureGridProps) {
  return (
    <Section id={id} eyebrow={eyebrow} title={title} subtitle={subtitle}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item) => {
          const Icon = item.iconName ? iconMap[item.iconName] : Sparkles;
          return (
            <Card key={item.id} className="hover:border-[#1B4332]/30">
              <CardHeader className="pb-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1B4332]/10 text-[#1B4332]">
                    <Icon className="h-5 w-5" />
                  </div>
                  {item.tag && <Badge variant="outline">{item.tag}</Badge>}
                </div>
                <CardTitle className="text-base">{item.title}</CardTitle>
                <CardDescription className="pt-1">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}

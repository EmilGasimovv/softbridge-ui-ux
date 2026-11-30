"use client";

import * as React from "react";
import { MessageCircle } from "lucide-react";
import { MenuCategory, MenuItem } from "@/types/landing";
import { formatPrice, buildWhatsAppUrl } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface MenuShowcaseProps {
  id?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  categories: MenuCategory[];
  items: MenuItem[];
  whatsappPhone?: string;
}

export function MenuShowcase({
  id = "menu",
  eyebrow = "Menyu",
  title,
  subtitle,
  categories,
  items,
  whatsappPhone,
}: MenuShowcaseProps) {
  const defaultCategory = categories[0]?.id ?? "";

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      muted
    >
      <Tabs defaultValue={defaultCategory}>
        <TabsList>
          {categories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id}>
              {cat.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => {
          const categoryItems = items.filter(
            (item) => item.categoryId === cat.id
          );

          return (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryItems.map((dish) => {
                  const inquiryLink = whatsappPhone
                    ? buildWhatsAppUrl(
                        whatsappPhone,
                        `Salam, menyudakı "${dish.name}" haqqında məlumat və rezervasiya üçün yazıram.`
                      )
                    : undefined;

                  return (
                    <Card
                      key={dish.id}
                      className="flex flex-col justify-between overflow-hidden hover:border-[#1B4332]/30"
                    >
                      <div>
                        {dish.imageUrl && (
                          <img
                            src={dish.imageUrl}
                            alt={dish.name}
                            className="aspect-[16/10] w-full object-cover"
                          />
                        )}
                        <CardHeader>
                          <div className="flex items-start justify-between gap-2">
                            <CardTitle className="text-base">
                              {dish.name}
                            </CardTitle>
                            {dish.badge && (
                              <Badge variant="accent">{dish.badge}</Badge>
                            )}
                          </div>
                          <CardDescription>{dish.description}</CardDescription>
                        </CardHeader>
                      </div>

                      <CardFooter>
                        <div>
                          <span className="text-sm font-semibold text-[#1B4332]">
                            {formatPrice(
                              dish.price,
                              "AZN",
                              dish.priceNote || "Qiymət dəqiqləşdirilir"
                            )}
                          </span>
                          {dish.portion && (
                            <span className="ml-2 text-xs text-[#52525B]">
                              • {dish.portion}
                            </span>
                          )}
                        </div>

                        {inquiryLink && (
                          <a href={inquiryLink} target="_blank" rel="noreferrer">
                            <Button size="sm" variant="ghost">
                              <MessageCircle className="h-3.5 w-3.5 text-[#1B4332]" />
                              Soruş
                            </Button>
                          </a>
                        )}
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </Section>
  );
}

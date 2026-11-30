import * as React from "react";
import { MapPin, Clock, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { ContactInfo } from "@/types/landing";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Section } from "@/components/ui/section";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface ContactSectionProps {
  id?: string;
  contact: ContactInfo;
}

export function ContactSection({ id = "contact", contact }: ContactSectionProps) {
  const whatsappHref = buildWhatsAppUrl(
    contact.whatsappPhone,
    contact.whatsappDefaultMessage
  );

  return (
    <Section
      id={id}
      eyebrow="Əlaqə və Ünvan"
      title="Qonağımız olun"
      subtitle="Masa rezervasiyası, ailəvi məclislər və yol istiqaməti üçün birbaşa əlaqə saxlaya bilərsiniz."
      muted
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardContent className="space-y-5 p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B4332]/10 text-[#1B4332]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#52525B]">
                  Ünvan
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#18181B]">
                  {contact.city}, {contact.address}
                </p>
                {contact.directionsNote && (
                  <p className="mt-1 text-xs text-[#52525B]">
                    {contact.directionsNote}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B4332]/10 text-[#1B4332]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#52525B]">
                  İş saatları
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#18181B]">
                  {contact.workingHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B4332]/10 text-[#1B4332]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-[#52525B]">
                  Telefon
                </p>
                <a
                  href={`tel:${contact.phoneRaw}`}
                  className="mt-0.5 inline-block text-sm font-semibold text-[#18181B] hover:text-[#1B4332]"
                >
                  {contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1"
              >
                <Button fullWidth variant="primary">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp ilə yaz
                </Button>
              </a>
              <a href={`tel:${contact.phoneRaw}`} className="flex-1">
                <Button fullWidth variant="outline">
                  <Phone className="h-4 w-4" />
                  Zəng et
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>

        <div className="overflow-hidden rounded-2xl border border-[#18181B]/10 bg-white lg:col-span-6">
          {contact.mapEmbedUrl ? (
            <iframe
              src={contact.mapEmbedUrl}
              title={`${contact.brandName} xəritə`}
              className="h-full min-h-[290px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-full min-h-[290px] flex-col items-center justify-center bg-[#F3F1EC] p-6 text-center">
              <MapPin className="h-8 w-8 text-[#1B4332]" />
              <p className="mt-3 text-sm font-semibold text-[#18181B]">
                {contact.city} — Xəritə Bloku
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#52525B]">
                Google Maps embed URL və ya birbaşa naviqasiya linki buraya
                əlavə olunur.
              </p>
              {contact.mapExternalUrl && (
                <a
                  href={contact.mapExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4"
                >
                  <Button size="sm" variant="outline">
                    Xəritədə aç
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}

import { siteConfig } from '@/data/site';

// The WhatsApp click-to-chat link, its message pre-filled. With an ad click ID the message carries it
// as a reference, so Innertech can tell which chats came from Google Ads.
export const whatsappHref = (gclid?: string) => {
  const { number, message } = siteConfig.whatsapp;
  const text = gclid ? `${message} (Ref: ${gclid})` : message;

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
};

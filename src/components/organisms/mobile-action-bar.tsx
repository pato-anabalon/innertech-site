import { MessageCircle, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { buttonClassName } from '@/components/atoms/button-link';
import { WhatsAppLink } from '@/components/molecules/whatsapp-link';
import { mainPhone } from '@/data/site';

// The one sticky control on a phone: Call and WhatsApp side by side at the foot of the screen, on
// every page. The cookie bar sits just above it. Hidden from tablet landscape up, where the rail
// carries the number. A spacer after the page keeps the footer's last line clear of it.
export function MobileActionBar() {
  const t = useTranslations('actionBar');

  return (
    <>
      <div aria-hidden="true" className="h-[var(--action-bar-height)] bg-black lg:hidden" />
      <nav
        data-testid="mobile-action-bar"
        aria-label={t('label')}
        className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 gap-2 bg-ink/90 px-[var(--gutter)] pt-2 pb-[calc(8px+env(safe-area-inset-bottom))] ring-1 ring-white/10 backdrop-blur-md lg:hidden"
      >
        <a
          data-testid="mobile-action-bar-call"
          href={mainPhone.href}
          aria-label={`${t('call')} ${mainPhone.display}`}
          className={buttonClassName('accent', 'gap-2 px-3')}
        >
          <Phone className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="tabular truncate">{mainPhone.display}</span>
        </a>
        <WhatsAppLink testId="mobile-action-bar-whatsapp" className={buttonClassName('glass', 'gap-2 px-3')}>
          <MessageCircle className="size-[18px] shrink-0" aria-hidden="true" />
          <span className="truncate">{t('whatsapp')}</span>
        </WhatsAppLink>
      </nav>
    </>
  );
}

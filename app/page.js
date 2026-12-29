import markup from '@/components/landingMarkup';
import DesignInteractions from '@/components/DesignInteractions';
import FaqChatbot from '@/components/FaqChatbot';
import SiteChrome from '@/components/SiteChrome';
import StructuredData from '@/components/StructuredData';
import { leakFinderUrl, applyUrl } from '@/lib/config';
import {
  getClientFeedbackNavItem,
  getClientFeedbackMobileNavItem,
  getClientFeedbackFooterItem,
  renderClientFeedbackSection,
} from '@/lib/testimonials';

function enhance(html) {
  return html
    .split('__LEAK_FINDER_URL__')
    .join(leakFinderUrl)
    .split('__APPLY_URL__')
    .join(applyUrl)
    .split('__NAV_FEEDBACK_ITEM__')
    .join(getClientFeedbackNavItem())
    .split('__MOBILE_NAV_FEEDBACK_ITEM__')
    .join(getClientFeedbackMobileNavItem())
    .split('__FOOTER_FEEDBACK_ITEM__')
    .join(getClientFeedbackFooterItem())
    .split('__CLIENT_FEEDBACK_SECTION__')
    .join(renderClientFeedbackSection());
}

export default function Page() {
  const html = enhance(markup);
  return (
    <>
      <StructuredData />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <DesignInteractions />
      <FaqChatbot />
      <SiteChrome />
    </>
  );
}

import markup from '@/components/landingMarkup';
import DesignInteractions from '@/components/DesignInteractions';
import SiteChrome from '@/components/SiteChrome';
import StructuredData from '@/components/StructuredData';
import { leakFinderUrl } from '@/lib/config';

function enhance(html) {
  return html.split('__LEAK_FINDER_URL__').join(leakFinderUrl);
}

export default function Page() {
  const html = enhance(markup);
  return (
    <>
      <StructuredData />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <DesignInteractions />
      <SiteChrome />
    </>
  );
}

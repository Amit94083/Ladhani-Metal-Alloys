import { useEffect } from 'react';

const DEFAULT_TITLE = 'Ladhani Metal Alloys | Stockists & Suppliers of Ferrous & Non-Ferrous Metals';
const DEFAULT_DESCRIPTION =
  'ISO 9001:2015 Certified stockists and suppliers of Mild Steel, Stainless Steel, Alloy Steel, Aluminium, Brass, Copper, Bronze, Pipes, Sheets, Coils, and Roofing Sheets in Bilimora, Gujarat.';

export function usePageSeo({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | Ladhani Metal Alloys` : DEFAULT_TITLE;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description || DEFAULT_DESCRIPTION);
    }
    return () => {
      document.title = DEFAULT_TITLE;
      if (metaDesc) {
        metaDesc.setAttribute('content', DEFAULT_DESCRIPTION);
      }
    };
  }, [title, description]);
}

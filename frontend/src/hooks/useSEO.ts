import { useEffect } from 'react';

const SITE_URL = 'https://www.lqaly.com';
const DEFAULT_TITLE = 'Lqaly - Immobilier au Maroc | Appartements, Villas et Guides Locaux';
const DEFAULT_DESCRIPTION = 'Découvrez des appartements, villas et maisons à vendre ou à louer au Maroc ainsi que nos guides immobiliers locaux sur Lqaly.';
const DEFAULT_IMAGE = `${SITE_URL}/Logo_new.png`;

interface SEOProps {
  title?: string;
  description?: string;
  /** Absolute URL to the OG/Twitter card image. Defaults to /Logo_new.png */
  image?: string;
  /** Canonical URL. Defaults to https://www.lqaly.com + current pathname */
  url?: string;
  type?: 'website' | 'article';
}

function setMeta(selector: string, attr: string, value: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, value);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setOG(property: string, content: string) {
  setMeta(`meta[property="${property}"]`, 'property', property, content);
}

function setTwitter(name: string, content: string) {
  setMeta(`meta[name="${name}"]`, 'name', name, content);
}

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

export function useSEO({ title, description, image, url, type = 'website' }: SEOProps) {
  useEffect(() => {
    const fullTitle = title
      ? (title.includes('Lqaly') ? title : `${title} | Lqaly`)
      : DEFAULT_TITLE;
    const desc = description || DEFAULT_DESCRIPTION;
    const ogImage = image || DEFAULT_IMAGE;
    const canonical = url || `${SITE_URL}${window.location.pathname === '/' ? '' : window.location.pathname}`;

    document.title = fullTitle;
    setMeta('meta[name="description"]', 'name', 'description', desc);

    setOG('og:title', fullTitle);
    setOG('og:description', desc);
    setOG('og:image', ogImage);
    setOG('og:url', canonical);
    setOG('og:type', type);

    setTwitter('twitter:title', fullTitle);
    setTwitter('twitter:description', desc);
    setTwitter('twitter:image', ogImage);

    setCanonical(canonical);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('meta[name="description"]', 'name', 'description', DEFAULT_DESCRIPTION);
      setOG('og:title', DEFAULT_TITLE);
      setOG('og:description', DEFAULT_DESCRIPTION);
      setOG('og:image', DEFAULT_IMAGE);
      setOG('og:url', SITE_URL);
      setOG('og:type', 'website');
      setTwitter('twitter:title', DEFAULT_TITLE);
      setTwitter('twitter:description', DEFAULT_DESCRIPTION);
      setTwitter('twitter:image', DEFAULT_IMAGE);
      setCanonical(SITE_URL);
    };
  }, [title, description, image, url, type]);
}

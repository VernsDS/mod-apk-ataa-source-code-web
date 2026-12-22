import { useEffect } from 'react';
import { SITE_CONFIG, type ModRelease } from '../data/mods';

interface SeoMetaOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  mod?: ModRelease;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function usePageSeo({ title, description, path, noIndex = false, mod }: SeoMetaOptions) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_CONFIG.canonicalBase}${normalizedPath}`;
    const ogImage = mod
      ? `${SITE_CONFIG.canonicalBase}${mod.coverImage}`
      : `${SITE_CONFIG.canonicalBase}/assets/aistudio/image_24c960bf.png`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', ogImage);

    const scriptId = 'ataadev-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const graph: Record<string, unknown>[] = [
      {
        '@type': 'WebSite',
        name: SITE_CONFIG.brand,
        url: `${SITE_CONFIG.canonicalBase}/`,
        description: SITE_CONFIG.siteDescription,
      },
      {
        '@type': 'Organization',
        name: SITE_CONFIG.brand,
        url: `${SITE_CONFIG.canonicalBase}/`,
        email: SITE_CONFIG.contact.email,
        sameAs: [SITE_CONFIG.contact.telegramUrl, SITE_CONFIG.contact.botUrl],
      },
    ];

    if (mod) {
      const appNode: Record<string, unknown> = {
        '@type': 'SoftwareApplication',
        name: mod.name,
        operatingSystem: 'Android',
        applicationCategory: 'GameApplication',
        url: canonicalUrl,
        description: mod.tagline,
        image: ogImage,
        author: mod.modBy
          ? { '@type': 'Person', name: mod.modBy }
          : { '@type': 'Organization', name: SITE_CONFIG.brand },
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
        },
      };
      if (mod.version) {
        appNode.softwareVersion =
          mod.versionCode !== undefined
            ? `${mod.version} (${mod.versionCode})`
            : mod.version;
      }
      if (mod.sizeBytes !== undefined) {
        appNode.fileSize = `${mod.sizeBytes} B`;
      }
      graph.push(appNode);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, noIndex, mod]);
}

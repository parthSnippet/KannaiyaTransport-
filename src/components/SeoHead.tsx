import { useEffect } from 'react';
import { PageSeoEntry, RoutePath } from '../config/seoConfig';
import { BRANCHES, COMPANY_INFO, FAQS, FLEET_VEHICLES, SERVICES } from '../data/transportData';

interface SeoHeadProps {
  seo: PageSeoEntry;
  currentPath: RoutePath;
}

function setMetaTag(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function buildStructuredData(seo: PageSeoEntry, currentPath: RoutePath, originUrl: string) {
  const canonicalUrl = `${originUrl}${currentPath === '/' ? '' : currentPath}`;

  const organizationNode = {
    '@type': 'MovingCompany',
    '@id': `${originUrl}/#organization`,
    name: COMPANY_INFO.brandFull,
    alternateName: COMPANY_INFO.brandShort,
    url: originUrl,
    logo: `${originUrl}/assets/aistudio/logo_256d6a20.webp`,
    image: `${originUrl}${seo.ogImage}`,
    foundingDate: COMPANY_INFO.established,
    telephone: COMPANY_INFO.primaryPhone,
    email: COMPANY_INFO.email,
    description: seo.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Sahyog Estate, National Highway 8C, Sarkhej',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      postalCode: '382210',
      addressCountry: 'IN',
    },
    areaServed: ['Gujarat', 'Maharashtra', 'Rajasthan', 'India'],
  };

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: originUrl,
      },
      ...(currentPath !== '/'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: seo.label,
              item: canonicalUrl,
            },
          ]
        : []),
    ],
  };

  const pageNodes: Record<string, unknown>[] = [organizationNode, breadcrumbNode];

  if (currentPath === '/') {
    pageNodes.push({
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  } else if (currentPath === '/services') {
    pageNodes.push({
      '@type': 'ItemList',
      name: 'Shree Kanaiya Transport Freight Services',
      itemListElement: SERVICES.map((svc, idx) => ({
        '@type': 'Service',
        position: idx + 1,
        name: svc.title,
        description: svc.summary,
        provider: { '@id': `${originUrl}/#organization` },
        areaServed: 'Gujarat & Pan-India',
      })),
    });
  } else if (currentPath === '/fleet') {
    pageNodes.push({
      '@type': 'ItemList',
      name: 'Commercial Transport Fleet',
      itemListElement: FLEET_VEHICLES.map((veh, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${veh.name} (${veh.payload})`,
        description: veh.bestFor,
      })),
    });
  } else if (currentPath === '/branches') {
    pageNodes.push({
      '@type': 'ItemList',
      name: 'Kanaiya Transport Gujarat Branch Network',
      itemListElement: BRANCHES.slice(0, 8).map((b, idx) => ({
        '@type': 'LocalBusiness',
        position: idx + 1,
        name: `Shree Kanaiya Transport – ${b.city}`,
        telephone: b.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.address,
          addressRegion: 'Gujarat',
          addressCountry: 'IN',
        },
      })),
    });
  } else {
    pageNodes.push({
      '@type': seo.schemaType,
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': pageNodes,
  };
}

export function SeoHead({ seo, currentPath }: SeoHeadProps) {
  useEffect(() => {
    const originUrl = window.location.origin;
    const canonicalUrl = `${originUrl}${currentPath === '/' ? '' : currentPath}`;
    const fullOgImage = seo.ogImage.startsWith('http') ? seo.ogImage : `${originUrl}${seo.ogImage}`;

    document.title = seo.title;

    setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', seo.keywords);

    // OpenGraph
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', COMPANY_INFO.brandFull);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', fullOgImage);

    // Twitter
    setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.twitterTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.twitterDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', fullOgImage);

    // Canonical Link
    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Structured Data JSON-LD
    let ldScript = document.head.querySelector<HTMLScriptElement>('#kanaiya-structured-data');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'kanaiya-structured-data';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(buildStructuredData(seo, currentPath, originUrl));
  }, [seo, currentPath]);

  return null;
}

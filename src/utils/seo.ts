/**
 * Centralized utility for premium level Search Engine Optimization (SEO).
 * Dynamically updates the browser tab title, meta keywords, meta description,
 * OpenGraph tags, Twitter Card tags, and JSON-LD structured data on route transition.
 */
export interface SEOOptions {
  title: string;
  desc: string;
  keywords?: string[] | string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  schema?: Record<string, any>;
}

export const updateSEO = (optionsOrTitle: string | SEOOptions, description?: string) => {
  let title = '';
  let desc = '';
  let keywords: string[] = [];
  let image = 'https://search.rizqara.tech/logo.png'; // fallback branding image
  let url = window.location.href;
  let type = 'website';
  let schema: any = null;

  if (typeof optionsOrTitle === 'object') {
    title = optionsOrTitle.title;
    desc = optionsOrTitle.desc;
    if (optionsOrTitle.keywords) {
      keywords = Array.isArray(optionsOrTitle.keywords) 
        ? optionsOrTitle.keywords 
        : optionsOrTitle.keywords.split(',').map(k => k.trim());
    }
    if (optionsOrTitle.image) image = optionsOrTitle.image;
    if (optionsOrTitle.url) url = optionsOrTitle.url;
    if (optionsOrTitle.type) type = optionsOrTitle.type;
    if (optionsOrTitle.schema) schema = optionsOrTitle.schema;
  } else {
    title = optionsOrTitle;
    desc = description || '';
  }

  // 1. Update browser page title
  document.title = title;

  // Helper function to set or create meta tags
  const setMetaTag = (attrName: string, attrVal: string, content: string) => {
    let el = document.querySelector(`meta[${attrName}="${attrVal}"]`);
    if (el) {
      el.setAttribute('content', content);
    } else {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      el.setAttribute('content', content);
      document.head.appendChild(el);
    }
  };

  // 2. Meta Description
  setMetaTag('name', 'description', desc);

  // 3. Meta Keywords (Highly rank keywords for search indexing)
  if (keywords.length > 0) {
    setMetaTag('name', 'keywords', keywords.join(', '));
  } else {
    // Standard high-ranking search terms for Rizqara
    const defaultKeywords = [
      "rizqara", "rizqara search", "rizqara tech", "rizqara group",
      "privacy search engine", "royestheking", "secure search", "aurangzeb sunny"
    ];
    setMetaTag('name', 'keywords', defaultKeywords.join(', '));
  }

  // 4. OpenGraph Tags
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', desc);
  setMetaTag('property', 'og:type', type);
  setMetaTag('property', 'og:url', url);
  setMetaTag('property', 'og:image', image);
  setMetaTag('property', 'og:site_name', 'Rizqara Ecosystem');

  // 5. Twitter Card Tags
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', desc);
  setMetaTag('name', 'twitter:image', image);

  // 6. JSON-LD Structured Data for rich search snippets
  let scriptEl = document.getElementById('json-ld-seo') as HTMLScriptElement | null;
  if (schema) {
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'json-ld-seo';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schema);
  } else {
    // If no custom schema provided, create a default Website/Organization schema
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'json-ld-seo';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    const defaultSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": "Rizqara",
      "url": "https://search.rizqara.tech",
      "description": desc,
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://search.rizqara.tech/?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    };
    scriptEl.textContent = JSON.stringify(defaultSchema);
  }
};

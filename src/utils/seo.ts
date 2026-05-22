/**
 * Centralized utility for premium level Search Engine Optimization (SEO).
 * Dynamically updates the browser tab title and meta description tag on route transition.
 */
export const updateSEO = (title: string, desc: string) => {
  // Update browser page title
  document.title = title;

  // Update or insert HTML meta description tag
  let metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', desc);
  } else {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    metaDesc.setAttribute('content', desc);
    document.head.appendChild(metaDesc);
  }
};

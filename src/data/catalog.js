import productsData from './products.json';
import marquesData from './marques.json';

/**
 * Generates a URL-safe slug from a product name as a fallback when no explicit slug is provided.
 */
export function slugifyProductName(name = '') {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const brandByProductSlug = new Map();
for (const marque of marquesData) {
  for (const item of marque.products || []) {
    const itemSlug = item.slug || slugifyProductName(item.name);
    brandByProductSlug.set(itemSlug, {
      id: marque.id,
      name: marque.name,
      logo: marque.logo || null,
      regulatory_text: marque.regulatory_text || null,
    });
  }
}

const allProducts = productsData.flatMap((gamme) =>
  (gamme.products || []).map((product) => {
    const slug = product.slug || slugifyProductName(product.name);
    return {
      ...product,
      slug,
      gammeId: gamme.id,
      gammeName: gamme.name,
      gammeIcon: gamme.icon,
      gammeImage: gamme.gamme_image,
      brandInfo: brandByProductSlug.get(slug) || null,
    };
  })
);

const productBySlug = new Map(allProducts.map((p) => [p.slug, p]));

const enrichedGammes = productsData.map((gamme) => {
  const ownProducts = (gamme.products || []).map((p) => {
    const slug = p.slug || slugifyProductName(p.name);
    return productBySlug.get(slug) || p;
  });
  const ownSlugs = new Set(ownProducts.map((p) => p.slug || slugifyProductName(p.name)));
  const sharedProducts = (gamme.sharedProductSlugs || [])
    .map((slug) => productBySlug.get(slug))
    .filter((p) => p && !ownSlugs.has(p.slug));

  return {
    ...gamme,
    products: [...ownProducts, ...sharedProducts],
  };
});

/**
 * Returns the canonical URL slug for any product object.
 */
export function getProductSlug(product) {
  if (!product) return '';
  if (product.slug && productBySlug.has(product.slug)) return product.slug;
  const derived = slugifyProductName(product.name);
  if (productBySlug.has(derived)) return derived;
  return product.slug || derived;
}

/**
 * Returns all products flattened with gamme and brand metadata.
 */
export function getAllProducts() {
  return allProducts;
}

/**
 * Looks up a single enriched product by its URL slug.
 */
export function getProductBySlug(slug) {
  if (!slug) return null;
  const normalized = slugifyProductName(decodeURIComponent(slug));
  return productBySlug.get(slug) || productBySlug.get(normalized) || null;
}

/**
 * Returns other products from the same therapeutic gamme.
 */
export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  return allProducts
    .filter((p) => p.gammeId === product.gammeId && p.slug !== product.slug)
    .slice(0, limit);
}

/**
 * Returns all gammes with enriched and shared products included.
 */
export function getAllGammes() {
  return enrichedGammes;
}

/**
 * Looks up a single gamme (including its shared products) by id.
 */
export function getGammeById(id) {
  return enrichedGammes.find((g) => g.id === id) || null;
}

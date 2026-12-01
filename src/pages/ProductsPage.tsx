import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, Search } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IMAGES } from '../data/images';
import { PRODUCT_CATALOG } from '../data/jcoContent';
import type { PageSlug, ProductCategory, ProductItem, RfqLineItem } from '../types/jco';
import { filterProducts } from '../utils/rfqLogic';

interface ProductsPageProps {
  rfqItems: RfqLineItem[];
  onAddProduct: (product: ProductItem) => void;
  onNavigate: (page: PageSlug) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Hoses & Couplings',
  'Valves & Actuators',
  'Pipes & Flanges',
  'Pumps & Mechanical',
  'Maintenance Spares',
];

export function ProductsPage({ rfqItems, onAddProduct, onNavigate }: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(
    () => filterProducts(PRODUCT_CATALOG, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const handleAdd = (product: ProductItem) => {
    onAddProduct(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div>
      <PageHero
        image={IMAGES.precisionComponents}
        kicker="Technical Equipment Catalogue"
        title="Industrial hoses, valves, flanges, and mechanical spares."
        subtitle="Select standardized industrial components and add line items directly to your Request for Quotation for technical review and pricing."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Component Catalogue' }]}
        onNavigate={onNavigate}
      />

      <section className="bg-blueprint-noon py-14 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Controls & Search Bar */}
          <div className="flex flex-col gap-5 border-b border-[#9AA5B1]/20 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-1.5"
              role="group"
              aria-label="Filter products by category"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-[#F26B1D] text-[#0A0F1A]'
                        : 'text-[#9AA5B1] hover:bg-[#1F3A5F]/45 hover:text-[#E8ECF0]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <label htmlFor="product-search" className="sr-only">
                Search equipment by name, part code, or material grade
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9AA5B1]"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search part code, valve, flange..."
                className="h-10 w-full rounded-md border border-[#9AA5B1]/30 bg-[#141B26] pr-3 pl-9 text-sm text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
              />
            </div>
          </div>

          {/* Active RFQ Selection Banner */}
          {rfqItems.length > 0 && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg border border-[#F26B1D]/50 bg-[#141B26] px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-[#E8ECF0]">
                <span className="font-semibold text-[#F5B700] tabular-nums">{rfqItems.length}</span>{' '}
                {rfqItems.length === 1 ? 'line item' : 'line items'} queued in your active
                quotation request.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('rfq')}
                className="btn-flare-primary inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
              >
                Review &amp; Submit RFQ
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="mt-12 rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-12 text-center">
              <p className="font-display text-xl font-bold uppercase text-[#E8ECF0]">
                No matching catalogue items found
              </p>
              <p className="mt-2 text-sm text-[#9AA5B1]">
                Clear your search filter or submit a custom component specification directly in the
                RFQ portal.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="min-h-[40px] rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-4 py-2 text-xs font-semibold text-[#E8ECF0] hover:bg-[#1F3A5F]"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('rfq')}
                  className="btn-flare-primary min-h-[40px] rounded-md px-4 py-2 text-xs uppercase tracking-wider"
                >
                  Request Custom Item
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const photo = IMAGES[product.imageId] ?? IMAGES.precisionComponents;
                const isQueued = rfqItems.some((i) => i.itemId === product.id);
                const justAdded = recentlyAddedId === product.id;

                return (
                  <article
                    key={product.id}
                    className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0F1A]">
                      <img
                        src={photo.src}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/85 via-transparent to-transparent" />
                      <span className="absolute bottom-3 left-4 font-mono text-xs font-semibold text-[#F5B700] tabular-nums">
                        {product.partCode}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="font-mono text-[11px] font-medium text-[#4FC3F7]">
                          {product.category} · {product.standardSpec}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-bold uppercase text-[#E8ECF0]">
                          {product.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#9AA5B1]">
                          {product.description}
                        </p>

                        <dl className="mt-4 space-y-1.5 border-t border-[#9AA5B1]/15 pt-4 text-xs">
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#9AA5B1]">Material</dt>
                            <dd className="text-right font-semibold text-[#E8ECF0]">
                              {product.materialGrade}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#9AA5B1]">Rating</dt>
                            <dd className="text-right font-mono font-semibold text-[#E8ECF0] tabular-nums">
                              {product.pressureRating}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#9AA5B1]/15 pt-4">
                        <span className="text-xs text-[#9AA5B1]">Unit: {product.unit}</span>
                        <button
                          type="button"
                          onClick={() => handleAdd(product)}
                          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            justAdded
                              ? 'bg-emerald-500 text-[#0A0F1A]'
                              : isQueued
                                ? 'bg-[#1F3A5F] text-[#E8ECF0] hover:bg-[#284B7A]'
                                : 'btn-flare-primary'
                          }`}
                        >
                          {justAdded ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Added to RFQ
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              {isQueued ? 'Add Another' : 'Add to RFQ'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard.jsx";
import { PRODUCTS, CATEGORIES } from "../data/products.js";

export default function CatalogPage({ department, savedIds, onToggleSave, onOpenProduct }) {
  const [activeCategory, setActiveCategory] = useState("All pieces");
  const [sort, setSort] = useState("featured");

  const departmentProducts = useMemo(
    () => (department ? PRODUCTS.filter((p) => p.department === department) : PRODUCTS),
    [department]
  );

  const availableCategories = useMemo(() => {
    const present = new Set(departmentProducts.map((p) => p.category));
    return CATEGORIES.filter((c) => c === "All pieces" || present.has(c));
  }, [departmentProducts]);

  const filtered = useMemo(() => {
    const base =
      activeCategory === "All pieces"
        ? departmentProducts
        : departmentProducts.filter((p) => p.category === activeCategory);
    const sorted = [...base];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [departmentProducts, activeCategory, sort]);

  const groups = useMemo(() => {
    if (activeCategory !== "All pieces") return [{ category: activeCategory, items: filtered }];
    const byCategory = new Map();
    for (const product of filtered) {
      if (!byCategory.has(product.category)) byCategory.set(product.category, []);
      byCategory.get(product.category).push(product);
    }
    return Array.from(byCategory, ([category, items]) => ({ category, items }));
  }, [filtered, activeCategory]);

  const title = department ? department.toUpperCase() : "SHOP ALL";

  return (
    <section className="catalog-page">
      <section className="collection section-pad">
        <div className="collection-head catalog-heading">
          <div>
            <p className="eyebrow">THE FULL COLLECTION</p>
            <h1>{title}</h1>
          </div>
          <p>
            Clothing collection / {filtered.length} piece{filtered.length === 1 ? "" : "s"}
          </p>
        </div>

        <nav className="department-tabs" aria-label="Departments">
          <Link to="/women" aria-current={department === "Women" ? "page" : undefined}>
            WOMEN
          </Link>
          <Link to="/men" aria-current={department === "Men" ? "page" : undefined}>
            MEN
          </Link>
        </nav>

        <div className="collection-tools">
          <div className="category-tabs" role="tablist" aria-label="Filter by category">
            {availableCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <select
            aria-label="Sort by"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <p className="empty-results">No pieces in this category yet.</p>
        ) : (
          groups.map(({ category, items }) => (
            <section className="category-group" key={category}>
              {activeCategory === "All pieces" && <h2>{category}</h2>}
              <div className="product-grid">
                {items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    saved={savedIds.has(product.id)}
                    onToggleSave={onToggleSave}
                    onView={onOpenProduct}
                    onQuickPreview={onOpenProduct}
                  />
                ))}
              </div>
            </section>
          ))
        )}

        <p className="collection-count" aria-live="polite">
          {filtered.length} PIECE{filtered.length === 1 ? "" : "S"}
        </p>
      </section>
    </section>
  );
}

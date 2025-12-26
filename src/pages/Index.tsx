import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { StarRating } from '@/components/ui/StarRating';
import { ProductBadge } from '@/components/ui/ProductBadge';
import { PrimeIcon } from '@/components/ui/PrimeIcon';
import { useCartStore } from '@/stores/cartStore';
import { products, categories, dealsOfTheDay, bestSellers } from '@/data/products';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

export default function Index() {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      seller: product.seller,
    });
    toast({
      title: "Added to cart",
      description: `${product.name.slice(0, 30)}... added to your cart`,
    });
  };

  return (
    <Layout>
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-b from-amazon-navy to-amazon-navy-light overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&h=600&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="container relative py-12 md:py-20 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-primary-foreground"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Holiday Deals Are Here</h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-6">Save big on millions of items</p>
            <Button className="amazon-btn amazon-btn-primary px-8 py-3 text-lg">
              Shop Now
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="container py-8 px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/category/${category.id}`}
                className="amazon-card block p-4 text-center group"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-24 object-cover rounded-md mb-3 group-hover:scale-105 transition-transform"
                />
                <h3 className="font-semibold text-sm">{category.name}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Deals of the Day */}
      <section className="container py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Today's Deals</h2>
          <Link to="/deals" className="text-accent hover:underline flex items-center text-sm font-medium">
            See all deals <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {dealsOfTheDay.slice(0, 5).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="amazon-card overflow-hidden"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-square bg-secondary/50">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  {product.discount && (
                    <ProductBadge variant="discount" className="absolute top-2 left-2">
                      {product.discount}% off
                    </ProductBadge>
                  )}
                </div>
              </Link>
              <div className="p-3">
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-medium text-sm line-clamp-2 hover:text-accent">{product.name}</h3>
                </Link>
                <StarRating rating={product.rating} reviewCount={product.reviewCount} size="sm" className="mt-1" />
                <div className="mt-2">
                  <span className="text-destructive font-bold">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-muted-foreground text-xs line-through ml-2">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>
                {product.isPrime && <PrimeIcon className="mt-1" />}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container py-8 px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Best Sellers</h2>
          <Link to="/bestsellers" className="text-accent hover:underline flex items-center text-sm font-medium">
            See more <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {bestSellers.slice(0, 4).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="amazon-card flex gap-4 p-4"
            >
              <Link to={`/product/${product.id}`} className="flex-shrink-0">
                <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded" />
              </Link>
              <div className="flex-1 min-w-0">
                <ProductBadge variant="bestseller" className="mb-2" />
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-medium text-sm line-clamp-2 hover:text-accent">{product.name}</h3>
                </Link>
                <StarRating rating={product.rating} reviewCount={product.reviewCount} size="sm" className="mt-1" />
                <p className="font-bold mt-1">${product.price.toFixed(2)}</p>
                <Button 
                  size="sm" 
                  className="amazon-btn amazon-btn-primary mt-2 text-xs h-7"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* All Products */}
      <section className="container py-8 px-4">
        <h2 className="text-2xl font-bold mb-6">Explore Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {products.slice(0, 12).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.03 }}
              className="amazon-card overflow-hidden"
            >
              <Link to={`/product/${product.id}`}>
                <div className="aspect-square bg-secondary/50">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-xs line-clamp-2">{product.name}</h3>
                  <StarRating rating={product.rating} showCount={false} size="sm" className="mt-1" />
                  <p className="font-bold text-sm mt-1">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

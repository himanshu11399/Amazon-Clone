import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Share2, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { StarRating } from '@/components/ui/StarRating';
import { ProductBadge } from '@/components/ui/ProductBadge';
import { PrimeIcon } from '@/components/ui/PrimeIcon';
import { Button } from '@/components/ui/button';
import { getProductById } from '@/data/products';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { toast } from '@/hooks/use-toast';

export default function ProductPage() {
  const { id } = useParams();
  const product = getProductById(id || '');
  const addToCart = useCartStore((state) => state.addItem);
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore();

  if (!product) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link to="/" className="text-accent hover:underline mt-4 inline-block">Go back home</Link>
        </div>
      </Layout>
    );
  }

  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: product.price, originalPrice: product.originalPrice, image: product.image, seller: product.seller });
    toast({ title: "Added to cart!", description: product.name.slice(0, 40) + "..." });
  };

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id);
      toast({ title: "Removed from wishlist" });
    } else {
      addToWishlist({ id: product.id, name: product.name, price: product.price, originalPrice: product.originalPrice, image: product.image, rating: product.rating, reviewCount: product.reviewCount });
      toast({ title: "Added to wishlist!" });
    }
  };

  return (
    <Layout>
      <div className="container py-6 px-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="amazon-card p-4">
              <img src={product.image} alt={product.name} className="w-full aspect-square object-contain" />
            </div>
          </div>

          <div className="space-y-4">
            {product.isBestSeller && <ProductBadge variant="bestseller" />}
            {product.isAmazonChoice && <ProductBadge variant="amazonchoice" className="ml-2" />}
            
            <h1 className="text-xl md:text-2xl font-medium">{product.name}</h1>
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
            
            <div className="border-t border-b border-border py-4">
              {product.discount && <span className="text-destructive text-sm font-medium mr-2">-{product.discount}%</span>}
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
              {product.originalPrice && <span className="text-muted-foreground line-through ml-3">${product.originalPrice.toFixed(2)}</span>}
              {product.isPrime && <PrimeIcon className="ml-4" />}
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            <ul className="space-y-1">
              {product.features.map((f, i) => <li key={i} className="text-sm flex items-start gap-2"><span className="text-accent">•</span>{f}</li>)}
            </ul>

            <div className="amazon-card p-4 space-y-3">
              <p className="text-2xl font-bold">${product.price.toFixed(2)}</p>
              <div className="flex items-center gap-2 text-sm"><Truck className="h-4 w-4 text-accent" /> FREE delivery</div>
              <p className={product.stock > 0 ? "text-amazon-green font-medium" : "text-destructive"}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </p>
              <Button className="w-full amazon-btn amazon-btn-primary h-10" onClick={handleAddToCart}>Add to Cart</Button>
              <Button className="w-full amazon-btn amazon-btn-orange h-10">Buy Now</Button>
              <Button variant="outline" className="w-full" onClick={handleWishlist}>
                <Heart className={`h-4 w-4 mr-2 ${inWishlist ? 'fill-destructive text-destructive' : ''}`} />
                {inWishlist ? 'In Wishlist' : 'Add to Wishlist'}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/stores/cartStore';

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getSavings } = useCartStore();
  const totalPrice = getTotalPrice();
  const savings = getSavings();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
          <Link to="/"><Button className="amazon-btn amazon-btn-primary">Continue Shopping</Button></Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-6 px-4">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <motion.div key={item.id} layout className="amazon-card p-4 flex gap-4">
                <Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" /></Link>
                <div className="flex-1">
                  <Link to={`/product/${item.id}`}><h3 className="font-medium hover:text-accent">{item.name}</h3></Link>
                  <p className="text-sm text-muted-foreground">Sold by: {item.seller}</p>
                  <p className="font-bold mt-2">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4" /></Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="sm" className="text-destructive ml-4" onClick={() => removeItem(item.id)}><Trash2 className="h-4 w-4 mr-1" /> Remove</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="amazon-card p-6 h-fit">
            {savings > 0 && <p className="text-amazon-green text-sm mb-2">You're saving ${savings.toFixed(2)}!</p>}
            <p className="text-lg">Subtotal ({items.reduce((a, b) => a + b.quantity, 0)} items): <span className="font-bold">${totalPrice.toFixed(2)}</span></p>
            <Button className="w-full amazon-btn amazon-btn-primary mt-4 h-10">Proceed to Checkout</Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}

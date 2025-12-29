
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import AdminDashboard from './components/AdminDashboard';
import AiAssistant from './components/AiAssistant';
import { 
  AppState, 
  Product, 
  CartItem, 
  Category, 
  Order, 
  User 
} from './types';
import { INITIAL_PRODUCTS, MOCK_ADMIN } from './constants';
import { 
  Star, 
  ShoppingCart, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  RotateCcw,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    products: INITIAL_PRODUCTS,
    cart: [],
    orders: [],
    currentUser: MOCK_ADMIN, // Starting as admin for demo purposes
    view: 'shop'
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [notification, setNotification] = useState<{msg: string, type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const setView = (view: AppState['view']) => setState(prev => ({ ...prev, view }));

  const addToCart = (product: Product) => {
    setState(prev => {
      const existing = prev.cart.find(item => item.id === product.id);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        };
      }
      return { ...prev, cart: [...prev.cart, { ...product, quantity: 1 }] };
    });
    setNotification({ msg: `Added ${product.name} to bag`, type: 'success' });
  };

  const removeFromCart = (id: string) => {
    setState(prev => ({ ...prev, cart: prev.cart.filter(item => item.id !== id) }));
  };

  const updateCartQuantity = (id: string, q: number) => {
    if (q < 1) return removeFromCart(id);
    setState(prev => ({
      ...prev,
      cart: prev.cart.map(item => item.id === id ? { ...item, quantity: q } : item)
    }));
  };

  const placeOrder = () => {
    if (state.cart.length === 0) return;
    const total = state.cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const newOrder: Order = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      items: [...state.cart],
      total,
      status: 'Processing'
    };
    setState(prev => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      cart: [],
      view: 'orders'
    }));
    setNotification({ msg: "Order placed successfully!", type: 'success' });
  };

  const deleteProduct = (id: string) => {
    setState(prev => ({ ...prev, products: prev.products.filter(p => p.id !== id) }));
  };

  const filteredProducts = useMemo(() => {
    return state.products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [state.products, searchQuery, selectedCategory]);

  const categories: (Category | 'All')[] = ['All', 'Electronics', 'Apparel', 'Home & Living', 'Accessories', 'Fitness'];

  return (
    <Layout 
      state={state} 
      setView={setView} 
      logout={() => setState(prev => ({ ...prev, currentUser: null }))}
      onSearch={setSearchQuery}
    >
      {/* Notifications */}
      {notification && (
        <div className={`fixed top-20 right-6 z-[100] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl animate-slideIn ${
          notification.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {notification.type === 'success' ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
          <span className="font-medium">{notification.msg}</span>
        </div>
      )}

      {/* Shop View */}
      {state.view === 'shop' && (
        <div className="space-y-12 animate-fadeIn">
          {/* Hero Banner */}
          <section className="relative h-[400px] rounded-3xl overflow-hidden group">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex items-center px-12">
              <div className="max-w-md space-y-6">
                <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">New Arrival</span>
                <h1 className="text-5xl font-extrabold text-white leading-tight">Elevate Your Everyday Essentials</h1>
                <p className="text-gray-300 text-lg">Curated collection of premium tech and lifestyle products powered by Nexus AI.</p>
                <button className="bg-white text-gray-900 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-indigo-50 transition-colors">
                  Shop Now <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </section>

          {/* Product Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img 
                    src={product.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-900 px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-sm">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" /> {product.rating}
                    </span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 bg-white text-gray-900 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-indigo-600 hover:text-white"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
                <div className="p-5 space-y-1">
                  <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">{product.category}</p>
                  <h3 className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">{product.name}</h3>
                  <div className="flex justify-between items-center pt-2">
                    <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                    <span className="text-xs text-gray-500">{product.stock} in stock</span>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Trust Badges */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-y border-gray-200">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600"><Truck size={32} /></div>
              <div>
                <h4 className="font-bold text-gray-900">Fast Shipping</h4>
                <p className="text-sm text-gray-500">Free delivery on all orders over $150</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600"><ShieldCheck size={32} /></div>
              <div>
                <h4 className="font-bold text-gray-900">Secure Payment</h4>
                <p className="text-sm text-gray-500">Industry standard SSL encrypted transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-4 rounded-2xl text-indigo-600"><RotateCcw size={32} /></div>
              <div>
                <h4 className="font-bold text-gray-900">Easy Returns</h4>
                <p className="text-sm text-gray-500">30-day no questions asked return policy</p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Cart View */}
      {state.view === 'cart' && (
        <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
          <h1 className="text-3xl font-bold text-gray-900">Shopping Bag</h1>
          {state.cart.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center space-y-6 border border-gray-100 shadow-sm">
              <div className="bg-gray-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <ShoppingCart size={40} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Your bag is empty</h2>
                <p className="text-gray-500">Looks like you haven't added anything to your bag yet.</p>
              </div>
              <button 
                onClick={() => setView('shop')}
                className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors inline-block"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {state.cart.map(item => (
                  <div key={item.id} className="bg-white p-4 rounded-2xl border border-gray-100 flex gap-4 shadow-sm group">
                    <img src={item.image} className="w-24 h-24 rounded-xl object-cover" />
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500">
                          <AlertCircle size={18} />
                        </button>
                      </div>
                      <p className="text-sm text-gray-500">{item.category}</p>
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center gap-3 bg-gray-50 px-3 py-1 rounded-lg">
                          <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="text-gray-600 font-bold">-</button>
                          <span className="text-sm font-bold w-6 text-center">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="text-gray-600 font-bold">+</button>
                        </div>
                        <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm h-fit space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span>${state.cart.reduce((a, b) => a + b.price * b.quantity, 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="h-px bg-gray-100 my-4" />
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${state.cart.reduce((a, b) => a + b.price * b.quantity, 0).toFixed(2)}</span>
                  </div>
                </div>
                <button 
                  onClick={placeOrder}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-colors"
                >
                  Checkout Now
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Orders View */}
      {state.view === 'orders' && (
        <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
          <h1 className="text-3xl font-bold text-gray-900">Order History</h1>
          {state.orders.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl text-center text-gray-500 border border-gray-100">
              No orders found. Start shopping to see your history.
            </div>
          ) : (
            <div className="space-y-6">
              {state.orders.map(order => (
                <div key={order.id} className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
                  <div className="bg-gray-50 p-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                    <div className="flex gap-8">
                      <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">Order Placed</p>
                        <p className="text-sm font-medium">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-gray-500 font-bold uppercase">Total</p>
                        <p className="text-sm font-medium">${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 font-bold uppercase text-right">Order #</p>
                      <p className="text-sm font-medium">{order.id}</p>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    {order.items.map(item => (
                      <div key={item.id} className="flex gap-4">
                        <img src={item.image} className="w-16 h-16 rounded-xl object-cover" />
                        <div>
                          <p className="font-bold text-gray-900">{item.name}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          <p className="text-sm font-medium text-indigo-600">${item.price}</p>
                        </div>
                      </div>
                    ))}
                    <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                      <span className="flex items-center gap-2 text-green-600 text-sm font-bold">
                        <CheckCircle2 size={18} /> {order.status}
                      </span>
                      <button className="text-indigo-600 text-sm font-bold hover:underline">Track Package</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Admin View */}
      {state.view === 'admin' && (
        <AdminDashboard 
          products={state.products} 
          orders={state.orders}
          onAddProduct={() => setNotification({ msg: "Feature available in full version", type: 'error' })}
          onEditProduct={() => setNotification({ msg: "Feature available in full version", type: 'error' })}
          onDeleteProduct={deleteProduct}
        />
      )}

      {/* AI Assistant - Persists across most views */}
      {state.view !== 'admin' && (
        <AiAssistant products={state.products} onAddToCart={addToCart} />
      )}
    </Layout>
  );
};

export default App;

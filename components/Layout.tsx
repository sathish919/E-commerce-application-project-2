
import React from 'react';
import { 
  ShoppingBag, 
  User as UserIcon, 
  ShoppingCart, 
  Package, 
  LayoutDashboard,
  LogOut,
  Search,
  Menu,
  X
} from 'lucide-react';
import { AppState, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  state: AppState;
  setView: (view: AppState['view']) => void;
  logout: () => void;
  onSearch: (q: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, state, setView, logout, onSearch }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const cartCount = state.cart.reduce((acc, item) => acc + item.quantity, 0);

  const NavLink = ({ view, icon: Icon, label, badge }: any) => (
    <button
      onClick={() => { setView(view); setIsMenuOpen(false); }}
      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors relative ${
        state.view === view ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
      {badge > 0 && (
        <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
          {badge}
        </span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <button 
                onClick={() => setView('shop')} 
                className="flex items-center gap-2 text-indigo-600 font-bold text-2xl"
              >
                <ShoppingBag className="text-indigo-600" />
                <span>NexusStore</span>
              </button>

              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-1.5 w-64 lg:w-96">
                <Search size={18} className="text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search premium products..." 
                  className="bg-transparent border-none focus:ring-0 w-full text-sm ml-2"
                  onChange={(e) => onSearch(e.target.value)}
                />
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-2">
              <NavLink view="shop" icon={Package} label="Products" />
              {state.currentUser?.role === 'admin' && (
                <NavLink view="admin" icon={LayoutDashboard} label="Admin" />
              )}
              <NavLink view="orders" icon={ShoppingCart} label="Orders" />
              <NavLink view="cart" icon={ShoppingCart} label="Cart" badge={cartCount} />
              
              <div className="h-6 w-px bg-gray-200 mx-2" />
              
              {state.currentUser ? (
                <div className="flex items-center gap-4">
                  <button onClick={() => setView('profile')} className="text-gray-600 hover:text-indigo-600">
                    <UserIcon size={20} />
                  </button>
                  <button onClick={logout} className="text-gray-600 hover:text-red-500">
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <button className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium text-sm hover:bg-indigo-700 transition-all">
                  Sign In
                </button>
              )}
            </nav>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 p-4 space-y-2">
            <NavLink view="shop" icon={Package} label="Products" />
            <NavLink view="cart" icon={ShoppingCart} label="Cart" badge={cartCount} />
            <NavLink view="orders" icon={ShoppingCart} label="Orders" />
            {state.currentUser?.role === 'admin' && (
              <NavLink view="admin" icon={LayoutDashboard} label="Admin" />
            )}
            <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-sm font-medium text-gray-500">{state.currentUser?.email}</span>
              <button onClick={logout} className="text-red-500 text-sm font-medium">Log Out</button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {children}
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-white font-bold text-xl flex items-center gap-2">
              <ShoppingBag size={24} /> NexusStore
            </h3>
            <p className="text-sm leading-relaxed">
              Premium quality products curated with AI for the modern lifestyle. Experience the future of retail today.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>Electronics</li>
              <li>Apparel</li>
              <li>Home & Living</li>
              <li>New Arrivals</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Sustainability</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Get the latest updates on premium drops.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-gray-800 border-none rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-indigo-500 w-full" />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-xs">
          © 2025 NexusStore Technologies. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;

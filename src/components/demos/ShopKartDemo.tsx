import { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Package, Plus, Search, ShoppingBag, Terminal, Trash2 } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  accent: string;
}

interface CartItem {
  productId: number;
  qty: number;
}

interface Order {
  id: string;
  createdAt: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: string;
}

interface ApiLogEntry {
  id: number;
  method: 'GET' | 'POST' | 'DELETE';
  endpoint: string;
  status: number;
  payload: unknown;
  time: string;
}

const CATALOG: Product[] = [
  { id: 101, name: 'Mechanical Keycap Set', category: 'Hardware', price: 1499, stock: 12, accent: '#3b82f6' },
  { id: 102, name: 'FastAPI Field Guide', category: 'Books', price: 599, stock: 24, accent: '#0ea5e9' },
  { id: 103, name: 'USB-C Dock 7-in-1', category: 'Hardware', price: 2199, stock: 8, accent: '#6366f1' },
  { id: 104, name: 'Minimal Wool Desk Mat', category: 'Workspace', price: 899, stock: 15, accent: '#14b8a6' },
  { id: 105, name: 'Python & SQL Notebook', category: 'Books', price: 349, stock: 30, accent: '#f97316' },
  { id: 106, name: 'Aluminum Laptop Stand', category: 'Workspace', price: 1299, stock: 10, accent: '#8b5cf6' },
];

const STORAGE_CART = 'shopkart_demo_cart_v1';
const STORAGE_ORDERS = 'shopkart_demo_orders_v1';

export function ShopKartDemo() {
  const [tab, setTab] = useState<'store' | 'orders' | 'api'>('store');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [toast, setToast] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART);
      return saved ? (JSON.parse(saved) as CartItem[]) : [{ productId: 101, qty: 1 }];
    } catch {
      return [{ productId: 101, qty: 1 }];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_ORDERS);
      return saved ? (JSON.parse(saved) as Order[]) : [];
    } catch {
      return [];
    }
  });

  const [apiLogs, setApiLogs] = useState<ApiLogEntry[]>([
    {
      id: 1,
      method: 'GET',
      endpoint: '/api/v1/products',
      status: 200,
      time: new Date().toLocaleTimeString(),
      payload: { count: CATALOG.length, items: CATALOG.slice(0, 2) },
    },
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2200);
  };

  const pushLog = (
    method: 'GET' | 'POST' | 'DELETE',
    endpoint: string,
    payload: unknown,
    status = 200
  ) => {
    setApiLogs((prev) => [
      {
        id: Date.now() + Math.floor(Math.random() * 1000),
        method,
        endpoint,
        status,
        payload,
        time: new Date().toLocaleTimeString(),
      },
      ...prev.slice(0, 14),
    ]);
  };

  const filteredProducts = useMemo(() => {
    return CATALOG.filter((p) => {
      const matchesCat = category === 'All' || p.category === category;
      const matchesQuery = p.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  const cartDetails = useMemo(() => {
    return cart
      .map((item) => {
        const product = CATALOG.find((p) => p.id === item.productId);
        return product ? { ...product, qty: item.qty } : null;
      })
      .filter((x): x is Product & { qty: number } => Boolean(x));
  }, [cart]);

  const subtotal = useMemo(
    () => cartDetails.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartDetails]
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      const next = existing
        ? prev.map((i) => (i.productId === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { productId: product.id, qty: 1 }];
      pushLog('POST', '/api/v1/cart', {
        action: 'item_added',
        product_id: product.id,
        name: product.name,
        cart_count: next.reduce((s, x) => s + x.qty, 0),
      });
      return next;
    });
    showToast(`Added ${product.name}`);
  };

  const updateQty = (productId: number, delta: number) => {
    setCart((prev) => {
      const next = prev
        .map((i) => (i.productId === productId ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0);
      pushLog(
        delta < 0 && !next.some((i) => i.productId === productId) ? 'DELETE' : 'POST',
        `/api/v1/cart/${productId}`,
        { product_id: productId, delta, items_remaining: next.length }
      );
      return next;
    });
  };

  const placeOrder = () => {
    if (cartDetails.length === 0) return;
    const orderId = `SK-${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, '0')}`;
    const newOrder: Order = {
      id: orderId,
      createdAt: new Date().toLocaleString(),
      items: cartDetails.map((d) => ({ name: d.name, qty: d.qty, price: d.price })),
      total: subtotal,
      status: 'confirmed',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    pushLog('POST', '/api/v1/orders', newOrder, 201);
    showToast(`Order ${orderId} created!`);
    setTab('orders');
  };

  const categories = ['All', 'Hardware', 'Workspace', 'Books'];

  return (
    <div className="flex h-full flex-col gap-4 text-slate-100">
      {/* Sub-navigation bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          {[
            { id: 'store', label: 'Storefront', icon: ShoppingBag },
            { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            { id: 'api', label: 'REST API Log', icon: Terminal },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[#3b82f6] text-white'
                    : 'bg-white/[0.05] text-slate-300 hover:bg-white/10'
                }`}
              >
                <Icon size={13} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[11px] text-emerald-300">
              <Check size={12} />
              {toast}
            </span>
          )}
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] text-slate-300">
            Browser simulation · localStorage SQL state
          </span>
        </div>
      </div>

      {tab === 'store' && (
        <div className="grid flex-1 grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Catalog */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[180px]">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-lg border border-white/10 bg-white/[0.05] py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 outline-none focus:border-[#3b82f6]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] transition ${
                      category === cat
                        ? 'border-[#3b82f6] bg-[#3b82f6]/20 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-white/25"
                >
                  <div>
                    <div
                      className="mb-3 flex h-16 items-center justify-between rounded-lg px-3"
                      style={{
                        background: `linear-gradient(135deg, ${product.accent}33 0%, rgba(15,23,42,0.7) 100%)`,
                      }}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/80">
                        {product.category}
                      </span>
                      <span className="font-mono text-[10px] text-white/60">#{product.id}</span>
                    </div>
                    <h4 className="text-sm font-medium text-white">{product.name}</h4>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">
                      {product.stock} in stock
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-sm font-medium text-white">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#0d121f] transition hover:bg-[#dbeafe]"
                    >
                      <Plus size={12} />
                      Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Cart Panel */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0b101c]/90 p-4 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h4 className="text-sm font-semibold text-white">Cart ({totalItems})</h4>
                {cart.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCart([]);
                      pushLog('DELETE', '/api/v1/cart', { cleared: true });
                    }}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-300"
                  >
                    <Trash2 size={12} />
                    Clear
                  </button>
                )}
              </div>

              {cartDetails.length === 0 ? (
                <p className="py-10 text-center text-xs text-slate-500">
                  Your cart is empty. Add a product to test POST /cart.
                </p>
              ) : (
                <div className="mt-3 max-h-[260px] space-y-2.5 overflow-y-auto pr-1">
                  {cartDetails.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/[0.03] p-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">{item.name}</p>
                        <p className="font-mono text-[10px] text-slate-400">
                          ₹{item.price.toLocaleString('en-IN')} × {item.qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded border border-white/15 text-slate-200 hover:bg-white/10"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-4 text-center font-mono text-xs">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-6 w-6 items-center justify-center rounded border border-white/15 text-slate-200 hover:bg-white/10"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs text-slate-400">Subtotal</span>
                <span className="font-mono text-base font-semibold text-white">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <button
                type="button"
                disabled={cartDetails.length === 0}
                onClick={placeOrder}
                className="w-full rounded-lg bg-[#3b82f6] py-2.5 text-xs font-semibold text-white transition hover:bg-[#2563eb] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Checkout · POST /orders
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-3">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 py-16 text-center text-sm text-slate-400">
              No orders placed yet. Add items in the Storefront and click Checkout.
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-white">{order.id}</span>
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] uppercase text-emerald-300">
                      {order.status}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">{order.createdAt}</span>
                </div>
                <div className="mt-3 space-y-1 text-xs text-slate-300">
                  {order.items.map((item) => (
                    <div key={item.name} className="flex justify-between">
                      <span>
                        {item.name} × {item.qty}
                      </span>
                      <span className="font-mono">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex justify-between border-t border-white/10 pt-2.5 text-sm font-semibold text-white">
                  <span>Total</span>
                  <span className="font-mono">₹{order.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'api' && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-4">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              Trigger endpoints
            </p>
            {[
              {
                label: 'GET /api/v1/products',
                run: () =>
                  pushLog('GET', '/api/v1/products', {
                    count: CATALOG.length,
                    items: CATALOG,
                  }),
              },
              {
                label: 'GET /api/v1/cart',
                run: () =>
                  pushLog('GET', '/api/v1/cart', {
                    items: cartDetails,
                    subtotal,
                  }),
              },
              {
                label: 'GET /api/v1/orders',
                run: () =>
                  pushLog('GET', '/api/v1/orders', {
                    count: orders.length,
                    orders,
                  }),
              },
            ].map((ep) => (
              <button
                key={ep.label}
                type="button"
                onClick={ep.run}
                className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5 font-mono text-xs text-slate-200 transition hover:border-[#3b82f6] hover:bg-white/[0.08]"
              >
                <span>{ep.label}</span>
                <span className="text-[10px] text-[#93c5fd]">Run →</span>
              </button>
            ))}
          </div>

          <div className="max-h-[380px] space-y-2.5 overflow-y-auto rounded-xl border border-white/10 bg-[#070b14] p-3 font-mono text-[11px] lg:col-span-8">
            {apiLogs.map((entry) => (
              <div key={entry.id} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                <div className="mb-1.5 flex items-center justify-between">
                  <span>
                    <span
                      className={`mr-2 rounded px-1.5 py-0.5 text-[10px] ${
                        entry.method === 'GET'
                          ? 'bg-sky-500/20 text-sky-300'
                          : entry.method === 'DELETE'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-emerald-500/20 text-emerald-300'
                      }`}
                    >
                      {entry.method}
                    </span>
                    <span className="text-white">{entry.endpoint}</span>
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {entry.status} OK · {entry.time}
                  </span>
                </div>
                <pre className="overflow-x-auto text-[10px] leading-relaxed text-slate-300">
                  {JSON.stringify(entry.payload, null, 2)}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

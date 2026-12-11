import { useEffect, useState } from 'react';
import {
  Activity,
  BellRing,
  Building2,
  CheckCircle2,
  Flame,
  Globe,
  Layers,
  Mic,
  Package,
  Router,
  ShieldAlert,
  ShoppingBag,
  Users,
  Volume2,
  Wifi,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface StarFibernetShowcaseProps {
  portalMode: 'customer' | 'admin';
  onPortalModeChange: (mode: 'customer' | 'admin') => void;
  interactive?: boolean;
}

const FIBER_PLANS = [
  { id: 'home-fiber', name: 'Home Fiber Starter', tier: 'Residential Broadband', note: 'Prebooking ready' },
  { id: 'pro-fiber', name: 'Streamer & Studio Fiber', tier: 'High-Throughput Plan', note: 'Low-latency routing' },
  { id: 'office-fiber', name: 'Business Fiber Link', tier: 'Enterprise Connectivity', note: 'Priority installation' },
];

const FIBER_GADGETS = [
  { id: 'router', name: 'Dual-Band Gigabit Wi-Fi Router', category: 'Networking Hardware' },
  { id: 'mesh', name: 'Whole-Home Mesh Extender Node', category: 'Coverage Expansion' },
  { id: 'ont', name: 'Optical Network Terminal (ONT)', category: 'Fiber Access' },
];

const ADMIN_BOOKINGS = [
  { ref: 'BK-101', service: 'Home Fiber Starter', area: 'Zone North', status: 'Pending Review' },
  { ref: 'BK-102', service: 'Business Fiber Link', area: 'Tech Park', status: 'Scheduled' },
  { ref: 'BK-103', service: 'Streamer & Studio Fiber', area: 'Central Block', status: 'Confirmed' },
];

const ADMIN_ORDERS = [
  { ref: 'ORD-204', item: 'Dual-Band Gigabit Wi-Fi Router', qty: 1, stage: 'Packing' },
  { ref: 'ORD-205', item: 'Whole-Home Mesh Extender Node', qty: 2, stage: 'Dispatched' },
];

export function StarFibernetShowcase({
  portalMode,
  onPortalModeChange,
  interactive = false,
}: StarFibernetShowcaseProps) {
  const [selectedPlan, setSelectedPlan] = useState(FIBER_PLANS[0].id);
  const [prebookedPlan, setPrebookedPlan] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const [adminTab, setAdminTab] = useState<'bookings' | 'gadgets' | 'orders'>('bookings');

  const toggleCartItem = (id: string) => {
    setCartItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#060a14]">
      {/* Portal Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#0a1020] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
          <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Star Fibernet Platform Preview</span>
        </div>

        <div
          role="tablist"
          aria-label="Switch Star Fibernet portal view"
          className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#060a14] p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={portalMode === 'customer'}
            onClick={() => onPortalModeChange('customer')}
            className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              portalMode === 'customer'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Customer Portal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={portalMode === 'admin'}
            onClick={() => onPortalModeChange('admin')}
            className={`whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              portalMode === 'admin'
                ? 'bg-indigo-500 text-white'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Admin Portal
          </button>
        </div>
      </div>

      {/* Portal Viewport Content */}
      {portalMode === 'customer' ? (
        <div className="relative flex-1 space-y-4 p-4 sm:p-5">
          {/* Fiber Network Animated SVG Connection Header */}
          <div className="relative overflow-hidden rounded-lg border border-cyan-500/25 bg-[linear-gradient(135deg,rgba(6,182,212,0.12),rgba(59,130,246,0.06))] p-3.5">
            <svg
              aria-hidden="true"
              viewBox="0 0 360 44"
              className="pointer-events-none absolute right-0 bottom-0 h-11 w-56 opacity-45"
            >
              <path
                d="M0 32 Q 90 6, 180 24 T 360 14"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1.5"
              />
              <circle cx="90" cy="17" r="3" fill="#38bdf8" />
              <circle cx="240" cy="20" r="3" fill="#818cf8" />
            </svg>
            <p className="text-[11px] font-semibold tracking-wider text-cyan-300 uppercase">
              A. Customer Storefront
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Broadband Prebooking &amp; Networking Gadget Store
            </p>
          </div>

          {/* Prebooking Plans */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {FIBER_PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    if (interactive) setPrebookedPlan(null);
                  }}
                  className={`flex flex-col rounded-lg border p-3 text-left transition-colors ${
                    isSelected
                      ? 'border-cyan-400/70 bg-cyan-500/10'
                      : 'border-slate-800 bg-[#0b1120] hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-semibold text-white">{plan.name}</span>
                  <span className="mt-1 text-[11px] text-slate-400">{plan.tier}</span>
                  <span className="mt-2 text-[11px] font-medium text-cyan-300">{plan.note}</span>
                </button>
              );
            })}
          </div>

          {interactive && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0b1120] px-3.5 py-2.5">
              <span className="text-xs text-slate-300">
                {prebookedPlan
                  ? `Prebooking queued for ${prebookedPlan}`
                  : `Selected: ${FIBER_PLANS.find((p) => p.id === selectedPlan)?.name}`}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPrebookedPlan(
                    FIBER_PLANS.find((p) => p.id === selectedPlan)?.name ?? 'Selected Plan'
                  )
                }
                className="rounded-md bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
              >
                {prebookedPlan ? 'Prebooking Queued' : 'Preview Prebook'}
              </button>
            </div>
          )}

          {/* Gadgets Grid */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-300">Internet Gadgets Catalog</span>
              <span className="font-mono-tabular text-[11px] text-slate-400">
                {interactive ? `Selected (${cartItems.length})` : '3 Hardware Items'}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {FIBER_GADGETS.map((gadget) => {
                const inBag = cartItems.includes(gadget.id);
                return (
                  <div
                    key={gadget.id}
                    className="flex flex-col justify-between rounded-lg border border-slate-800 bg-[#0b1120] p-3"
                  >
                    <div>
                      <Router className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <p className="mt-2 text-xs font-medium text-slate-100">{gadget.name}</p>
                      <p className="mt-0.5 text-[11px] text-slate-400">{gadget.category}</p>
                    </div>
                    {interactive && (
                      <button
                        type="button"
                        onClick={() => toggleCartItem(gadget.id)}
                        className={`mt-2.5 rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                          inBag
                            ? 'bg-cyan-500/20 text-cyan-200'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {inBag ? 'Added to Preview Bag' : 'Add Gadget'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 space-y-4 p-4 sm:p-5">
          {/* Admin Header */}
          <div className="rounded-lg border border-indigo-500/25 bg-[linear-gradient(135deg,rgba(99,102,241,0.14),rgba(59,130,246,0.06))] p-3.5">
            <p className="text-[11px] font-semibold tracking-wider text-indigo-300 uppercase">
              B. Admin Management Portal
            </p>
            <p className="mt-1 text-sm font-semibold text-white">
              Centralized Bookings, Listings &amp; Order Oversight
            </p>
          </div>

          {/* Admin Section Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'bookings' as const, label: 'Service Bookings', icon: Activity },
              { id: 'gadgets' as const, label: 'Gadget Listings', icon: Package },
              { id: 'orders' as const, label: 'Customer Orders', icon: ShoppingBag },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = adminTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAdminTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-indigo-400/60 bg-indigo-500/20 text-indigo-200'
                      : 'border-slate-800 bg-[#0b1120] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Admin Table Preview (Illustrative Workflow Sample) */}
          <div className="overflow-hidden rounded-lg border border-slate-800 bg-[#0b1120]">
            {adminTab === 'bookings' && (
              <div className="divide-y divide-slate-800/80">
                {ADMIN_BOOKINGS.map((row) => (
                  <div key={row.ref} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="font-mono-tabular text-indigo-300">{row.ref}</span>
                      <span className="mx-2 text-slate-600">·</span>
                      <span className="font-medium text-slate-200">{row.service}</span>
                    </div>
                    <span className="text-slate-400">{row.status}</span>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'gadgets' && (
              <div className="divide-y divide-slate-800/80">
                {FIBER_GADGETS.map((gadget) => (
                  <div key={gadget.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                    <span className="font-medium text-slate-200">{gadget.name}</span>
                    <span className="text-slate-400">{gadget.category}</span>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'orders' && (
              <div className="divide-y divide-slate-800/80">
                {ADMIN_ORDERS.map((order) => (
                  <div key={order.ref} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                    <div>
                      <span className="font-mono-tabular text-cyan-300">{order.ref}</span>
                      <span className="mx-2 text-slate-600">·</span>
                      <span className="font-medium text-slate-200">{order.item}</span>
                    </div>
                    <span className="text-slate-400">Qty {order.qty} · {order.stage}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <p className="text-[11px] text-slate-500">
            Interface preview illustrating booking, catalog, and order management workflows.
          </p>
        </div>
      )}
    </div>
  );
}

export function ProjectVisualPreview({
  project,
  interactive = false,
}: {
  project: ProjectItem;
  interactive?: boolean;
}) {
  const [wellwarTab, setWellwarTab] = useState<'identity' | 'services' | 'inquiry'>('identity');
  const [selectedCluster, setSelectedCluster] = useState<number>(0);
  const [voiceActive, setVoiceActive] = useState(false);
  const [voiceCommand, setVoiceCommand] = useState('Open System Terminal');
  const [tempC, setTempC] = useState(38);
  const [humidityPct, setHumidityPct] = useState(24);
  const [windKmh, setWindKmh] = useState(29);

  useEffect(() => {
    if (!voiceActive) return;
    const timer = window.setTimeout(() => setVoiceActive(false), 1800);
    return () => clearTimeout(timer);
  }, [voiceActive]);

  if (project.visualType === 'wellwar') {
    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#060a14] p-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
            <Building2 className="h-4 w-4" aria-hidden="true" />
            <span>Wellwar IT Solutions</span>
          </div>
          <div className="flex gap-1">
            {[
              { id: 'identity' as const, label: 'Identity' },
              { id: 'services' as const, label: 'Services' },
              { id: 'inquiry' as const, label: 'Inquiry' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setWellwarTab(tab.id)}
                className={`rounded px-2 py-1 text-[11px] font-medium transition-colors ${
                  wellwarTab === tab.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-900 text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="my-4 rounded-lg border border-slate-800 bg-[#0b101d] p-4">
          {wellwarTab === 'identity' && (
            <div>
              <p className="text-[11px] font-medium text-blue-300 uppercase">Corporate Presence</p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                Structured Company Introduction &amp; Brand Identity
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                Responsive web layout presenting corporate mission, capabilities, and portfolio credibility.
              </p>
            </div>
          )}
          {wellwarTab === 'services' && (
            <div>
              <p className="text-[11px] font-medium text-cyan-300 uppercase">Service Showcase</p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                Clear Offering &amp; Portfolio Architecture
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                Organized capability cards guiding prospective clients to relevant IT engagements.
              </p>
            </div>
          )}
          {wellwarTab === 'inquiry' && (
            <div>
              <p className="text-[11px] font-medium text-indigo-300 uppercase">Client Inquiry</p>
              <p className="mt-1 font-display text-base font-semibold text-white">
                Direct Contact &amp; Consultation Flow
              </p>
              <p className="mt-1.5 text-xs text-slate-400">
                Streamlined client communication channel integrated into the corporate site.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Globe className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>Responsive Corporate Portfolio</span>
          </span>
          <span>Multi-device layout</span>
        </div>
      </div>
    );
  }

  if (project.visualType === 'foodnet') {
    const clusters = [
      { id: 0, label: 'Cluster A · High Density Zone', color: '#22d3ee', cx: 88, cy: 74, nodes: 6 },
      { id: 1, label: 'Cluster B · Mid-Reachability Zone', color: '#818cf8', cx: 205, cy: 52, nodes: 5 },
      { id: 2, label: 'Cluster C · Regional Hub Zone', color: '#38bdf8', cx: 256, cy: 112, nodes: 4 },
    ];
    const activeCluster = clusters[selectedCluster];

    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#060a14] p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
            <Users className="h-3.5 w-3.5" aria-hidden="true" />
            <span>OPTICS Density Clustering View</span>
          </span>
          <span className="font-mono-tabular text-[11px] text-slate-400">ICCET 2026</span>
        </div>

        <div className="my-3 overflow-hidden rounded-lg border border-slate-800 bg-[#0a0f1c] p-2">
          <svg viewBox="0 0 340 150" className="h-36 w-full" aria-label="OPTICS Clustering Diagram">
            {clusters.map((cluster) => {
              const isSelected = cluster.id === selectedCluster;
              return (
                <g
                  key={cluster.id}
                  onClick={() => setSelectedCluster(cluster.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cluster.cx}
                    cy={cluster.cy}
                    r={isSelected ? 36 : 30}
                    fill={cluster.color}
                    fillOpacity={isSelected ? 0.16 : 0.08}
                    stroke={cluster.color}
                    strokeWidth={isSelected ? 1.5 : 0.8}
                    strokeDasharray="3 3"
                  />
                  {Array.from({ length: cluster.nodes }).map((_, i) => {
                    const angle = (i / cluster.nodes) * Math.PI * 2;
                    const r = 14 + (i % 2) * 8;
                    const nx = cluster.cx + Math.cos(angle) * r;
                    const ny = cluster.cy + Math.sin(angle) * r;
                    return (
                      <g key={i}>
                        <line
                          x1={cluster.cx}
                          y1={cluster.cy}
                          x2={nx}
                          y2={ny}
                          stroke={cluster.color}
                          strokeOpacity={0.45}
                          strokeWidth={1}
                        />
                        <circle cx={nx} cy={ny} r={3.5} fill={cluster.color} />
                      </g>
                    );
                  })}
                  <circle cx={cluster.cx} cy={cluster.cy} r={5.5} fill="#f8fafc" />
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-200">{activeCluster.label}</span>
          {interactive && (
            <div className="flex gap-1">
              {clusters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCluster(c.id)}
                  className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                    selectedCluster === c.id
                      ? 'bg-cyan-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  C{c.id + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (project.visualType === 'voice-assistant') {
    const bars = [26, 48, 72, 92, 64, 84, 52, 96, 70, 44, 78, 56, 32];
    const commands = ['Open System Terminal', 'Check CPU & Memory', 'Search Local Files'];

    return (
      <div className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#060a14] p-4">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-medium text-indigo-300">
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Windows 11 Voice Interface</span>
          </span>
          <span className="text-[11px] text-slate-400">Python Runtime</span>
        </div>

        {/* Acoustic Waveform */}
        <div className="my-4 flex h-24 items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-[#0a0f1c] px-4">
          {bars.map((height, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full bg-gradient-to-t from-blue-500 via-cyan-400 to-indigo-300 transition-all duration-300"
              style={{
                height: `${voiceActive ? Math.min(95, (height + ((idx * 17) % 30))) : Math.round(height * 0.65)}%`,
              }}
            />
          ))}
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-[#0b101d] px-3 py-2 text-xs">
            <span className="truncate text-slate-300">&ldquo;{voiceCommand}&rdquo;</span>
            <button
              type="button"
              onClick={() => setVoiceActive(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded bg-indigo-500 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-indigo-400"
            >
              <Mic className="h-3 w-3" aria-hidden="true" />
              <span>{voiceActive ? 'Listening' : 'Simulate'}</span>
            </button>
          </div>

          {interactive && (
            <div className="flex flex-wrap gap-1.5">
              {commands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    setVoiceCommand(cmd);
                    setVoiceActive(true);
                  }}
                  className="rounded border border-slate-800 bg-slate-900 px-2 py-1 text-[11px] text-slate-300 hover:border-indigo-400/50 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // forest-fire
  const riskScore = Math.round(
    Math.min(100, Math.max(5, tempC * 1.3 + (100 - humidityPct) * 0.45 + windKmh * 0.55 - 15))
  );
  const riskLevel =
    riskScore >= 72 ? 'Elevated Alert' : riskScore >= 45 ? 'Moderate Watch' : 'Low Risk';

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-slate-800 bg-[#060a14] p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Environmental Alert Monitor</span>
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-slate-200">
          {riskScore >= 72 ? (
            <ShieldAlert className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
          )}
          <span>{riskLevel}</span>
        </span>
      </div>

      <div className="my-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg border border-slate-800 bg-[#0b101d] p-2.5">
          <p className="text-[11px] text-slate-400">Temp</p>
          <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-white">{tempC}°C</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0b101d] p-2.5">
          <p className="text-[11px] text-slate-400">Humidity</p>
          <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-white">{humidityPct}%</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0b101d] p-2.5">
          <p className="text-[11px] text-slate-400">Wind</p>
          <p className="font-mono-tabular mt-0.5 text-sm font-semibold text-white">{windKmh} km/h</p>
        </div>
      </div>

      {interactive ? (
        <div className="space-y-2 rounded-lg border border-slate-800 bg-[#0b101d] p-3 text-xs">
          <label className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Ambient Temp</span>
            <input
              type="range"
              min={18}
              max={48}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value))}
              className="w-36 accent-cyan-400"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Relative Humidity</span>
            <input
              type="range"
              min={10}
              max={90}
              value={humidityPct}
              onChange={(e) => setHumidityPct(Number(e.target.value))}
              className="w-36 accent-cyan-400"
            />
          </label>
          <label className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Wind Velocity</span>
            <input
              type="range"
              min={5}
              max={60}
              value={windKmh}
              onChange={(e) => setWindKmh(Number(e.target.value))}
              className="w-36 accent-cyan-400"
            />
          </label>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#0b101d] px-3 py-2 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <BellRing className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <span>Weather API Telemetry Pipeline</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-400">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Early Warning</span>
          </span>
        </div>
      )}
    </div>
  );
}

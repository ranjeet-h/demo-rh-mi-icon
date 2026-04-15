
import type { ComponentType, ReactNode } from 'react'
import { IconProvider, type IconProps, type IconStyle } from 'rh-mi-react'
import './App.css'
import * as IconCatalog from './icons'
import {
  ArrowBack,
  Call,
  Close,
  DarkMode,
  Dashboard,
  Favorite,
  Home,
  LightMode,
  LocationOn,
  Mail,
  Menu,
  Notifications,
  Person,
  Search,
  Settings,
  ShoppingCart,
  Star,
} from './icons'

type IconComponent = ComponentType<IconProps>

type IconEntry = {
  exportName: string
  name: string
  Icon: IconComponent
}

type StyleVariant = {
  style: IconStyle
  label: string
  description: string
  tone: string
}

const formatIconName = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, '$1 $2')

const generatedIcons: IconEntry[] = Object.entries(IconCatalog)
  .filter(([, Icon]) => typeof Icon === 'function')
  .map(([exportName, Icon]) => ({
    exportName,
    name: formatIconName(exportName),
    Icon: Icon as IconComponent,
  }))
  .sort((left, right) => left.name.localeCompare(right.name))

const styleOrder: IconStyle[] = ['rounded', 'sharp', 'outlined']

const colorClasses = [
  'text-slate-400', 'text-slate-500', 'text-slate-600', 'text-slate-700',
  'text-gray-400', 'text-gray-500', 'text-gray-600', 'text-gray-700',
  'text-zinc-400', 'text-zinc-500', 'text-zinc-600', 'text-zinc-700',
  'text-neutral-400', 'text-neutral-500', 'text-neutral-600', 'text-neutral-700',
  'text-stone-400', 'text-stone-500', 'text-stone-600', 'text-stone-700',
  'text-red-400', 'text-red-500', 'text-red-600', 'text-red-700', 'text-red-800',
  'text-orange-400', 'text-orange-500', 'text-orange-600', 'text-orange-700', 'text-orange-800',
  'text-amber-400', 'text-amber-500', 'text-amber-600', 'text-amber-700', 'text-amber-800',
  'text-yellow-400', 'text-yellow-500', 'text-yellow-600', 'text-yellow-700', 'text-yellow-800',
  'text-lime-400', 'text-lime-500', 'text-lime-600', 'text-lime-700', 'text-lime-800',
  'text-green-400', 'text-green-500', 'text-green-600', 'text-green-700', 'text-green-800',
  'text-emerald-400', 'text-emerald-500', 'text-emerald-600', 'text-emerald-700', 'text-emerald-800',
  'text-teal-400', 'text-teal-500', 'text-teal-600', 'text-teal-700', 'text-teal-800',
  'text-cyan-400', 'text-cyan-500', 'text-cyan-600', 'text-cyan-700', 'text-cyan-800',
  'text-sky-400', 'text-sky-500', 'text-sky-600', 'text-sky-700', 'text-sky-800',
  'text-blue-400', 'text-blue-500', 'text-blue-600', 'text-blue-700', 'text-blue-800',
  'text-indigo-400', 'text-indigo-500', 'text-indigo-600', 'text-indigo-700', 'text-indigo-800',
  'text-violet-400', 'text-violet-500', 'text-violet-600', 'text-violet-700', 'text-violet-800',
  'text-purple-400', 'text-purple-500', 'text-purple-600', 'text-purple-700', 'text-purple-800',
  'text-fuchsia-400', 'text-fuchsia-500', 'text-fuchsia-600', 'text-fuchsia-700', 'text-fuchsia-800',
  'text-pink-400', 'text-pink-500', 'text-pink-600', 'text-pink-700', 'text-pink-800',
  'text-rose-400', 'text-rose-500', 'text-rose-600', 'text-rose-700', 'text-rose-800',
]

const styleVariants: StyleVariant[] = [
  {
    style: 'rounded',
    label: 'Rounded',
    description: 'Soft corners for friendlier product surfaces.',
    tone: 'from-cyan-400/30 via-sky-500/10 to-transparent',
  },
  {
    style: 'outlined',
    label: 'Outlined',
    description: 'Lightweight strokes for dense, utility-heavy layouts.',
    tone: 'from-amber-400/30 via-orange-500/10 to-transparent',
  },
  {
    style: 'sharp',
    label: 'Sharp',
    description: 'Tighter geometry for dashboards and control panels.',
    tone: 'from-fuchsia-400/30 via-rose-500/10 to-transparent',
  },
]

const codeSample = String.raw`import { IconProvider } from 'rh-mi-react'
import { Search, Home } from './icons'

export default function App() {
  return (
    <IconProvider defaults={{ iconStyle: 'rounded', fill: 0 }}>
      <div className="flex gap-3">
        <Search className="text-sky-500 text-4xl" />
        <Home style={{ color: '#0ea5e9', fontSize: 24 }} />
      </div>
    </IconProvider>
  )
}`

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl space-y-3">
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">{title}</h2>
      <p className="text-sm leading-7 text-stone-600 sm:text-base">{description}</p>
    </div>
  )
}

function Panel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`panel rounded-[2rem] border border-white/60 bg-white/72 ${className}`}>{children}</div>
}

function FeatureCard({ title, description, children, note }: { title: string; description: string; children: ReactNode; note: string }) {
  return (
    <Panel className="p-6 sm:p-7">
      <div className="space-y-4">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-stone-950">{title}</h3>
          <p className="text-sm leading-6 text-stone-600">{description}</p>
        </div>
        {children}
        <p className="text-xs uppercase tracking-[0.26em] text-stone-500">{note}</p>
      </div>
    </Panel>
  )
}

function App() {
  return (
    <IconProvider defaults={{ iconStyle: 'rounded', fill: 0, size: 28 }}>
      <div className="app-shell min-h-screen overflow-hidden bg-stone-100 text-stone-950">
        <div className="noise-overlay" aria-hidden="true" />

        <main className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
          <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <Panel className="p-7 sm:p-10">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-stone-500">
                  <span className="rounded-full border border-stone-900/10 bg-stone-950 px-3 py-1 text-stone-50">rh-mi-react</span>
                  <span>Provider defaults</span>
                  <span>Tailwind styling</span>
                  <span>{generatedIcons.length} generated icons</span>
                </div>

                <div className="space-y-4">
                  <h1 className="max-w-3xl text-5xl font-semibold leading-[0.92] tracking-[-0.04em] text-stone-950 sm:text-6xl lg:text-7xl">
                    Material icons showcased like a real design system, not a bare demo row.
                  </h1>
                  <p className="max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
                    This page uses the generated icon components directly, wraps them in an IconProvider, and demonstrates Tailwind classes, inline styles, nested provider overrides, style families, fill modes, sizing, color props, accessibility labels, and the package metadata attributes.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl border border-stone-900/10 bg-stone-950 px-5 py-4 text-stone-50">
                    <p className="text-3xl font-semibold">3</p>
                    <p className="mt-1 text-sm text-stone-300">Built-in styles</p>
                  </div>
                  <div className="rounded-3xl border border-stone-900/10 bg-white px-5 py-4">
                    <p className="text-3xl font-semibold">2</p>
                    <p className="mt-1 text-sm text-stone-500">Fill variants</p>
                  </div>
                  <div className="rounded-3xl border border-stone-900/10 bg-white px-5 py-4">
                    <p className="text-3xl font-semibold">{generatedIcons.length}</p>
                    <p className="mt-1 text-sm text-stone-500">Generated components</p>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-stone-900/10 bg-stone-950 p-5 text-stone-100 shadow-[0_24px_80px_rgba(24,24,27,0.22)]">
                  <div className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-stone-400">
                    <span className="h-2 w-2 rounded-full bg-rose-400" />
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="ml-3">src/App.tsx</span>
                  </div>
                  <pre className="overflow-x-auto text-xs leading-6 text-stone-300 sm:text-sm">{codeSample}</pre>
                </div>
              </div>
            </Panel>

            <Panel className="relative p-7 sm:p-8">
              <div className="absolute inset-x-6 top-6 h-36 rounded-full bg-gradient-to-r from-cyan-300/35 via-amber-200/35 to-fuchsia-300/35 blur-3xl" aria-hidden="true" />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="section-kicker">Live Preview</p>
                    <h2 className="mt-2 text-2xl font-semibold text-stone-950">Default provider in action</h2>
                  </div>
                  <Search className="text-sky-500 text-4xl sm:text-5xl" aria-label="Search preview icon" />
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="icon-tile col-span-2 sm:col-span-1">
                    <Home className="text-emerald-500 text-5xl" aria-label="Home icon with Tailwind className" iconStyle='sharp' />
                    <div>
                      <p className="text-sm font-medium text-stone-950">Tailwind className</p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">Uses currentColor, so text utilities style the SVG immediately.</p>
                    </div>
                  </div>

                  <div className="icon-tile">
                    <Favorite style={{ color: '#ec4899', fontSize: 34 }} aria-label="Favorite icon with inline style" />
                    <div>
                      <p className="text-sm font-medium text-stone-950">Inline style</p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">Direct style overrides also work for color and size.</p>
                    </div>
                  </div>

                  <div className="icon-tile">
                    <ShoppingCart color="#f97316" size={34} aria-label="Shopping cart icon using props" />
                    <div>
                      <p className="text-sm font-medium text-stone-950">Props API</p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">`size` maps to font-size and `color` maps to currentColor.</p>
                    </div>
                  </div>

                  <div className="icon-tile">
                    <Notifications className="text-stone-950 text-4xl" fill={1} aria-label="Notifications filled icon" />
                    <div>
                      <p className="text-sm font-medium text-stone-950">Per-icon override</p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">Any single icon can opt into a different fill or style.</p>
                    </div>
                  </div>

                  <div className="icon-tile col-span-2 sm:col-span-2">
                    <div className="flex w-full items-center gap-3 rounded-[1.5rem] border border-stone-900/10 bg-stone-950 px-3 py-3 text-stone-50 sm:px-4">
                      <button
                        type="button"
                        className="shrink-0 rounded-full bg-white/10 p-3 text-stone-100 transition hover:bg-white/20"
                        aria-label="Open menu"
                      >
                        <Menu />
                      </button>
                      <div className="flex min-w-0 flex-1 items-center gap-3 rounded-full bg-white/10 px-4 py-3 text-stone-200">
                        <Search className="shrink-0 text-cyan-300" aria-label="Search field icon" />
                        <span className="truncate text-xs text-stone-300 sm:text-sm">Command palette, inbox, analytics</span>
                      </div>
                      <button
                        type="button"
                        className="shrink-0 rounded-full bg-white/10 p-3 text-rose-300 transition hover:bg-white/20"
                        aria-label="Close panel"
                      >
                        <Close className="text-rose-300" />
                      </button>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-stone-950">Action bar scenario</p>
                      <p className="mt-1 text-xs leading-5 text-stone-500">Icons inherit context naturally inside buttons, nav, search, and command UIs.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Panel>
          </section>

          <section className="space-y-5 pt-4">
            <SectionHeading
              eyebrow="Usage Patterns"
              title="The main integration paths are all visible on one page."
              description="These examples mirror how the package is typically consumed: Tailwind text utilities, inline style props, explicit size and color props, and nested providers for local defaults."
            />

            <div className="grid gap-5 lg:grid-cols-2">
              <FeatureCard
                title="Tailwind utility classes"
                description="Because each SVG renders with currentColor, Tailwind text color and text size classes apply cleanly."
                note="Search and Home use className styling"
              >
                <div className="flex items-center gap-5 rounded-[1.75rem] border border-stone-900/10 bg-gradient-to-r from-sky-50 via-white to-emerald-50 px-5 py-6">
                  <Search className="text-sky-500 text-5xl" aria-label="Search icon using Tailwind className" />
                  <Home className="text-emerald-500 text-5xl" aria-label="Home icon using Tailwind className" />
                  <Dashboard className="text-stone-950 text-5xl" aria-label="Dashboard icon using Tailwind className" />
                </div>
              </FeatureCard>

              <FeatureCard
                title="Inline style and direct props"
                description="Use inline styles when you need a one-off look, or use explicit props for color and sizing when the values come from data or tokens."
                note="Home uses inline style, Favorite and Star use size and color props"
              >
                <div className="flex flex-wrap items-center gap-5 rounded-[1.75rem] border border-stone-900/10 bg-stone-950 px-5 py-6 text-stone-50">
                  <Home style={{ color: '#0ea5e9', fontSize: 24 }} aria-label="Home icon with inline style" />
                  <Favorite color="#fb7185" size={34} aria-label="Favorite icon using color and size props" />
                  <Star color="#facc15" size={40} aria-label="Star icon using color and size props" />
                  <Settings style={{ color: '#d6d3d1', fontSize: 30 }} aria-label="Settings icon with inline style" />
                </div>
              </FeatureCard>

              <FeatureCard
                title="Explicit style props"
                description="When you want a specific icon family, pass it directly as a prop like `iconStyle='sharp'` on the icon component."
                note="Each icon below uses explicit sharp and fill props"
              >
                <div className="rounded-[1.75rem] border border-stone-900/10 bg-gradient-to-br from-amber-100 via-white to-rose-100 p-5">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="flex items-center gap-3 rounded-[1.5rem] bg-white/90 px-4 py-4">
                      <ShoppingCart iconStyle="sharp" fill={1} size={30} color="#111827" aria-label="Shopping cart icon using explicit sharp style" />
                      <div>
                        <p className="text-sm font-medium text-stone-950">Checkout</p>
                        <p className="text-xs text-stone-500">Explicit `iconStyle=&quot;sharp&quot;`</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 rounded-[1.5rem] bg-white/90 px-4 py-4">
                      <Notifications iconStyle="sharp" fill={1} size={30} color="#111827" aria-label="Notifications icon using explicit sharp style" />
                      <div>
                        <p className="text-sm font-medium text-stone-950">Alerts</p>
                        <p className="text-xs text-stone-500">Style is set per icon instead of by provider</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FeatureCard>

              <FeatureCard
                title="Accessible interactive icons"
                description="Icons used alone inside controls should carry labels. The SVGs forward accessibility props, so button-only actions remain readable."
                note="Buttons below use aria-label for icon-only actions"
              >
                <div className="flex flex-wrap gap-3 rounded-[1.75rem] border border-stone-900/10 bg-white px-5 py-6">
                  <button type="button" className="rounded-full border border-stone-900/10 bg-stone-950 p-4 text-stone-50 transition hover:-translate-y-0.5 hover:bg-stone-800" aria-label="Open navigation">
                    <Menu aria-label="Open navigation icon" />
                  </button>
                  <button type="button" className="rounded-full border border-stone-900/10 bg-white p-4 transition hover:-translate-y-0.5 hover:bg-stone-50" aria-label="Go back">
                    <ArrowBack aria-label="Back icon" />
                  </button>
                  <button type="button" className="rounded-full border border-stone-900/10 bg-white p-4 transition hover:-translate-y-0.5 hover:bg-stone-50" aria-label="Switch to dark theme">
                    <DarkMode aria-label="Dark mode icon" />
                  </button>
                  <button type="button" className="rounded-full border border-stone-900/10 bg-white p-4 transition hover:-translate-y-0.5 hover:bg-stone-50" aria-label="Switch to light theme">
                    <LightMode aria-label="Light mode icon" />
                  </button>
                  <button type="button" className="rounded-full border border-rose-200 bg-rose-50 p-4 text-rose-500 transition hover:-translate-y-0.5 hover:bg-rose-100" aria-label="Close dialog">
                    <Close aria-label="Close icon" />
                  </button>
                </div>
              </FeatureCard>
            </div>
          </section>

          <section className="space-y-5 pt-4">
            <SectionHeading
              eyebrow="Styles + Fill"
              title="Three visual families and two fill modes give you the main surface-level controls."
              description="The generated files include rounded, outlined, and sharp path data. Fill can be toggled per icon or inherited from a provider."
            />

            <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
              <div className="grid gap-5 lg:grid-cols-3">
                {styleVariants.map((variant) => (
                  <Panel key={variant.style} className="overflow-hidden p-0">
                    <div className={`h-28 bg-gradient-to-br ${variant.tone}`} aria-hidden="true" />
                    <div className="space-y-4 p-6">
                      <div>
                        <h3 className="text-xl font-semibold text-stone-950">{variant.label}</h3>
                        <p className="mt-2 text-sm leading-6 text-stone-600">{variant.description}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {[Notifications, ShoppingCart, Mail, Call].map((Icon, index) => (
                          <div key={`${variant.style}-${index}`} className="rounded-[1.4rem] border border-stone-900/10 bg-white px-4 py-5">
                            <Icon iconStyle={variant.style} size={34} color="#1c1917" aria-label={`${variant.label} style icon ${index + 1}`} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </Panel>
                ))}
              </div>

              <Panel className="p-6 sm:p-7">
                <div className="space-y-5">
                  <div>
                    <p className="section-kicker">Fill Comparison</p>
                    <h3 className="mt-2 text-2xl font-semibold text-stone-950">Outline vs filled state</h3>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.6rem] border border-stone-900/10 bg-white p-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-500">fill=0</p>
                      <div className="mt-4 flex items-center gap-4 text-stone-950">
                        <Favorite fill={0} size={36} aria-label="Favorite icon outline state" />
                        <Star fill={0} size={36} aria-label="Star icon outline state" />
                        <Notifications fill={0} size={36} aria-label="Notifications icon outline state" />
                      </div>
                    </div>
                    <div className="rounded-[1.6rem] border border-stone-900/10 bg-stone-950 p-5 text-stone-50">
                      <p className="text-xs uppercase tracking-[0.28em] text-stone-400">fill=1</p>
                      <div className="mt-4 flex items-center gap-4">
                        <Favorite fill={1} size={36} color="#fb7185" aria-label="Favorite icon filled state" />
                        <Star fill={1} size={36} color="#facc15" aria-label="Star icon filled state" />
                        <Notifications fill={1} size={36} color="#67e8f9" aria-label="Notifications icon filled state" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[1.6rem] border border-dashed border-stone-900/15 bg-stone-50 px-4 py-4 text-sm leading-7 text-stone-600">
                    `fill`, `iconStyle`, `size`, and `color` are the visibly important runtime controls. The package also forwards `weight`, `grade`, and `opticalSize` as SVG data attributes for downstream styling or inspection.
                  </div>
                </div>
              </Panel>
            </div>
          </section>

          <section className="space-y-5 pt-4">
            <SectionHeading
              eyebrow="Scenario Grid"
              title="Icons feel more useful when they appear in believable product surfaces."
              description="This section places the generated set into dashboard, messaging, commerce, and contact-style snippets so you can judge consistency across contexts rather than in isolation."
            />

            <div className="grid gap-5 lg:grid-cols-3">
              <Panel className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="section-kicker">Dashboard</p>
                      <h3 className="mt-2 text-xl font-semibold text-stone-950">Control surface</h3>
                    </div>
                    <Dashboard className="text-cyan-500 text-4xl" aria-label="Dashboard icon" />
                  </div>
                  <div className="space-y-3 rounded-[1.6rem] border border-stone-900/10 bg-stone-950 p-4 text-stone-50">
                    <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-3">
                      <Notifications className="text-cyan-300" aria-label="Notifications icon" />
                      <span className="text-sm text-stone-200">7 new alerts synced in the last hour</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-3 py-3">
                      <Settings className="text-amber-300" aria-label="Settings icon" />
                      <span className="text-sm text-stone-200">System defaults inherit from one provider</span>
                    </div>
                  </div>
                </div>
              </Panel>

              <Panel className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="section-kicker">Commerce</p>
                      <h3 className="mt-2 text-xl font-semibold text-stone-950">Store actions</h3>
                    </div>
                    <ShoppingCart className="text-orange-500 text-4xl" aria-label="Shopping cart icon" />
                  </div>
                  <div className="flex flex-wrap gap-3 rounded-[1.6rem] border border-stone-900/10 bg-gradient-to-r from-amber-50 via-white to-rose-50 p-4">
                    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-sm shadow-stone-950/5">
                      <Favorite color="#e11d48" fill={1} aria-label="Favorite wishlist icon" />
                      <span className="text-sm text-stone-700">Wishlist</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-sm shadow-stone-950/5">
                      <ShoppingCart color="#ea580c" aria-label="Shopping cart add to cart icon" />
                      <span className="text-sm text-stone-700">Add to cart</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-full bg-white px-4 py-3 shadow-sm shadow-stone-950/5">
                      <Star color="#ca8a04" fill={1} aria-label="Star reviews icon" />
                      <span className="text-sm text-stone-700">Top-rated</span>
                    </div>
                  </div>
                </div>
              </Panel>

              <Panel className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="section-kicker">Contact</p>
                      <h3 className="mt-2 text-xl font-semibold text-stone-950">Quick links</h3>
                    </div>
                    <Person className="text-fuchsia-500 text-4xl" aria-label="Person icon" />
                  </div>
                  <div className="space-y-3 rounded-[1.6rem] border border-stone-900/10 bg-white p-4">
                    <div className="flex items-center gap-3 rounded-2xl bg-stone-50 px-4 py-3">
                      <Call className="text-emerald-500" aria-label="Call icon" />
                      <span className="text-sm text-stone-700">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-stone-50 px-4 py-3">
                      <Mail className="text-sky-500" aria-label="Mail icon" />
                      <span className="text-sm text-stone-700">icons@demo.local</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-2xl bg-stone-50 px-4 py-3">
                      <LocationOn className="text-rose-500" aria-label="Location icon" />
                      <span className="text-sm text-stone-700">Bengaluru, India</span>
                    </div>
                  </div>
                </div>
              </Panel>
            </div>
          </section>

          <section className="space-y-5 pt-4">
            <SectionHeading
              eyebrow="Icon Matrix"
              title="More than 100 repo icons, each shown as rounded, sharp, and outlined in sequence."
              description="Every row below is a generated icon from src/icons. The row order stays fixed as rounded, sharp, then outlined, while the colors rotate through a broad Tailwind palette so each icon line gets its own identity."
            />

            <Panel className="overflow-hidden p-0">
              <div className="border-b border-stone-900/10 bg-white/80 px-4 py-4 backdrop-blur sm:px-6">
                <div className="grid min-w-[860px] grid-cols-[minmax(220px,1.2fr)_repeat(3,minmax(0,1fr))] gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-stone-500">
                  <span>Icon</span>
                  <span>Rounded</span>
                  <span>Sharp</span>
                  <span>Outlined</span>
                </div>
              </div>

              <div className="max-h-[1100px] overflow-auto px-3 py-3 sm:px-4">
                <div className="min-w-[860px] space-y-3">
                  {generatedIcons.map(({ exportName, name, Icon }, index) => {
                    const colorClass = colorClasses[index % colorClasses.length]

                    return (
                      <div
                        key={exportName}
                        className="grid grid-cols-[minmax(220px,1.2fr)_repeat(3,minmax(0,1fr))] gap-3 rounded-3xl border border-white/70 bg-white/70 p-3 shadow-[0_12px_40px_rgba(24,24,27,0.05)]"
                      >
                        <div className="flex items-center gap-4 rounded-3xl bg-stone-950 px-4 py-4 text-stone-50">
                          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ${colorClass}`}>
                            <Icon iconStyle="rounded" size={32} aria-label={`${name} hero icon`} />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-base font-semibold text-white">{name}</p>
                            <p className="mt-1 truncate text-[11px] uppercase tracking-[0.24em] text-stone-400">
                              src/icons/{exportName}.tsx
                            </p>
                          </div>
                        </div>

                        {styleOrder.map((style) => (
                          <div
                            key={`${exportName}-${style}`}
                            className="flex items-center gap-4 rounded-3xl border border-stone-900/10 bg-gradient-to-br from-white to-stone-50 px-4 py-4"
                          >
                            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-stone-100 ${colorClass}`}>
                              <Icon iconStyle={style} size={34} aria-label={`${name} ${style} icon`} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold capitalize text-stone-950">{style}</p>
                              <p className="mt-1 text-xs uppercase tracking-[0.22em] text-stone-500">{colorClass.replace('text-', '')}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              </div>
            </Panel>
          </section>
        </main>
      </div>
    </IconProvider>
  )
}

export default App

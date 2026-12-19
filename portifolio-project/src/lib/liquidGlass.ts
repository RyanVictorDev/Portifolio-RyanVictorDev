/**
 * Liquid glass de verdade: a borda do elemento entorta o que está atrás
 * (como uma lente), separa um pouco as cores (aberração cromática) e o miolo
 * fica limpo. Só o Chromium aceita `url()` em `backdrop-filter`; nos outros
 * navegadores fica o vidro fosco do CSS (`.liquid`).
 *
 * Uso: <div class="liquid" v-liquid="{ radius: 26, bezel: 18, depth: 30 }">
 */
import type { Directive } from 'vue'

export interface LiquidOptions {
  radius?: number
  bezel?: number
  depth?: number
  dispersion?: number
  blur?: number
  saturate?: number
}

const SVG_NS = 'http://www.w3.org/2000/svg'
const MAX_MAP = 320
let counter = 0
let host: SVGSVGElement | null = null

export function supportsLiquid (): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-transparency: reduce)').matches) return false
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } })
    .userAgentData?.brands
  return !!brands?.some(b => /Chromium/i.test(b.brand))
}

function svgHost (): SVGSVGElement {
  if (host && document.body.contains(host)) return host
  host = document.createElementNS(SVG_NS, 'svg')
  host.setAttribute('aria-hidden', 'true')
  host.setAttribute('width', '0')
  host.setAttribute('height', '0')
  host.style.position = 'absolute'
  host.style.pointerEvents = 'none'
  document.body.appendChild(host)
  return host
}

/** Mapa de deslocamento: R = x, G = y, 128 = parado. Só a faixa da borda mexe. */
function displacementMap (w: number, h: number, radius: number, bezel: number): string {
  const scale = Math.min(1, MAX_MAP / Math.max(w, h))
  const mw = Math.max(2, Math.round(w * scale))
  const mh = Math.max(2, Math.round(h * scale))
  const canvas = document.createElement('canvas')
  canvas.width = mw
  canvas.height = mh
  const ctx = canvas.getContext('2d')!
  const img = ctx.createImageData(mw, mh)
  const r = Math.min(radius, w / 2, h / 2)
  const hx = w / 2 - r
  const hy = h / 2 - r

  for (let j = 0; j < mh; j++) {
    for (let i = 0; i < mw; i++) {
      const px = (i + 0.5) / scale - w / 2
      const py = (j + 0.5) / scale - h / 2
      const qx = Math.abs(px) - hx
      const qy = Math.abs(py) - hy
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const outside = Math.hypot(ox, oy)
      const sdf = outside + Math.min(Math.max(qx, qy), 0) - r
      const inside = -sdf

      let nx = 0
      let ny = 0
      if (qx > 0 && qy > 0 && outside > 0) {
        nx = (ox / outside) * Math.sign(px)
        ny = (oy / outside) * Math.sign(py)
      } else if (qx > qy) {
        nx = Math.sign(px)
      } else {
        ny = Math.sign(py)
      }

      let t = 1 - inside / bezel
      t = Math.min(1, Math.max(0, t))
      const s = t * t * (3 - 2 * t)
      const k = (j * mw + i) * 4
      img.data[k] = 128 + Math.round(-nx * s * 127)
      img.data[k + 1] = 128 + Math.round(-ny * s * 127)
      img.data[k + 2] = 128
      img.data[k + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL()
}

const CHANNELS = [
  '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0',
  '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0',
  '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0',
]

function buildFilter (id: string, w: number, h: number, o: Required<LiquidOptions>): SVGFilterElement {
  const f = document.createElementNS(SVG_NS, 'filter')
  const set = (el: Element, attrs: Record<string, string | number>) => {
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v))
    return el
  }
  set(f, {
    id, x: 0, y: 0, width: w, height: h,
    filterUnits: 'userSpaceOnUse',
    primitiveUnits: 'userSpaceOnUse',
    'color-interpolation-filters': 'sRGB',
  })
  const image = set(document.createElementNS(SVG_NS, 'feImage'), {
    x: 0, y: 0, width: w, height: h, preserveAspectRatio: 'none', result: 'map',
  })
  image.setAttribute('href', displacementMap(w, h, o.radius, o.bezel))
  f.appendChild(image)

  const names = ['r', 'g', 'b']
  names.forEach((name, i) => {
    f.appendChild(set(document.createElementNS(SVG_NS, 'feDisplacementMap'), {
      in: 'SourceGraphic', in2: 'map',
      scale: o.depth - i * o.dispersion,
      xChannelSelector: 'R', yChannelSelector: 'G',
      result: `d${name}`,
    }))
    f.appendChild(set(document.createElementNS(SVG_NS, 'feColorMatrix'), {
      in: `d${name}`, type: 'matrix', values: CHANNELS[i], result: name,
    }))
  })
  f.appendChild(set(document.createElementNS(SVG_NS, 'feBlend'), { in: 'r', in2: 'g', mode: 'screen', result: 'rg' }))
  f.appendChild(set(document.createElementNS(SVG_NS, 'feBlend'), { in: 'rg', in2: 'b', mode: 'screen', result: 'rgb' }))
  if (o.blur > 0) {
    f.appendChild(set(document.createElementNS(SVG_NS, 'feGaussianBlur'), { in: 'rgb', stdDeviation: o.blur }))
  }
  return f
}

interface State {
  id: string
  filter: SVGFilterElement | null
  ro: ResizeObserver
  opts: Required<LiquidOptions>
  size: string
}

const states = new WeakMap<HTMLElement, State>()

function render (el: HTMLElement, st: State) {
  const w = Math.round(el.offsetWidth)
  const h = Math.round(el.offsetHeight)
  if (!w || !h) return
  const key = `${w}x${h}`
  if (key === st.size && st.filter) return
  st.size = key
  st.filter?.remove()
  st.filter = buildFilter(st.id, w, h, st.opts)
  svgHost().appendChild(st.filter)
  const value = `url(#${st.id}) saturate(${st.opts.saturate})`
  el.style.setProperty('backdrop-filter', value)
  el.style.setProperty('-webkit-backdrop-filter', value)
  el.dataset.liquid = 'on'
}

export const liquid: Directive<HTMLElement, LiquidOptions | undefined> = {
  mounted (el, binding) {
    if (!supportsLiquid()) return
    const opts: Required<LiquidOptions> = {
      radius: 24, bezel: 18, depth: 30, dispersion: 4, blur: 3, saturate: 1.6,
      ...binding.value,
    }
    const st: State = {
      id: `liquid-${++counter}`,
      filter: null,
      opts,
      size: '',
      ro: new ResizeObserver(() => render(el, st)),
    }
    states.set(el, st)
    st.ro.observe(el)
    render(el, st)
  },
  unmounted (el) {
    const st = states.get(el)
    if (!st) return
    st.ro.disconnect()
    st.filter?.remove()
    el.style.removeProperty('backdrop-filter')
    el.style.removeProperty('-webkit-backdrop-filter')
    delete el.dataset.liquid
    states.delete(el)
  },
}

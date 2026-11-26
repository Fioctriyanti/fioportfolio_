"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

export type LensSlide = {
  title: string
  caption: string
  image: string
}

type CurvedLensCarouselProps = {
  slides: LensSlide[]
  labelledBy: string
  title: string
  summary: string
  bend?: number
}

// #region motion
/** Wraps any index into 0..n-1. */
export function wrap(i: number, n: number): number {
  return n > 0 ? ((i % n) + n) % n : 0
}

/** Signed distance of slide i from the scroll position, taking the short way round a loop of n. */
export function offsetOf(i: number, pos: number, n: number): number {
  if (n <= 0) return 0
  const d = wrap(i - pos + n / 2, n) - n / 2
  return d
}

/** Where a flick comes to rest: the nearest whole slide past the release, at most `max` away. */
export function restFor(pos: number, velocity: number, max = 3): number {
  const throwTo = pos + Math.max(-max, Math.min(max, velocity * 0.18))
  return Math.round(throwTo)
}

/** One step of a critically damped spring (slides, slides/s, seconds). */
export function springStep(pos: number, vel: number, target: number, dt: number, omega = 11): [number, number] {
  const a = (target - pos) * omega * omega - vel * 2 * omega
  const v = vel + a * dt
  return [pos + v * dt, v]
}

/** Card size in px for a stage of w × h: portrait cards, smaller share of a wide stage. */
export function cardSize(w: number, h: number): [number, number] {
  const cw = Math.min(Math.max(w * 0.22, Math.min(w * 0.56, 210)), h * 0.62)
  return [Math.round(cw), Math.round(cw * 1.25)]
}

/** "01" style counter. */
export function pad2(n: number): string {
  return n < 10 ? "0" + n : String(n)
}
// #endregion

const VERT =
  "attribute vec2 aPos;" +
  "uniform vec2 uRes;uniform vec2 uSize;uniform float uX;uniform float uBend;uniform float uVel;uniform float uIntro;uniform float uLift;" +
  "varying vec2 vUv;varying float vX;" +
  "void main(){" +
  "vec2 p=vec2(uX+(aPos.x-.5)*uSize.x,(aPos.y-.5)*uSize.y);" +
  "p.y-=(1.-uIntro)*uSize.y*.9;" +
  "vec2 n=p/(uRes*.5);" +
  "float x=clamp(n.x,-1.4,1.4);" +
  "n.y*=1.+uBend*x*x;" +
  "n.y+=uVel*.05*sin(aPos.x*3.14159)*(aPos.y-.5);" +
  "n.x*=1.-.06*uBend*x*x;n.y+=uLift;" +
  "vUv=aPos;vX=x;" +
  "gl_Position=vec4(n,0.,1.);}"

const FRAG =
  "precision highp float;" +
  "uniform sampler2D uTex;uniform vec2 uSize;uniform float uAspect;uniform float uVel;uniform float uIntro;uniform float uShift;uniform float uReady;" +
  "varying vec2 vUv;varying float vX;" +
  "float box(vec2 q,vec2 b,float r){vec2 d=abs(q)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}" +
  "void main(){" +
  "float a=uSize.x/uSize.y;vec2 uv=vUv-.5;" +
  "if(uAspect>a)uv.x*=a/uAspect;else uv.y*=uAspect/a;" +
  "uv=uv/1.12+.5;uv.x+=uShift;" +
  "float ca=(.0012+.0045*vX*vX)*(1.+abs(uVel)*1.2);" +
  "vec3 c=vec3(texture2D(uTex,uv+vec2(ca,0.)).r,texture2D(uTex,uv).g,texture2D(uTex,uv-vec2(ca,0.)).b);" +
  "c=mix(vec3(.11,.11,.12),c,uReady);" +
  "c*=1.-.42*min(1.,vX*vX);" +
  "float d=box((vUv-.5)*uSize,uSize*.5,14.);" +
  "float rim=smoothstep(-5.,0.,d);" +
  "c+=rim*.10;" +
  "c+=.07*smoothstep(.55,1.,vUv.y)*(1.-abs(vX));" +
  "float al=(1.-smoothstep(-.75,.75,d))*uIntro;" +
  "gl_FragColor=vec4(c*al,al);}"

type GLState = {
  gl: WebGLRenderingContext
  prog: WebGLProgram
  buf: WebGLBuffer
  count: number
  u: Record<string, WebGLUniformLocation | null>
  tex: { t: WebGLTexture; aspect: number; ready: boolean }[]
}

function shader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type) as WebGLShader
  gl.shaderSource(s, src)
  gl.compileShader(s)
  return s
}

/** A (segX × segY) grid of quads as triangles, positions 0..1. */
function grid(segX: number, segY: number): Float32Array {
  const out: number[] = []
  for (let y = 0; y < segY; y++)
    for (let x = 0; x < segX; x++) {
      const x0 = x / segX, x1 = (x + 1) / segX, y0 = y / segY, y1 = (y + 1) / segY
      out.push(x0, y0, x1, y0, x0, y1, x0, y1, x1, y0, x1, y1)
    }
  return new Float32Array(out)
}


export default function CurvedLensCarousel({ slides, labelledBy, title, summary, bend = 0.55 }: CurvedLensCarouselProps) {
  const n = slides.length
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const moveRef = useRef<(direction: number) => void>(null)
  const [index, setIndex] = useState(0)
  const [noGL, setNoGL] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage || n === 0) return
    const context = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: true, alpha: true })
    if (!context) {
      setNoGL(true)
      return
    }
    const gl = context
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    const prog = gl.createProgram() as WebGLProgram
    const vertex = shader(gl, gl.VERTEX_SHADER, VERT)
    const fragment = shader(gl, gl.FRAGMENT_SHADER, FRAG)
    gl.attachShader(prog, vertex)
    gl.attachShader(prog, fragment)
    gl.linkProgram(prog)
    gl.deleteShader(vertex)
    gl.deleteShader(fragment)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("3d-curved-carousel: " + gl.getProgramInfoLog(prog))
      setNoGL(true)
      gl.deleteProgram(prog)
      return
    }
    gl.useProgram(prog)
    const mesh = grid(36, 12)
    const buf = gl.createBuffer() as WebGLBuffer
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, "aPos")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const u: GLState["u"] = {}
    for (const k of ["uRes", "uSize", "uX", "uBend", "uVel", "uIntro", "uTex", "uAspect", "uShift", "uReady", "uLift"]) u[k] = gl.getUniformLocation(prog, k)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)

    let disposed = false
    const tex = slides.map(() => {
      const t = gl.createTexture() as WebGLTexture
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([28, 28, 30, 255]))
      for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
        gl.texParameteri(gl.TEXTURE_2D, p, v)
      return { t, aspect: 0.8, ready: false, requested: false }
    })

    function loadTexture(index: number) {
      const entry = tex[index]
      if (entry.requested) return
      entry.requested = true
      const image = new window.Image()
      image.decoding = "async"
      image.onload = () => {
        if (disposed || gl.isContextLost()) return
        const scale = Math.min(1, 900 / Math.max(image.naturalWidth, image.naturalHeight))
        const thumbnail = document.createElement("canvas")
        thumbnail.width = Math.max(1, Math.round(image.naturalWidth * scale))
        thumbnail.height = Math.max(1, Math.round(image.naturalHeight * scale))
        const context = thumbnail.getContext("2d")
        context?.drawImage(image, 0, 0, thumbnail.width, thumbnail.height)
        gl.bindTexture(gl.TEXTURE_2D, entry.t)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, context ? thumbnail : image)
        entry.aspect = image.naturalWidth / image.naturalHeight
        entry.ready = true
        kick()
      }
      image.src = slides[index].image
    }

    // Stage size, measured on resize only; the frame loop reads these numbers.
    let W = 1, H = 1, dpr = 1, cw = 1, ch = 1, gap = 1
    let pos = 0, vel = 0, target = 0
    let dragging = false, dragX = 0, dragPos = 0, lastX = 0, lastT = 0, flick = 0
    let raf = 0, last = 0, visible = false, current = 0
    let pointerId: number | null = null

    const resize = (w: number, h: number) => {
      W = Math.max(1, w)
      H = Math.max(1, h)
      dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      ;[cw, ch] = cardSize(W, H)
      gap = cw * 0.14
      gl.viewport(0, 0, canvas.width, canvas.height)
      kick()
    }

    const draw = () => {
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(u.uRes, W, H)
      gl.uniform2f(u.uSize, cw, ch)
      gl.uniform1f(u.uBend, bend)
      gl.uniform1f(u.uVel, reduced.matches ? 0 : Math.max(-1, Math.min(1, vel * 0.12)))
      gl.uniform1f(u.uLift, 0)
      const step = cw + gap
      for (let i = 0; i < n; i++) {
        const d = offsetOf(i, pos, n)
        const x = d * step
        if (Math.abs(x) > W * 0.5 + step * 1.5) continue
        loadTexture(i)
        gl.bindTexture(gl.TEXTURE_2D, tex[i].t)
        gl.uniform1f(u.uX, x)
        gl.uniform1f(u.uIntro, 1)
        gl.uniform1f(u.uAspect, tex[i].aspect)
        gl.uniform1f(u.uReady, tex[i].ready ? 1 : 0)
        gl.uniform1f(u.uShift, Math.max(-0.05, Math.min(0.05, -d * 0.035)))
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2)
      }
    }

    const frame = (now: number) => {
      raf = 0
      if (!visible || gl.isContextLost()) {
        last = 0
        return
      }
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
      last = now
      if (!dragging) {
        if (reduced.matches) {
          pos = target
          vel = 0
        } else [pos, vel] = springStep(pos, vel, target, dt)
      }
      const idx = wrap(Math.round(pos), n)
      if (idx !== current) {
        current = idx
        setIndex(idx)
      }
      draw()
      const settled = !dragging && Math.abs(target - pos) < 0.0005 && Math.abs(vel) < 0.001
      if (settled) {
        pos = target
        draw()
        last = 0
      } else if (visible) raf = requestAnimationFrame(frame)
    }

    function kick() {
      if (!raf && visible && !disposed && !gl.isContextLost()) raf = requestAnimationFrame(frame)
    }

    moveRef.current = (direction) => {
      if (gl.isContextLost()) {
        setIndex((value) => wrap(value + direction, n))
        return
      }
      target = Math.round(target) + direction
      if (reduced.matches || !visible) {
        pos = target
        vel = 0
        current = wrap(target, n)
        setIndex(current)
      }
      kick()
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0 || pointerId !== null || n < 2) return
      pointerId = e.pointerId
      dragging = true
      dragX = lastX = e.clientX
      lastT = e.timeStamp
      dragPos = pos
      flick = 0
      canvas.setPointerCapture(e.pointerId)
      kick()
    }
    const onMove = (e: PointerEvent) => {
      if (pointerId !== e.pointerId) return
      const step = cw + gap
      const p = dragPos - (e.clientX - dragX) / step
      const dts = Math.max(1, e.timeStamp - lastT) / 1000
      flick = flick * 0.6 + (-(e.clientX - lastX) / step / dts) * 0.4
      vel = flick
      lastX = e.clientX
      lastT = e.timeStamp
      pos = p
      kick()
    }
    const onUp = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return
      pointerId = null
      dragging = false
      target = restFor(pos, event.type === "pointerup" ? flick : 0)
      vel = event.type === "pointerup" ? flick : 0
      kick()
    }
    const onContextLost = () => setNoGL(true)
    const onMotion = () => kick()

    canvas.addEventListener("pointerdown", onDown)
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerup", onUp)
    canvas.addEventListener("pointercancel", onUp)
    canvas.addEventListener("lostpointercapture", onUp)
    canvas.addEventListener("webglcontextlost", onContextLost)
    reduced.addEventListener("change", onMotion)

    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect
      resize(r.width, r.height)
    })
    ro.observe(stage)
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting
      if (visible) kick()
    })
    io.observe(stage)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerup", onUp)
      canvas.removeEventListener("pointercancel", onUp)
      canvas.removeEventListener("lostpointercapture", onUp)
      canvas.removeEventListener("webglcontextlost", onContextLost)
      reduced.removeEventListener("change", onMotion)
      for (const t of tex) gl.deleteTexture(t.t)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [n, slides, bend])


  const slide = slides[index] ?? slides[0]
  if (!slide) return null

  function move(direction: number) {
    if (noGL) setIndex((value) => wrap(value + direction, n))
    else moveRef.current?.(direction)
  }

  return (
    <div
      role="region"
      aria-labelledby={labelledBy}
      aria-roledescription="carousel"
      tabIndex={0}
      className="isolate overflow-hidden rounded-2xl border border-white bg-transparent text-[#4b2e2b] shadow-[0_20px_35px_-20px_rgba(75,46,43,0.42),0_8px_15px_-10px_rgba(75,46,43,0.22)] focus-visible:rounded-2xl!"
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
        event.preventDefault()
        move(event.key === "ArrowRight" ? 1 : -1)
      }}
    >
      <div ref={stageRef} className="relative h-[clamp(15.5rem,85vw,25rem)] overflow-hidden">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full touch-pan-y cursor-grab active:cursor-grabbing" />
        {noGL ? (
          <div className="absolute inset-y-7 left-1/2 w-[min(68%,18rem)] -translate-x-1/2 overflow-hidden rounded-[14px]">
            <Image src={slide.image} alt={slide.title} fill sizes="(min-width: 640px) 288px, 68vw" className="object-contain" />
          </div>
        ) : (
          <span role="img" aria-label={slide.title} className="sr-only" />
        )}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white px-5 py-4 sm:px-7 sm:py-5">
        <div>
          <h3 className="text-lg leading-tight font-semibold sm:text-xl">{title}</h3>
          <p className="mt-1 text-sm text-[#6d554a]">{summary}</p>
        </div>
        <p aria-live="polite" className="sr-only">{slide.title}. {slide.caption}</p>
        {n > 1 && (
          <div className="ml-auto flex shrink-0 items-center gap-2">
            <span className="mr-2 text-xs tabular-nums text-[#6d554a]">{pad2(index + 1)} / {pad2(n)}</span>
            <button type="button" aria-label="Previous slide" onClick={() => move(-1)} className={buttonClass}>
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next slide" onClick={() => move(1)} className={buttonClass}>
              <ChevronRight className="size-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const buttonClass = "grid size-10 cursor-pointer place-items-center rounded-full border border-[#4b2e2b]/20 bg-white/65 hover:bg-white focus-visible:rounded-full!"

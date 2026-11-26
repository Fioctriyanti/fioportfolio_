"use client";

import { useEffect, useRef } from "react";

const vertexShader = `
attribute vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }
`;

const fragmentShader = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec3 u_colors[8];
uniform vec4 u_scene;     // resolution.xy, time, colour count
uniform vec4 u_shape;     // scale, intensity, detail, warp
uniform vec4 u_surface;   // contrast, brightness, saturation, grain
uniform vec4 u_space;     // pointer.xy, pointer strength, unused

#define u_time u_scene.z
#define u_count u_scene.w
#define u_scale u_shape.x
#define u_intensity u_shape.y
#define u_detail u_shape.z
#define u_warp u_shape.w

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0, amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.0, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

vec3 palette(float x) {
  float n = max(u_count - 1.0, 1.0);
  float f = clamp(x, 0.0, 1.0) * n;
  vec3 color = u_colors[0];
  for (int i = 0; i < 7; i++) {
    if (float(i) < n) {
      color = mix(color, u_colors[i + 1], smoothstep(0.0, 1.0, clamp(f - float(i), 0.0, 1.0)));
    }
  }
  return color;
}

void main() {
  vec2 resolution = u_scene.xy;
  vec2 uv = (gl_FragCoord.xy - 0.5 * resolution) / min(resolution.x, resolution.y);
  vec2 p = uv * u_scale;
  float time = u_time;
  vec2 pointer = u_space.xy;
  float pull = u_space.z;
  p -= (p - pointer) * pull * exp(-dot(p - pointer, p - pointer) * 2.4) * 0.22;

  vec2 q = p * 1.6;
  float amount = 0.24 + u_intensity * 0.9;
  for (float i = 1.0; i < 5.0; i += 1.0) {
    q.x += amount / i * cos(i * 2.4 * q.y + time * 0.8);
    q.y += amount / i * cos(i * 1.7 * q.x + time * 0.6);
  }
  float clouds = fbm(q * u_detail + vec2(time * 0.08, -time * 0.04));
  float silk = 0.5 + 0.5 * sin(q.x + q.y + (clouds - 0.5) * u_warp * 3.0);
  vec3 color = palette(silk);

  float luminance = dot(color, vec3(0.299, 0.587, 0.114));
  color = (color - 0.5) * u_surface.x + 0.5;
  color = mix(vec3(luminance), color, u_surface.z);
  color += u_surface.y;
  color += (hash21(gl_FragCoord.xy + fract(time) * 57.0) - 0.5) * u_surface.w;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// Espresso, walnut, caramel and cream, with the last stop repeated to fill WebGL's fixed array.
const colors = new Float32Array([
  0.294, 0.180, 0.169,
  0.549, 0.353, 0.235,
  0.753, 0.522, 0.322,
  1.000, 0.973, 0.941,
  1.000, 0.973, 0.941,
  1.000, 0.973, 0.941,
  1.000, 0.973, 0.941,
  1.000, 0.973, 0.941,
]);

export function ShaderBackground({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertex = compile(gl.VERTEX_SHADER, vertexShader);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentShader);
    const program = gl.createProgram();
    const buffer = gl.createBuffer();
    if (!vertex || !fragment || !program || !buffer) return;

    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uColors = uniform("u_colors");
    const uScene = uniform("u_scene");
    const uShape = uniform("u_shape");
    const uSurface = uniform("u_surface");
    const uSpace = uniform("u_space");
    gl.uniform3fv(uColors, colors);
    gl.uniform4f(uShape, 1.45, 0.78, 2.2, 1.15);
    gl.uniform4f(uSurface, 1.18, 0.0, 1.08, 0.012);
    gl.uniform4f(uSpace, 0, 0, 0, 0);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let elapsed = 0;
    let previous = performance.now();
    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    let pointerPull = 0;
    let targetPull = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelRatio = ratio * Math.min(1, Math.sqrt(2_000_000 / Math.max(1, rect.width * rect.height * ratio ** 2)));
      canvas.width = Math.max(1, Math.floor(rect.width * pixelRatio));
      canvas.height = Math.max(1, Math.floor(rect.height * pixelRatio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      requestRender();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const inView = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) requestRender();
      else if (frame) cancelAnimationFrame(frame);
      if (!visible) frame = 0;
    });
    inView.observe(canvas);

    const root = canvas.parentElement;
    const pointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const side = Math.max(1, Math.min(rect.width, rect.height));
      pointerX = (event.clientX - rect.left - rect.width / 2) / side;
      pointerY = (rect.height / 2 - (event.clientY - rect.top)) / side;
      targetPull = 1;
      requestRender();
    };
    const pointerLeave = () => {
      targetPull = 0;
      requestRender();
    };
    root?.addEventListener("pointermove", pointerMove);
    root?.addEventListener("pointerleave", pointerLeave);

    const render = (now: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      const delta = Math.min((now - previous) / 1000, 0.1);
      previous = now;
      if (!reducedMotion.matches) elapsed += delta;
      pointerPull += (targetPull - pointerPull) * 0.08;
      gl.uniform4f(uScene, canvas.width, canvas.height, elapsed * 0.86, 4.0);
      gl.uniform4f(uSpace, pointerX, pointerY, pointerPull, 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reducedMotion.matches || Math.abs(pointerPull - targetPull) > 0.01) requestRender();
    };
    function requestRender() {
      if (frame === 0 && visible && !document.hidden) frame = requestAnimationFrame(render);
    }
    const visibility = () => {
      if (document.hidden && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else requestRender();
    };
    document.addEventListener("visibilitychange", visibility);
    reducedMotion.addEventListener("change", requestRender);
    resize();
    requestRender();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      inView.disconnect();
      root?.removeEventListener("pointermove", pointerMove);
      root?.removeEventListener("pointerleave", pointerLeave);
      document.removeEventListener("visibilitychange", visibility);
      reducedMotion.removeEventListener("change", requestRender);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }} />;
}

export default ShaderBackground;

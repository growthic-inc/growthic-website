"use client";

import React, { useEffect, useRef, useState } from "react";

// WebGL2 Vertex Shader (Framer's exact paper-shaders vertex shader)
const VS_WEBGL2 = `#version 300 es
layout(location = 0) in vec4 a_position;

void main() {
  gl_Position = a_position;
}
`;

// WebGL2 Fragment Shader (Framer's exact Prism procedural wave shader)
const FS_WEBGL2 = `#version 300 es
precision highp float;

uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;

uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1;
uniform vec4 u_color2;
uniform vec4 u_color3;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shape;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;
uniform float u_swirlIterations;

out vec4 fragColor;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

vec4 blend_colors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edge_blur) {
  vec3 color1 = c1.rgb * c1.a;
  vec3 color2 = c2.rgb * c2.a;
  vec3 color3 = c3.rgb * c3.a;

  float r1 = smoothstep(0.0 + 0.35 * edgesWidth, 0.7 - 0.35 * edgesWidth + 0.5 * edge_blur, mixer);
  float r2 = smoothstep(0.3 + 0.35 * edgesWidth, 1.0 - 0.35 * edgesWidth + edge_blur, mixer);

  vec3 blended_color_2 = mix(color1, color2, r1);
  float blended_opacity_2 = mix(c1.a, c2.a, r1);

  vec3 c = mix(blended_color_2, color3, r2);
  float o = mix(blended_opacity_2, c3.a, r2);
  return vec4(c, o);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float t = 0.5 * u_time;

  float noise_scale = 0.0005 + 0.006 * u_scale;

  uv -= 0.5;
  uv *= (noise_scale * u_resolution);
  uv = rotate(uv, u_rotation * 0.5 * PI);
  uv /= u_pixelRatio;
  uv += 0.5;

  float n1 = noise(uv * 1.0 + t);
  float n2 = noise(uv * 2.0 - t);
  float angle = n1 * TWO_PI;
  uv.x += 4.0 * u_distortion * n2 * cos(angle);
  uv.y += 4.0 * u_distortion * n2 * sin(angle);

  float iterations_number = ceil(clamp(u_swirlIterations, 1.0, 30.0));
  for (float i = 1.0; i <= iterations_number; i++) {
    uv.x += clamp(u_swirl, 0.0, 2.0) / i * cos(t + i * 1.5 * uv.y);
    uv.y += clamp(u_swirl, 0.0, 2.0) / i * cos(t + i * 1.0 * uv.x);
  }

  float proportion = clamp(u_proportion, 0.0, 1.0);

  vec2 checks_shape_uv = uv * (0.5 + 3.5 * u_shapeScale);
  float shape = 0.5 + 0.5 * sin(checks_shape_uv.x) * cos(checks_shape_uv.y);
  float mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);

  vec4 color_mix = blend_colors(u_color1, u_color2, u_color3, mixer, 1.0 - clamp(u_softness, 0.0, 1.0), 0.01 + 0.01 * u_scale);

  fragColor = vec4(color_mix.rgb, color_mix.a);
}
`;

// WebGL 1 Fallback Vertex Shader
const VS_WEBGL1 = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// WebGL 1 Fallback Fragment Shader
const FS_WEBGL1 = `
precision highp float;

uniform float u_time;
uniform float u_pixelRatio;
uniform vec2 u_resolution;

uniform float u_scale;
uniform float u_rotation;
uniform vec4 u_color1;
uniform vec4 u_color2;
uniform vec4 u_color3;
uniform float u_proportion;
uniform float u_softness;
uniform float u_shapeScale;
uniform float u_distortion;
uniform float u_swirl;

#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846

vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}

float random(vec2 st) {
  return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float noise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = random(i);
  float b = random(i + vec2(1.0, 0.0));
  float c = random(i + vec2(0.0, 1.0));
  float d = random(i + vec2(1.0, 1.0));

  vec2 u = f * f * (3.0 - 2.0 * f);

  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

vec4 blend_colors(vec4 c1, vec4 c2, vec4 c3, float mixer, float edgesWidth, float edge_blur) {
  vec3 color1 = c1.rgb * c1.a;
  vec3 color2 = c2.rgb * c2.a;
  vec3 color3 = c3.rgb * c3.a;

  float r1 = smoothstep(0.0 + 0.35 * edgesWidth, 0.7 - 0.35 * edgesWidth + 0.5 * edge_blur, mixer);
  float r2 = smoothstep(0.3 + 0.35 * edgesWidth, 1.0 - 0.35 * edgesWidth + edge_blur, mixer);

  vec3 blended_color_2 = mix(color1, color2, r1);
  float blended_opacity_2 = mix(c1.a, c2.a, r1);

  vec3 c = mix(blended_color_2, color3, r2);
  float o = mix(blended_opacity_2, c3.a, r2);
  return vec4(c, o);
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float t = 0.5 * u_time;

  float noise_scale = 0.0005 + 0.006 * u_scale;

  uv -= 0.5;
  uv *= (noise_scale * u_resolution);
  uv = rotate(uv, u_rotation * 0.5 * PI);
  uv /= (u_pixelRatio > 0.0 ? u_pixelRatio : 1.0);
  uv += 0.5;

  float n1 = noise(uv * 1.0 + t);
  float n2 = noise(uv * 2.0 - t);
  float angle = n1 * TWO_PI;
  uv.x += 4.0 * u_distortion * n2 * cos(angle);
  uv.y += 4.0 * u_distortion * n2 * sin(angle);

  for (int i = 1; i <= 16; i++) {
    float fi = float(i);
    uv.x += clamp(u_swirl, 0.0, 2.0) / fi * cos(t + fi * 1.5 * uv.y);
    uv.y += clamp(u_swirl, 0.0, 2.0) / fi * cos(t + fi * 1.0 * uv.x);
  }

  float proportion = clamp(u_proportion, 0.0, 1.0);

  vec2 checks_shape_uv = uv * (0.5 + 3.5 * u_shapeScale);
  float shape = 0.5 + 0.5 * sin(checks_shape_uv.x) * cos(checks_shape_uv.y);
  float mixer = shape + 0.48 * sign(proportion - 0.5) * pow(abs(proportion - 0.5), 0.5);

  vec4 color_mix = blend_colors(u_color1, u_color2, u_color3, mixer, 1.0 - clamp(u_softness, 0.0, 1.0), 0.01 + 0.01 * u_scale);

  gl_FragColor = vec4(color_mix.rgb, color_mix.a);
}
`;

function compileShader(gl: WebGLRenderingContext | WebGL2RenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn("Shader compilation failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function buildProgram(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  vsSource: string,
  fsSource: string
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Program link failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

interface WaveShaderCanvasProps {
  className?: string;
  speed?: number;
}

export default function WaveShaderCanvas({
  className = "",
  speed = 1.2,
}: WaveShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [renderMode, setRenderMode] = useState<"webgl2" | "webgl1" | "canvas2d">("webgl2");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
    let isWebGL2 = false;

    // Try WebGL2 first (standard modern browser support)
    try {
      gl = canvas.getContext("webgl2", {
        alpha: true,
        antialias: true,
        depth: false,
        preserveDrawingBuffer: false,
      });
      if (gl) isWebGL2 = true;
    } catch {
      // Fall through to WebGL1
    }

    // Fallback to WebGL1
    if (!gl) {
      try {
        gl =
          (canvas.getContext("webgl", { alpha: true, antialias: true, depth: false }) as WebGLRenderingContext) ||
          (canvas.getContext("experimental-webgl", { alpha: true, antialias: true, depth: false }) as WebGLRenderingContext);
      } catch {
        // Fall through to Canvas2D
      }
    }

    // If no WebGL at all, use 2D canvas procedural sine wave fallback
    if (!gl) {
      setRenderMode("canvas2d");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let rafId: number;
      let start = performance.now();

      const render2D = (time: number) => {
        const dpr = window.devicePixelRatio || 1;
        const w = (canvas.width = canvas.clientWidth * dpr);
        const h = (canvas.height = canvas.clientHeight * dpr);

        ctx.clearRect(0, 0, w, h);
        const elapsed = (time - start) * 0.001 * speed;

        const grad = ctx.createLinearGradient(0, 0, w, h);
        const offset = Math.sin(elapsed) * 0.2 + 0.5;
        grad.addColorStop(0, "rgba(5, 5, 5, 0.95)");
        grad.addColorStop(Math.max(0, offset - 0.2), "rgba(102, 179, 255, 0.85)");
        grad.addColorStop(Math.min(1, offset + 0.2), "rgba(255, 255, 255, 0.9)");
        grad.addColorStop(1, "rgba(5, 5, 5, 0.95)");

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        rafId = requestAnimationFrame(render2D);
      };

      rafId = requestAnimationFrame(render2D);
      return () => cancelAnimationFrame(rafId);
    }

    // Compile WebGL Program
    const vsSource = isWebGL2 ? VS_WEBGL2 : VS_WEBGL1;
    const fsSource = isWebGL2 ? FS_WEBGL2 : FS_WEBGL1;

    const program = buildProgram(gl, vsSource, fsSource);
    if (!program) {
      console.warn("WaveShaderCanvas: shader compilation failed, switching to Canvas2D");
      setRenderMode("canvas2d");
      return;
    }

    setRenderMode(isWebGL2 ? "webgl2" : "webgl1");

    // Quad Buffer
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPosition = isWebGL2 ? 0 : gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(aPosition);
    gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

    gl.useProgram(program);

    // Uniform Locations
    const uTime = gl.getUniformLocation(program, "u_time");
    const uPixelRatio = gl.getUniformLocation(program, "u_pixelRatio");
    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uScale = gl.getUniformLocation(program, "u_scale");
    const uRotation = gl.getUniformLocation(program, "u_rotation");
    const uColor1 = gl.getUniformLocation(program, "u_color1");
    const uColor2 = gl.getUniformLocation(program, "u_color2");
    const uColor3 = gl.getUniformLocation(program, "u_color3");
    const uProportion = gl.getUniformLocation(program, "u_proportion");
    const uSoftness = gl.getUniformLocation(program, "u_softness");
    const uShape = isWebGL2 ? gl.getUniformLocation(program, "u_shape") : null;
    const uShapeScale = gl.getUniformLocation(program, "u_shapeScale");
    const uDistortion = gl.getUniformLocation(program, "u_distortion");
    const uSwirl = gl.getUniformLocation(program, "u_swirl");
    const uSwirlIterations = isWebGL2 ? gl.getUniformLocation(program, "u_swirlIterations") : null;

    // Framer's exact Prism configuration values:
    // color1: #050505 -> [5/255, 5/255, 5/255, 1.0]
    // color2: #66B3FF -> [102/255, 179/255, 255/255, 1.0]
    // color3: #FFFFFF -> [1.0, 1.0, 1.0, 1.0]
    // rotation: -50 deg -> -50 * Math.PI / 180
    // proportion: 1 / 100 = 0.01
    // scale: 0.01
    // distortion: 0.0
    // swirl: 50 / 100 = 0.5
    // swirlIterations: 16
    // softness: 47 / 100 = 0.47
    // shape: Checks (0)
    // shapeScale: 45 / 100 = 0.45
    // offset: -299 -> seed = -2990
    gl.uniform4fv(uColor1, [5 / 255, 5 / 255, 5 / 255, 1.0]);
    gl.uniform4fv(uColor2, [102 / 255, 179 / 255, 255 / 255, 1.0]);
    gl.uniform4fv(uColor3, [1.0, 1.0, 1.0, 1.0]);
    gl.uniform1f(uScale, 0.01);
    gl.uniform1f(uRotation, (-50 * Math.PI) / 180);
    gl.uniform1f(uProportion, 0.01);
    gl.uniform1f(uDistortion, 0.0);
    gl.uniform1f(uSwirl, 0.5);
    if (uSwirlIterations) gl.uniform1f(uSwirlIterations, 16.0);
    gl.uniform1f(uSoftness, 0.47);
    if (uShape) gl.uniform1f(uShape, 0.0);
    gl.uniform1f(uShapeScale, 0.45);

    let totalAnimationTime = -2990 * 8.333333333333334;
    let lastTime = performance.now();
    let rafId: number | null = null;

    const resize = () => {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.useProgram(program);
        gl.uniform2f(uResolution, width, height);
        gl.uniform1f(uPixelRatio, dpr);
      }
    };

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvas);
    resize();

    const render = (now: number) => {
      if (!gl || !canvas) return;

      const dt = now - lastTime;
      lastTime = now;
      totalAnimationTime += dt * speed;

      gl.useProgram(program);
      gl.uniform1f(uTime, totalAnimationTime * 0.001);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      if (gl && program) {
        gl.deleteBuffer(positionBuffer);
        gl.deleteProgram(program);
      }
    };
  }, [speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      style={{
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
}

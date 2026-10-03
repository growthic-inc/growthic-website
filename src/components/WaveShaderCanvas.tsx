"use client";

import React, { useEffect, useRef, useState } from "react";

// Fullscreen Quad Vertex Shader (WebGL2)
const VS_WEBGL2 = `#version 300 es
layout(location = 0) in vec4 a_position;

void main() {
  gl_Position = a_position;
}
`;

// High-Contrast Directional Fluid Fragment Shader (WebGL2)
const FS_WEBGL2 = `#version 300 es
precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;

out vec4 fragColor;

void main() {
  // Screen-space coordinates: st.x in [0, 1] (left to right), st.y in [0, 1] (bottom to top)
  vec2 st = gl_FragCoord.xy / u_resolution.xy;

  // Normalized screen coords: p.x in [-1, 1] (left to right), p.y in [-1, 1] (top to bottom)
  vec2 p = vec2(st.x * 2.0 - 1.0, (1.0 - st.y) * 2.0 - 1.0);

  float t = u_time * (u_speed * 0.05);

  // Directional angle ~ 34 degrees (0.59 rad)
  float alpha = 0.59;
  float cosA = cos(alpha);
  float sinA = sin(alpha);

  float u = p.x * cosA - p.y * sinA;
  float v = p.x * sinA + p.y * cosA;

  // Fluid domain warping along and across diagonal forms
  float warp_u = sin(v * 2.0 + t * 0.35) * 0.28 + cos(v * 1.0 - t * 0.22) * 0.16;
  float warp_v = sin(u * 1.6 + t * 0.28) * 0.16;
  float u_w = u + warp_u;
  float v_w = v + warp_v;

  // Distinct diagonal fluid waves (sheer ribbons)
  // Left diagonal wave
  float d1 = u_w + 0.40;
  float r1 = exp(-pow(abs(d1) * 2.5, 2.0)) * 0.85;
  float crest1 = exp(-pow(abs(d1 - 0.08) * 6.5, 2.0)) * 0.45;

  // Right prominent diagonal wave
  float d2 = u_w - 0.65;
  float r2 = exp(-pow(abs(d2) * 2.2, 2.0)) * 0.95;
  float crest2 = exp(-pow(abs(d2 + 0.1) * 5.5, 2.0)) * 0.45;

  // Far-left accent wave
  float d0 = u_w + 1.25;
  float r0 = exp(-pow(abs(d0) * 2.8, 2.0)) * 0.55;

  // Far-right accent wave
  float d3 = u_w - 1.45;
  float r3 = exp(-pow(abs(d3) * 2.2, 2.0)) * 0.70;

  // Harmonious body wave and silk caustics
  float body_wave = pow(0.5 + 0.5 * sin(u_w * 2.4 + t * 0.3), 2.2) * 0.35;
  float caustics = pow(0.5 + 0.5 * sin(u_w * 5.2 + v_w * 0.6 + t * 0.35), 3.5) * 0.25;

  float fluid_light = r0 + r1 + crest1 + r2 + crest2 + r3 + body_wave + caustics;

  // Vertical modulation (0 at top, 1 at bottom)
  float v_pos = clamp((p.y + 1.0) * 0.5, 0.0, 1.0);
  float base_ambient = 0.12 + 0.18 * pow(v_pos, 1.2);

  // Luminous corner flares
  float flare_bl = exp(-((p.x + 0.85) * (p.x + 0.85) + (p.y - 0.8) * (p.y - 0.8)) / 0.55) * 0.65;
  float flare_br = exp(-((p.x - 0.85) * (p.x - 0.85) + (p.y - 0.65) * (p.y - 0.65)) / 0.65) * 0.85;

  float total_illum = base_ambient + fluid_light * (0.45 + 0.55 * v_pos) * 0.75 + flare_bl + flare_br;

  // Subtle analog film grain / dithering
  vec2 grainCoord = gl_FragCoord.xy;
  float grain = fract(sin(dot(grainCoord, vec2(12.9898, 78.233))) * 43758.5453);
  total_illum += (grain - 0.5) * 0.01;

  // High-contrast color palette:
  // col0: Deep royal navy: #020a22
  // col1: Midnight royal: #061b4d
  // col2: Vivid ocean blue: #1143b4
  // col3: Electric sapphire: #2464e8
  // col4: Silk crest highlight: #64a6ff
  vec3 col0 = vec3(0.008, 0.039, 0.133); // #020a22
  vec3 col1 = vec3(0.024, 0.106, 0.302); // #061b4d
  vec3 col2 = vec3(0.067, 0.263, 0.706); // #1143b4
  vec3 col3 = vec3(0.141, 0.392, 0.910); // #2464e8
  vec3 col4 = vec3(0.392, 0.651, 1.000); // #64a6ff

  float val = clamp(total_illum, 0.0, 1.8);
  vec3 color;
  if (val < 0.25) {
    color = mix(col0, col1, val / 0.25);
  } else if (val < 0.65) {
    color = mix(col1, col2, (val - 0.25) / 0.40);
  } else if (val < 1.15) {
    color = mix(col2, col3, (val - 0.65) / 0.50);
  } else {
    color = mix(col3, col4, clamp((val - 1.15) / 0.50, 0.0, 1.0));
  }

  fragColor = vec4(color, 1.0);
}
`;

// WebGL1 Fallback Vertex Shader
const VS_WEBGL1 = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// WebGL1 Fallback Fragment Shader
const FS_WEBGL1 = `
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  vec2 p = vec2(st.x * 2.0 - 1.0, (1.0 - st.y) * 2.0 - 1.0);

  float t = u_time * (u_speed * 0.05);

  float alpha = 0.59;
  float cosA = cos(alpha);
  float sinA = sin(alpha);

  float u = p.x * cosA - p.y * sinA;
  float v = p.x * sinA + p.y * cosA;

  float warp_u = sin(v * 2.0 + t * 0.35) * 0.28 + cos(v * 1.0 - t * 0.22) * 0.16;
  float warp_v = sin(u * 1.6 + t * 0.28) * 0.16;
  float u_w = u + warp_u;
  float v_w = v + warp_v;

  float d1 = u_w + 0.40;
  float r1 = exp(-pow(abs(d1) * 2.5, 2.0)) * 0.85;
  float crest1 = exp(-pow(abs(d1 - 0.08) * 6.5, 2.0)) * 0.45;

  float d2 = u_w - 0.65;
  float r2 = exp(-pow(abs(d2) * 2.2, 2.0)) * 0.95;
  float crest2 = exp(-pow(abs(d2 + 0.1) * 5.5, 2.0)) * 0.45;

  float d0 = u_w + 1.25;
  float r0 = exp(-pow(abs(d0) * 2.8, 2.0)) * 0.55;

  float d3 = u_w - 1.45;
  float r3 = exp(-pow(abs(d3) * 2.2, 2.0)) * 0.70;

  float body_wave = pow(0.5 + 0.5 * sin(u_w * 2.4 + t * 0.3), 2.2) * 0.35;
  float caustics = pow(0.5 + 0.5 * sin(u_w * 5.2 + v_w * 0.6 + t * 0.35), 3.5) * 0.25;

  float fluid_light = r0 + r1 + crest1 + r2 + crest2 + r3 + body_wave + caustics;

  float v_pos = clamp((p.y + 1.0) * 0.5, 0.0, 1.0);
  float base_ambient = 0.12 + 0.18 * pow(v_pos, 1.2);

  float flare_bl = exp(-((p.x + 0.85) * (p.x + 0.85) + (p.y - 0.8) * (p.y - 0.8)) / 0.55) * 0.65;
  float flare_br = exp(-((p.x - 0.85) * (p.x - 0.85) + (p.y - 0.65) * (p.y - 0.65)) / 0.65) * 0.85;

  float total_illum = base_ambient + fluid_light * (0.45 + 0.55 * v_pos) * 0.75 + flare_bl + flare_br;

  vec2 grainCoord = gl_FragCoord.xy;
  float grain = fract(sin(dot(grainCoord, vec2(12.9898, 78.233))) * 43758.5453);
  total_illum += (grain - 0.5) * 0.01;

  vec3 col0 = vec3(0.008, 0.039, 0.133);
  vec3 col1 = vec3(0.024, 0.106, 0.302);
  vec3 col2 = vec3(0.067, 0.263, 0.706);
  vec3 col3 = vec3(0.141, 0.392, 0.910);
  vec3 col4 = vec3(0.392, 0.651, 1.000);

  float val = clamp(total_illum, 0.0, 1.8);
  vec3 color;
  if (val < 0.25) {
    color = mix(col0, col1, val / 0.25);
  } else if (val < 0.65) {
    color = mix(col1, col2, (val - 0.25) / 0.40);
  } else if (val < 1.15) {
    color = mix(col2, col3, (val - 0.65) / 0.50);
  } else {
    color = mix(col3, col4, clamp((val - 1.15) / 0.50, 0.0, 1.0));
  }

  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext | WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Shader compilation error:", gl.getShaderInfoLog(shader));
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
    console.error("Program link error:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

interface WaveShaderCanvasProps {
  className?: string;
  speed?: number;
  distortion?: number;
  swirl?: number;
}

export default function WaveShaderCanvas({
  className = "",
  speed = 8,
}: WaveShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [, setRenderMode] = useState<"webgl2" | "webgl1" | "canvas2d">("webgl2");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
    let isWebGL2 = false;

    // Try WebGL2 first
    try {
      gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        preserveDrawingBuffer: false,
      });
      if (gl) isWebGL2 = true;
    } catch {
      // Fall through
    }

    // Fallback to WebGL1
    if (!gl) {
      try {
        gl =
          (canvas.getContext("webgl", {
            alpha: false,
            antialias: false,
            depth: false,
          }) as WebGLRenderingContext) ||
          (canvas.getContext("experimental-webgl", {
            alpha: false,
            antialias: false,
            depth: false,
          }) as WebGLRenderingContext);
      } catch {
        // Fall through
      }
    }

    // Canvas2D Fallback
    if (!gl) {
      setRenderMode("canvas2d");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let rafId: number;
      const startTime = performance.now();

      const render2D = (time: number) => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = (canvas.width = Math.max(
          1,
          Math.floor((canvas.clientWidth || 1200) * dpr)
        ));
        const h = (canvas.height = Math.max(
          1,
          Math.floor((canvas.clientHeight || 500) * dpr)
        ));

        const elapsed = (time - startTime) * 0.001;

        // Base gradient
        const bgGrad = ctx.createLinearGradient(0, 0, w * 0.8, h);
        bgGrad.addColorStop(0, "#020a22");
        bgGrad.addColorStop(0.5, "#061b4d");
        bgGrad.addColorStop(1, "#1143b4");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Diagonal fluid ribbon 1
        const xOffset1 = w * (0.35 + 0.08 * Math.sin(elapsed * 0.4));
        const grad1 = ctx.createLinearGradient(xOffset1, 0, xOffset1 + w * 0.35, h);
        grad1.addColorStop(0, "rgba(6, 27, 77, 0.6)");
        grad1.addColorStop(0.5, "rgba(36, 100, 232, 0.7)");
        grad1.addColorStop(1, "rgba(17, 67, 180, 0.3)");
        ctx.fillStyle = grad1;
        ctx.fillRect(0, 0, w, h);

        // Diagonal fluid ribbon 2 (right)
        const xOffset2 = w * (0.65 + 0.06 * Math.cos(elapsed * 0.35));
        const grad2 = ctx.createLinearGradient(xOffset2 - w * 0.2, 0, xOffset2 + w * 0.25, h);
        grad2.addColorStop(0, "rgba(17, 67, 180, 0.4)");
        grad2.addColorStop(0.6, "rgba(36, 100, 232, 0.8)");
        grad2.addColorStop(1, "rgba(100, 166, 255, 0.5)");
        ctx.fillStyle = grad2;
        ctx.fillRect(0, 0, w, h);

        // Bottom-right glow
        const brGlow = ctx.createRadialGradient(w * 0.9, h * 0.8, 10, w * 0.85, h * 0.8, w * 0.4);
        brGlow.addColorStop(0, "rgba(36, 100, 232, 0.7)");
        brGlow.addColorStop(1, "rgba(2, 10, 34, 0)");
        ctx.fillStyle = brGlow;
        ctx.fillRect(0, 0, w, h);

        rafId = requestAnimationFrame(render2D);
      };

      rafId = requestAnimationFrame(render2D);
      return () => cancelAnimationFrame(rafId);
    }

    setRenderMode(isWebGL2 ? "webgl2" : "webgl1");

    // Build WebGL program
    const program = isWebGL2
      ? buildProgram(gl, VS_WEBGL2, FS_WEBGL2)
      : buildProgram(gl, VS_WEBGL1, FS_WEBGL1);

    if (!program) return;

    gl.useProgram(program);

    // In WebGL2, bind a Vertex Array Object (VAO) to ensure OpenGL ES 3.0 compliance
    let vao: WebGLVertexArrayObject | null = null;
    if (isWebGL2) {
      vao = (gl as WebGL2RenderingContext).createVertexArray();
      if (vao) {
        (gl as WebGL2RenderingContext).bindVertexArray(vao);
      }
    }

    // Fullscreen quad buffer
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posAttrLoc = isWebGL2
      ? 0
      : gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posAttrLoc);
    gl.vertexAttribPointer(posAttrLoc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uTimeLoc = gl.getUniformLocation(program, "u_time");
    const uResLoc = gl.getUniformLocation(program, "u_resolution");
    const uSpeedLoc = gl.getUniformLocation(program, "u_speed");

    let animId: number;
    const startTime = performance.now();

    // Responsive Canvas Resize Logic
    const updateSize = () => {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
      const width = Math.max(1, Math.floor((canvas.clientWidth || canvas.parentElement?.clientWidth || 1200) * dpr));
      const height = Math.max(1, Math.floor((canvas.clientHeight || canvas.parentElement?.clientHeight || 500) * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    updateSize();
    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(canvas);
    window.addEventListener("resize", updateSize);

    // Continuous Animation Render Loop
    const render = (time: number) => {
      if (gl) {
        // Continuous sizing check prevents any 1x1 initial mount stall
        const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
        const curW = Math.max(1, Math.floor((canvas.clientWidth || canvas.parentElement?.clientWidth || 1200) * dpr));
        const curH = Math.max(1, Math.floor((canvas.clientHeight || canvas.parentElement?.clientHeight || 500) * dpr));
        if (canvas.width !== curW || canvas.height !== curH) {
          canvas.width = curW;
          canvas.height = curH;
          gl.viewport(0, 0, curW, curH);
        }

        const elapsed = (time - startTime) * 0.001;

        gl.useProgram(program);
        if (isWebGL2 && vao) {
          (gl as WebGL2RenderingContext).bindVertexArray(vao);
        }
        if (uTimeLoc) gl.uniform1f(uTimeLoc, elapsed);
        if (uSpeedLoc) gl.uniform1f(uSpeedLoc, speed);
        if (uResLoc) gl.uniform2f(uResLoc, canvas.width, canvas.height);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateSize);
      if (gl) {
        if (positionBuffer) gl.deleteBuffer(positionBuffer);
        if (isWebGL2 && vao) {
          (gl as WebGL2RenderingContext).deleteVertexArray(vao);
        }
        if (program) gl.deleteProgram(program);
      }
    };
  }, [speed]);

  return (
    <canvas
      ref={canvasRef}
      data-paper-shaders="true"
      className={`w-full h-full block ${className}`}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}

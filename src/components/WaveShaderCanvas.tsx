"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAnimationActive } from "@/hooks/useAnimationActive";

// Fullscreen Quad Vertex Shader (WebGL2)
const VS_WEBGL2 = `#version 300 es
layout(location = 0) in vec4 a_position;

void main() {
  gl_Position = a_position;
}
`;

// WebGL1 Fallback Vertex Shader
const VS_WEBGL1 = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

// Shared Fragment Shader generator supporting both WebGL2 and WebGL1 without duplicating math
function buildFragmentShader(isWebGL2: boolean): string {
  const header = isWebGL2
    ? `#version 300 es
precision highp float;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;
out vec4 fragColor;`
    : `
precision mediump float;
uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;`;

  const outputLine = isWebGL2
    ? `fragColor = vec4(color, 1.0);`
    : `gl_FragColor = vec4(color, 1.0);`;

  // eslint-disable-next-line growthic/no-raw-hex -- GLSL shader palette comments only
  return `${header}

void main() {
  vec2 st = gl_FragCoord.xy / u_resolution.xy;
  // Normalized coords: p.x in [-1, 1] (L -> R), p.y in [-1, 1] (Top -> Bottom)
  vec2 p = vec2(st.x * 2.0 - 1.0, (1.0 - st.y) * 2.0 - 1.0);

  float t = u_time * (u_speed * 0.035);

  // Diagonal coordinate aligned top-left -> bottom-right (~30 deg tilt across banner)
  float diag_warp = sin(p.y * 1.4 - t * 0.5) * 0.035 + cos(p.x * 1.8 + t * 0.35) * 0.025;
  float s = p.x - p.y * 0.28 + diag_warp;

  // 1. Subtle secondary left-side satin folds (gentle diagonal waves)
  float left_fold_1 = exp(-pow((s + 0.55) * 3.8, 2.0)) * 0.16;
  float left_fold_2 = exp(-pow((s + 0.25) * 4.5, 2.0)) * 0.12;
  float left_crease = exp(-pow((s + 0.42) * 14.0, 2.0)) * 0.14;

  // 2. Signature sharp diagonal silk crease right of center (p.x ~ 0.38)
  float main_dist = s - 0.36;
  // Soft sheen building up on the left side of the crease
  float main_sheen = smoothstep(-0.38, -0.015, main_dist) * (1.0 - smoothstep(-0.015, 0.04, main_dist)) * 0.26;
  // Crisp dark shadow trench right along the fold line
  float main_shadow = exp(-pow(main_dist * 24.0, 2.0)) * 0.42;

  // 3. Diagonal muted steel-blue light shaft on the right
  float right_beam = exp(-pow((s - 0.56) * 4.4, 2.0)) * 0.28;

  // 4. Vertical depth gradient: dark obsidian top, saturated cobalt bottom
  float v_pos = clamp((p.y + 1.0) * 0.5, 0.0, 1.0);
  float bottom_rise = pow(v_pos, 1.85);

  // Rich cobalt illumination concentrated in bottom-left and bottom-right corners
  float corner_bl = exp(-((p.x + 0.85) * (p.x + 0.85) * 0.8 + (p.y - 0.92) * (p.y - 0.92) * 1.6)) * 0.62;
  float corner_br = exp(-((p.x - 0.78) * (p.x - 0.78) * 0.85 + (p.y - 0.88) * (p.y - 0.88) * 1.5)) * 0.58;

  // Keep top-left & top-right corners deep midnight obsidian
  float top_vignette = smoothstep(-0.3, 0.75, p.y);

  // Combine illumination layers while preserving deep dark shadows
  float illum = 0.04
    + bottom_rise * 0.34
    + (left_fold_1 + left_fold_2 - left_crease) * (0.35 + 0.65 * v_pos)
    + (main_sheen + right_beam) * (0.45 + 0.55 * v_pos)
    + corner_bl
    + corner_br
    - main_shadow * (0.65 + 0.35 * top_vignette);

  // Subtle film grain to prevent 8-bit gradient banding
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  illum += (grain - 0.5) * 0.012;

  // Moody Deep Obsidian -> Midnight Navy -> Saturated Cobalt palette
  vec3 col0 = vec3(0.004, 0.018, 0.075); // #010513 Deep Obsidian Navy
  vec3 col1 = vec3(0.012, 0.059, 0.204); // #030f34 Midnight Navy
  vec3 col2 = vec3(0.020, 0.133, 0.447); // #052272 Deep Royal Blue
  vec3 col3 = vec3(0.035, 0.235, 0.745); // #093cbe Saturated Cobalt
  vec3 col4 = vec3(0.098, 0.345, 0.855); // #1958da Cobalt Highlight

  float val = clamp(illum, 0.0, 1.35);
  vec3 color;
  if (val < 0.24) {
    color = mix(col0, col1, val / 0.24);
  } else if (val < 0.55) {
    color = mix(col1, col2, (val - 0.24) / 0.31);
  } else if (val < 0.92) {
    color = mix(col2, col3, (val - 0.55) / 0.37);
  } else {
    color = mix(col3, col4, clamp((val - 0.92) / 0.43, 0.0, 1.0));
  }

  // Steel-slate tint on the upper-right diagonal light shaft for editorial depth
  vec3 beam_tint = vec3(0.09, 0.20, 0.36) * right_beam * (1.0 - v_pos * 0.5) * 0.45;
  color = clamp(color + beam_tint, 0.0, 1.0);

  ${outputLine}
}
`;
}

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
  const { isActive, reducedMotion } = useAnimationActive(canvasRef);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef(0);
  const drawFrameRef = useRef<((elapsed: number) => void) | null>(null);
  const isActiveRef = useRef(isActive);
  useEffect(() => {
    isActiveRef.current = isActive;
  }, [isActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let gl: WebGL2RenderingContext | WebGLRenderingContext | null = null;
    let isWebGL2 = false;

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

    // Canvas2D Fallback matching obsidian-to-cobalt palette
    if (!gl) {
      setRenderMode("canvas2d");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const draw2D = (elapsed: number) => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = (canvas.width = Math.max(
          1,
          Math.floor((canvas.clientWidth || 1200) * dpr)
        ));
        const h = (canvas.height = Math.max(
          1,
          Math.floor((canvas.clientHeight || 500) * dpr)
        ));

        const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
        // eslint-disable-next-line growthic/no-raw-hex -- Canvas2D fallback gradient matching WebGL shader palette
        bgGrad.addColorStop(0, "#010513");
        // eslint-disable-next-line growthic/no-raw-hex -- Canvas2D fallback gradient matching WebGL shader palette
        bgGrad.addColorStop(0.55, "#03123b");
        // eslint-disable-next-line growthic/no-raw-hex -- Canvas2D fallback gradient matching WebGL shader palette
        bgGrad.addColorStop(1, "#072c93");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        const shift = Math.sin(elapsed * 0.3) * w * 0.02;
        const creaseGrad = ctx.createLinearGradient(w * 0.56 + shift, 0, w * 0.72 + shift, h);
        creaseGrad.addColorStop(0, "rgba(22, 58, 112, 0.25)");
        creaseGrad.addColorStop(0.5, "rgba(1, 5, 19, 0.55)");
        creaseGrad.addColorStop(1, "rgba(11, 66, 210, 0.45)");
        ctx.fillStyle = creaseGrad;
        ctx.fillRect(0, 0, w, h);
      };

      drawFrameRef.current = draw2D;
      draw2D(elapsedRef.current);

      const ro2d = new ResizeObserver(() => {
        if (!isActiveRef.current) {
          draw2D(elapsedRef.current);
        }
      });
      ro2d.observe(canvas);

      return () => {
        drawFrameRef.current = null;
        ro2d.disconnect();
      };
    }

    setRenderMode(isWebGL2 ? "webgl2" : "webgl1");

    const program = isWebGL2
      ? buildProgram(gl, VS_WEBGL2, buildFragmentShader(true))
      : buildProgram(gl, VS_WEBGL1, buildFragmentShader(false));

    if (!program) return;

    gl.useProgram(program);

    let vao: WebGLVertexArrayObject | null = null;
    if (isWebGL2) {
      vao = (gl as WebGL2RenderingContext).createVertexArray();
      if (vao) {
        (gl as WebGL2RenderingContext).bindVertexArray(vao);
      }
    }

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

    const uTimeLoc = gl.getUniformLocation(program, "u_time");
    const uResLoc = gl.getUniformLocation(program, "u_resolution");
    const uSpeedLoc = gl.getUniformLocation(program, "u_speed");

    const drawWebGLFrame = (elapsed: number) => {
      if (!gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
      const curW = Math.max(
        1,
        Math.floor((canvas.clientWidth || canvas.parentElement?.clientWidth || 1200) * dpr)
      );
      const curH = Math.max(
        1,
        Math.floor((canvas.clientHeight || canvas.parentElement?.clientHeight || 500) * dpr)
      );
      if (canvas.width !== curW || canvas.height !== curH) {
        canvas.width = curW;
        canvas.height = curH;
        gl.viewport(0, 0, curW, curH);
      }

      gl.useProgram(program);
      if (isWebGL2 && vao) {
        (gl as WebGL2RenderingContext).bindVertexArray(vao);
      }
      if (uTimeLoc) gl.uniform1f(uTimeLoc, elapsed);
      if (uSpeedLoc) gl.uniform1f(uSpeedLoc, speed);
      if (uResLoc) gl.uniform2f(uResLoc, canvas.width, canvas.height);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const updateSize = () => {
      if (!canvas || !gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.0);
      const width = Math.max(
        1,
        Math.floor((canvas.clientWidth || canvas.parentElement?.clientWidth || 1200) * dpr)
      );
      const height = Math.max(
        1,
        Math.floor((canvas.clientHeight || canvas.parentElement?.clientHeight || 500) * dpr)
      );

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      if (!isActiveRef.current) {
        drawWebGLFrame(elapsedRef.current);
      }
    };

    drawFrameRef.current = drawWebGLFrame;
    updateSize();
    drawWebGLFrame(elapsedRef.current);

    const resizeObserver = new ResizeObserver(() => updateSize());
    resizeObserver.observe(canvas);
    window.addEventListener("resize", updateSize);

    return () => {
      drawFrameRef.current = null;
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

  useEffect(() => {
    if (reducedMotion) {
      lastFrameRef.current = 0;
      drawFrameRef.current?.(elapsedRef.current);
      return;
    }

    if (!isActive) {
      lastFrameRef.current = 0;
      return;
    }

    let animId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current > 0) {
        const dt = Math.min(0.05, Math.max(0, (now - lastFrameRef.current) * 0.001));
        elapsedRef.current += dt;
      }
      lastFrameRef.current = now;

      drawFrameRef.current?.(elapsedRef.current);
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      lastFrameRef.current = 0;
    };
  }, [isActive, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      data-paper-shaders="true"
      className={`w-full h-full block ${className}`}
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}

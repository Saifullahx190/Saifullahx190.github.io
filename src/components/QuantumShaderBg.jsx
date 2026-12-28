import React, { useEffect, useRef, useState } from "react";

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;
uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_matrix;

float wave(vec2 p, float t) {
  return sin(p.x * 2.4 + t * 0.7) * cos(p.y * 2.1 - t * 0.5)
       + 0.5 * sin(p.x * 4.8 - t * 1.1 + p.y * 3.0);
}

void main() {
  vec2 uv = v_uv;
  vec2 aspect = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  vec2 m = (u_mouse - 0.5) * aspect;

  float dist = length(p - m);
  float pointerGlow = exp(-dist * 3.4) * 0.32;

  float w1 = wave(p * 1.3 + vec2(0.0, u_time * 0.06), u_time);
  float w2 = wave(p * 2.1 - vec2(u_time * 0.05, 0.0), u_time * 1.25);
  float aurora = smoothstep(-0.35, 1.15, (w1 + w2) * 0.55);

  vec3 baseDark = vec3(0.012, 0.004, 0.078);
  vec3 indigo = mix(vec3(0.24, 0.25, 0.85), vec3(0.04, 0.55, 0.30), u_matrix);
  vec3 violet = mix(vec3(0.55, 0.22, 0.88), vec3(0.06, 0.85, 0.45), u_matrix);
  vec3 cyan = mix(vec3(0.10, 0.65, 0.90), vec3(0.15, 0.95, 0.55), u_matrix);

  vec3 col = baseDark;
  col += indigo * aurora * 0.22;
  col += violet * smoothstep(0.2, 1.0, w2) * 0.16;
  col += cyan * pointerGlow;

  // Subtle vignette
  float vig = 1.0 - smoothstep(0.4, 1.35, length(p));
  col *= (0.72 + 0.28 * vig);

  outColor = vec4(col, 1.0);
}`;

const QuantumShaderBg = ({ matrixMode = false }) => {
  const canvasRef = useRef(null);
  const matrixRef = useRef(matrixMode ? 1.0 : 0.0);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    matrixRef.current = matrixMode ? 1.0 : 0.0;
  }, [matrixMode]);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setFallback(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl2", { antialias: false, powerPreference: "high-performance" });
    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uMatrix = gl.getUniformLocation(prog, "u_matrix");

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let rafId = 0;
    let paused = false;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const onMove = (e) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };
    const onVis = () => {
      paused = document.hidden;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    const render = (now) => {
      if (!paused) {
        mouse.x += (mouse.tx - mouse.x) * 0.06;
        mouse.y += (mouse.ty - mouse.y) * 0.06;
        gl.uniform1f(uTime, (now - start) * 0.001);
        gl.uniform2f(uRes, canvas.width, canvas.height);
        gl.uniform2f(uMouse, mouse.x, mouse.y);
        gl.uniform1f(uMatrix, matrixRef.current);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (fallback) {
    return (
      <div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          background: matrixMode
            ? "radial-gradient(circle at 20% 20%, rgba(16,185,129,0.2), #030014 70%)"
            : "radial-gradient(circle at 20% 20%, rgba(99,102,241,0.22), #030014 70%)",
        }}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 w-full h-full pointer-events-none"
    />
  );
};

export default QuantumShaderBg;

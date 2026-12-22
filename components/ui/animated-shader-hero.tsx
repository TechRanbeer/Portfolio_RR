import React, { useRef, useEffect, useState } from 'react';

interface HeroProps {
  headline: {
    line1: string;
    line2: string;
  };
  subtitle: string;
  buttons?: {
    primary?: {
      text: string;
      onClick?: () => void;
    };
    secondary?: {
      text: string;
      onClick?: () => void;
    };
  };
  className?: string;
}

const defaultShaderSource = `#version 300 es
precision highp float;
out vec4 O;
uniform vec2 resolution;
uniform float time;
#define FC gl_FragCoord.xy
#define T time
#define R resolution
#define MN min(R.x,R.y)
float rnd(vec2 p) { p=fract(p*vec2(12.9898,78.233)); p+=dot(p,p+34.56); return fract(p.x*p.y); }
float noise(in vec2 p) { vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f); return mix(mix(rnd(i),rnd(i+vec2(1,0)),u.x),mix(rnd(i+vec2(0,1)),rnd(i+1.),u.x),u.y); }
float fbm(vec2 p) { float t=.0, a=1.; mat2 m=mat2(1.,-.5,.2,1.2); for (int i=0; i<5; i++) { t+=a*noise(p); p*=2.*m; a*=.5; } return t; }
float clouds(vec2 p) { float d=1., t=.0; for (float i=.0; i<3.; i++) { float a=d*fbm(i*10.+p.x*.2+.2*(1.+i)*p.y+d+i*i+p); t=mix(t,d,a); d=a; p*=2./(i+1.); } return t; }
void main(void) {
  vec2 uv=(FC-.5*R)/MN,st=uv*vec2(2,1);
  vec3 col=vec3(0);
  float bg=clouds(vec2(st.x+T*.3,-st.y));
  uv*=1.-.3*(sin(T*.1)*.5+.5);
  for (float i=1.; i<12.; i++) {
    uv+=.1*cos(i*vec2(.1+.01*i, .8)+i*i+T*.3+.1*uv.x);
    float d=length(uv);
    col+=.001/d*(cos(sin(i)*vec3(1,2,3))+1.);
    float b=noise(i+uv+bg*1.731);
    col+=.0015*b/length(max(uv,vec2(b*uv.x*.02,uv.y)));
    col=mix(col,vec3(bg*.05,bg*.1,bg*.2),d);
  }
  O=vec4(col,1);
}`;

const Hero: React.FC<HeroProps> = ({ headline, subtitle, buttons, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl2');
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vertexSrc = `#version 300 es
precision highp float;
in vec4 position;
void main(){gl_Position=position;}`;

    const compileShader = (type: number, source: string) => {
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

    const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
    const fs = compileShader(gl.FRAGMENT_SHADER, defaultShaderSource);
    const program = gl.createProgram();

    if (!vs || !fs || !program) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      if (program) gl.deleteProgram(program);
      setWebglReady(false);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.detachShader(program, vs);
      gl.detachShader(program, fs);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
      setWebglReady(false);
      return;
    }

    const vertices = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const posLoc = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'resolution');
    const timeLoc = gl.getUniformLocation(program, 'time');

    const resize = () => {
      const dpr = Math.max(1, Math.min(2, 0.5 * window.devicePixelRatio));
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const renderFrame = (now: number) => {
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(program);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, now * 1e-3);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    resize();
    window.addEventListener('resize', resize);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    if (prefersReduced) {
      renderFrame(2000);
    } else {
      const loop = (now: number) => {
        renderFrame(now);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) cancelAnimationFrame(rafId);
      if (buffer) gl.deleteBuffer(buffer);
      gl.detachShader(program, vs);
      gl.detachShader(program, fs);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, []);

  return (
    <section
      className={`relative w-full min-h-[calc(100svh-4rem)] flex items-center justify-center overflow-hidden bg-black ${className}`}
    >
      {webglReady ? (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full block bg-black"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(220,38,38,0.18),transparent_45%),radial-gradient(circle_at_70%_75%,rgba(190,18,60,0.16),transparent_48%),linear-gradient(180deg,#020617_0%,#090b0e_100%)]"
        />
      )}

      {/* Contrast overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-slate-950/35 to-[#090b0e] pointer-events-none"
      />

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4 sm:px-6 py-16 space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)] hero-fade-up hero-delay-1 tracking-tighter uppercase leading-[0.95]">
            <span className="block">{headline.line1}</span>
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {headline.line2}
            </span>
          </h1>
        </div>

        <p className="max-w-2xl mx-auto text-base sm:text-xl md:text-2xl text-slate-100 font-medium leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] hero-fade-up hero-delay-2">
          {subtitle}
        </p>

        {buttons && (
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-4 sm:pt-6 hero-fade-up hero-delay-3">
            {buttons.primary && (
              <button
                type="button"
                onClick={buttons.primary.onClick}
                className="px-8 py-3.5 bg-white text-black rounded-xl font-bold text-sm sm:text-base transition-all duration-200 hover:scale-[1.03] hover:bg-[#dc2626] hover:text-white shadow-2xl min-h-[48px] whitespace-nowrap"
              >
                {buttons.primary.text}
              </button>
            )}
            {buttons.secondary && (
              <button
                type="button"
                onClick={buttons.secondary.onClick}
                className="px-8 py-3.5 bg-slate-950/75 border border-white/20 text-white rounded-xl font-semibold text-sm sm:text-base transition-colors duration-200 hover:bg-slate-900 hover:border-red-500/70 backdrop-blur-md shadow-2xl min-h-[48px] whitespace-nowrap"
              >
                {buttons.secondary.text}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;

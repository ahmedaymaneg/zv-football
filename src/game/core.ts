// @ts-nocheck
// Minimal WebGL2 renderer + math + geometry for ZV Football.
export type Mat4 = Float32Array;
export const TAU = Math.PI * 2;
export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const damp = (a: number, b: number, l: number, dt: number) => lerp(a, b, 1 - Math.exp(-l * dt));
export const rnd = (a = 0, b = 1) => a + Math.random() * (b - a);
export const angDiff = (a: number, b: number) => {
  let d = b - a;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  return d;
};

export function m4new(): Mat4 { return new Float32Array(16); }
export function m4id(o: Mat4): Mat4 {
  o[0]=1;o[1]=0;o[2]=0;o[3]=0; o[4]=0;o[5]=1;o[6]=0;o[7]=0; o[8]=0;o[9]=0;o[10]=1;o[11]=0; o[12]=0;o[13]=0;o[14]=0;o[15]=1;
  return o;
}
export function m4mul(o: Mat4, a: Mat4, b: Mat4): Mat4 {
  const a00=a[0],a01=a[1],a02=a[2],a03=a[3], a10=a[4],a11=a[5],a12=a[6],a13=a[7],
        a20=a[8],a21=a[9],a22=a[10],a23=a[11], a30=a[12],a31=a[13],a32=a[14],a33=a[15];
  for (let i = 0; i < 4; i++) {
    const b0=b[i*4],b1=b[i*4+1],b2=b[i*4+2],b3=b[i*4+3];
    o[i*4]   = b0*a00 + b1*a10 + b2*a20 + b3*a30;
    o[i*4+1] = b0*a01 + b1*a11 + b2*a21 + b3*a31;
    o[i*4+2] = b0*a02 + b1*a12 + b2*a22 + b3*a32;
    o[i*4+3] = b0*a03 + b1*a13 + b2*a23 + b3*a33;
  }
  return o;
}
export function m4persp(o: Mat4, fovy: number, aspect: number, near: number, far: number): Mat4 {
  const f = 1 / Math.tan(fovy / 2);
  o[0]=f/aspect;o[1]=0;o[2]=0;o[3]=0;
  o[4]=0;o[5]=f;o[6]=0;o[7]=0;
  o[8]=0;o[9]=0;o[10]=(far+near)/(near-far);o[11]=-1;
  o[12]=0;o[13]=0;o[14]=(2*far*near)/(near-far);o[15]=0;
  return o;
}
export function m4lookAt(o: Mat4, ex: number, ey: number, ez: number, cx: number, cy: number, cz: number): Mat4 {
  let zx = ex-cx, zy = ey-cy, zz = ez-cz;
  let l = Math.hypot(zx,zy,zz) || 1; zx/=l; zy/=l; zz/=l;
  let xx = 0*zz - 1*zy, xy = 1*zx - 0*zz, xz = 0*zy - 0*zx;
  l = Math.hypot(xx,xy,xz) || 1; xx/=l; xy/=l; xz/=l;
  const yx = zy*xz - zz*xy, yy = zz*xx - zx*xz, yz = zx*xy - zy*xx;
  o[0]=xx;o[1]=yx;o[2]=zx;o[3]=0;
  o[4]=xy;o[5]=yy;o[6]=zy;o[7]=0;
  o[8]=xz;o[9]=yz;o[10]=zz;o[11]=0;
  o[12]=-(xx*ex+xy*ey+xz*ez);
  o[13]=-(yx*ex+yy*ey+yz*ez);
  o[14]=-(zx*ex+zy*ey+zz*ez);
  o[15]=1;
  return o;
}
const _A = m4new(), _B = m4new(), _C = m4new();
function rotX(o: Mat4, a: number) { const c=Math.cos(a), s=Math.sin(a); m4id(o); o[5]=c;o[6]=s;o[9]=-s;o[10]=c; }
function rotY(o: Mat4, a: number) { const c=Math.cos(a), s=Math.sin(a); m4id(o); o[0]=c;o[2]=-s;o[8]=s;o[10]=c; }
function rotZ(o: Mat4, a: number) { const c=Math.cos(a), s=Math.sin(a); m4id(o); o[0]=c;o[1]=s;o[4]=-s;o[5]=c; }
export function m4compose(o: Mat4, px: number, py: number, pz: number, rx: number, ry: number, rz: number, sx = 1, sy = 1, sz = 1): Mat4 {
  rotY(_A, ry); rotZ(_B, rz); rotX(_C, rx);
  m4mul(_A, _A, _B); m4mul(_A, _A, _C);
  o[0]=_A[0]*sx;o[1]=_A[1]*sx;o[2]=_A[2]*sx;o[3]=0;
  o[4]=_A[4]*sy;o[5]=_A[5]*sy;o[6]=_A[6]*sy;o[7]=0;
  o[8]=_A[8]*sz;o[9]=_A[9]*sz;o[10]=_A[10]*sz;o[11]=0;
  o[12]=px;o[13]=py;o[14]=pz;o[15]=1;
  return o;
}

export type Col = [number, number, number];
export const col = (hex: string): Col => {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0,2),16)/255, parseInt(h.slice(2,4),16)/255, parseInt(h.slice(4,6),16)/255];
};
export const shade = (c: Col, f: number): Col => [clamp(c[0]*f,0,1), clamp(c[1]*f,0,1), clamp(c[2]*f,0,1)];

export class Geo {
  p: number[] = []; n: number[] = []; c: number[] = []; t: number[] = [];
  tri(ax,ay,az, bx,by,bz, cx,cy,cz, nx,ny,nz, k: Col, u0=0,v0=0,u1=0,v1=0,u2=0,v2=0) {
    this.p.push(ax,ay,az, bx,by,bz, cx,cy,cz);
    this.n.push(nx,ny,nz, nx,ny,nz, nx,ny,nz);
    this.c.push(k[0],k[1],k[2], k[0],k[1],k[2], k[0],k[1],k[2]);
    this.t.push(u0,v0, u1,v1, u2,v2);
  }
  quad(a: number[], b: number[], c: number[], d: number[], k: Col, uv?: number[][]) {
    const ux=b[0]-a[0], uy=b[1]-a[1], uz=b[2]-a[2];
    const vx=d[0]-a[0], vy=d[1]-a[1], vz=d[2]-a[2];
    let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
    const l=Math.hypot(nx,ny,nz)||1; nx/=l;ny/=l;nz/=l;
    const q = uv || [[0,0],[1,0],[1,1],[0,1]];
    this.tri(a[0],a[1],a[2], b[0],b[1],b[2], c[0],c[1],c[2], nx,ny,nz, k, q[0][0],q[0][1], q[1][0],q[1][1], q[2][0],q[2][1]);
    this.tri(a[0],a[1],a[2], c[0],c[1],c[2], d[0],d[1],d[2], nx,ny,nz, k, q[0][0],q[0][1], q[2][0],q[2][1], q[3][0],q[3][1]);
  }
  box(cx:number, cy:number, cz:number, w:number, h:number, d:number, k: Col, top?: Col) {
    const x0=cx-w/2, x1=cx+w/2, y0=cy-h/2, y1=cy+h/2, z0=cz-d/2, z1=cz+d/2;
    this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0], top || k);           // top
    this.quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1], shade(k,0.7));       // bottom
    this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1], k);                  // front +z
    this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0], shade(k,0.92));      // back -z
    this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1], shade(k,0.86));      // +x
    this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0], shade(k,0.86));      // -x
  }
  boxUV(cx:number, cy:number, cz:number, w:number, h:number, d:number, k: Col, uvF: number[][], uvB: number[][]) {
    const x0=cx-w/2, x1=cx+w/2, y0=cy-h/2, y1=cy+h/2, z0=cz-d/2, z1=cz+d/2;
    this.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0], k);
    this.quad([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1], shade(k,0.7));
    this.quad([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1], k, uvF);
    this.quad([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0], shade(k,0.92), uvB);
    this.quad([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1], shade(k,0.86));
    this.quad([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0], shade(k,0.86));
  }
  sphere(cx:number, cy:number, cz:number, r:number, seg=12, ring=8, k: Col, sy=1) {
    for (let i=0;i<ring;i++){
      const p0 = Math.PI*i/ring, p1 = Math.PI*(i+1)/ring;
      for (let j=0;j<seg;j++){
        const t0 = TAU*j/seg, t1 = TAU*(j+1)/seg;
        const A=[cx+r*Math.sin(p0)*Math.cos(t0), cy+r*Math.cos(p0)*sy, cz+r*Math.sin(p0)*Math.sin(t0)];
        const B=[cx+r*Math.sin(p0)*Math.cos(t1), cy+r*Math.cos(p0)*sy, cz+r*Math.sin(p0)*Math.sin(t1)];
        const C=[cx+r*Math.sin(p1)*Math.cos(t1), cy+r*Math.cos(p1)*sy, cz+r*Math.sin(p1)*Math.sin(t1)];
        const D=[cx+r*Math.sin(p1)*Math.cos(t0), cy+r*Math.cos(p1)*sy, cz+r*Math.sin(p1)*Math.sin(t0)];
        const nA=[(A[0]-cx)/r,(A[1]-cy)/(r*sy),(A[2]-cz)/r];
        const nB=[(B[0]-cx)/r,(B[1]-cy)/(r*sy),(B[2]-cz)/r];
        const nC=[(C[0]-cx)/r,(C[1]-cy)/(r*sy),(C[2]-cz)/r];
        const nD=[(D[0]-cx)/r,(D[1]-cy)/(r*sy),(D[2]-cz)/r];
        const nm=[(nA[0]+nB[0]+nC[0])/3,(nA[1]+nB[1]+nC[1])/3,(nA[2]+nB[2]+nC[2])/3];
        const l=Math.hypot(nm[0],nm[1],nm[2])||1;
        this.tri(A[0],A[1],A[2], B[0],B[1],B[2], C[0],C[1],C[2], nm[0]/l,nm[1]/l,nm[2]/l, k);
        this.tri(A[0],A[1],A[2], C[0],C[1],C[2], D[0],D[1],D[2], nm[0]/l,nm[1]/l,nm[2]/l, k);
      }
    }
  }
  // flat disc on the ground (for shadows / line markings)
  disc(cx:number, cy:number, cz:number, r:number, k: Col, seg=16, ry=0) {
    for (let j=0;j<seg;j++){
      const t0 = TAU*j/seg, t1 = TAU*(j+1)/seg;
      this.tri(cx,cy,cz,
        cx+r*Math.cos(t0)*Math.cos(ry)-r*Math.sin(t0)*Math.sin(ry), cy, cz+r*Math.cos(t0)*Math.sin(ry)+r*Math.sin(t0)*Math.cos(ry),
        cx+r*Math.cos(t1)*Math.cos(ry)-r*Math.sin(t1)*Math.sin(ry), cy, cz+r*Math.cos(t1)*Math.sin(ry)+r*Math.sin(t1)*Math.cos(ry),
        0,1,0, k);
    }
  }
  ring(cx:number, cy:number, cz:number, r0:number, r1:number, k: Col, seg=24) {
    for (let j=0;j<seg;j++){
      const t0 = TAU*j/seg, t1 = TAU*(j+1)/seg;
      const a=[cx+Math.cos(t0)*r0, cy, cz+Math.sin(t0)*r0], b=[cx+Math.cos(t1)*r0, cy, cz+Math.sin(t1)*r0];
      const c=[cx+Math.cos(t1)*r1, cy, cz+Math.sin(t1)*r1], d=[cx+Math.cos(t0)*r1, cy, cz+Math.sin(t0)*r1];
      this.quad(a,b,c,d,k);
    }
  }
  // axis-aligned rect on the ground, y-up normal
  rect(x0:number, z0:number, x1:number, z1:number, y:number, k: Col, uv?: number[][]) {
    this.quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0], k, uv);
  }
}

export type Mesh = { vao: WebGLVertexArrayObject; count: number };

const VS = `#version 300 es
in vec3 aPos; in vec3 aNrm; in vec3 aCol; in vec2 aUv;
uniform mat4 uVP; uniform mat4 uModel;
out vec3 vN; out vec3 vC; out vec2 vUv; out vec3 vW;
void main(){
  vec4 w = uModel * vec4(aPos, 1.0);
  vW = w.xyz;
  vN = mat3(uModel) * aNrm;
  vC = aCol; vUv = aUv;
  gl_Position = uVP * w;
}`;
const FS = `#version 300 es
precision highp float;
in vec3 vN; in vec3 vC; in vec2 vUv; in vec3 vW;
uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uFog; uniform vec2 uFogRange;
uniform float uTexOn; uniform sampler2D uAtlas; uniform float uAlpha; uniform vec3 uTint; uniform float uEmis;
out vec4 outColor;
void main(){
  vec3 n = normalize(vN);
  float d = max(dot(n, normalize(uSun)), 0.0);
  vec3 sky = vec3(0.42,0.50,0.62);
  vec3 gnd = vec3(0.22,0.24,0.22);
  vec3 amb = mix(gnd, sky, n.y*0.5+0.5) * 1.06;
  vec3 base = vC * uTint;
  vec3 lit = base * (amb*0.95 + vec3(1.0,0.95,0.86) * d * 1.22);
  lit += base * uEmis;
  if (uTexOn > 0.5) { vec4 tx = texture(uAtlas, vUv); lit = mix(lit, tx.rgb * (amb*0.8 + 0.55), tx.a); }
  float dist = length(vW - uCam);
  float f = smoothstep(uFogRange.x, uFogRange.y, dist);
  lit = mix(lit, uFog, f*0.9);
  outColor = vec4(lit, uAlpha);
}`;

export class GL {
  gl: WebGL2RenderingContext;
  prog: WebGLProgram;
  u: Record<string, WebGLUniformLocation | null> = {};
  atlas: WebGLTexture;
  canvas: HTMLCanvasElement;
  dpr = 1;
  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 not supported');
    this.gl = gl;
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
      return s;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
    this.prog = p;
    for (const k of ['uVP','uModel','uSun','uCam','uFog','uFogRange','uTexOn','uAtlas','uAlpha','uTint','uEmis'])
      this.u[k] = gl.getUniformLocation(p, k);
    this.atlas = this.buildAtlas();
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
  }
  buildAtlas(): WebGLTexture {
    const gl = this.gl;
    const cv = document.createElement('canvas');
    cv.width = 512; cv.height = 512;
    const x = cv.getContext('2d')!;
    x.fillStyle = '#000000'; x.fillRect(0,0,512,512);
    // top strip: advertising board art (two panels)
    const panels = ['ZV FOOTBALL', 'ZV  ·  كرة القدم'];
    for (let i=0;i<2;i++){
      const y = i*96;
      const g = x.createLinearGradient(0,y,0,y+96);
      g.addColorStop(0,'#101a33'); g.addColorStop(1,'#0a1124');
      x.fillStyle = g; x.fillRect(0,y,512,96);
      x.fillStyle = '#e9c46a';
      x.fillRect(0,y,8,96); x.fillRect(504,y,8,96);
      x.fillStyle = '#f4f7ff';
      x.font = 'bold 54px system-ui, sans-serif';
      x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(panels[i], 256, y+50);
    }
    // bottom half: digits 0-9 in a 5x2 grid of 96x128 cells
    x.fillStyle = '#000'; x.fillRect(0,192,512,320);
    x.fillStyle = '#ffffff';
    x.font = 'bold 118px system-ui, sans-serif';
    x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let d=0; d<10; d++){
      const cx = (d%5)*102 + 51, cy = 192 + Math.floor(d/5)*160 + 80;
      x.fillText(String(d), cx, cy);
    }
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }
  mesh(g: Geo): Mesh {
    const gl = this.gl;
    const n = g.p.length / 3;
    const buf = new Float32Array(n * 11);
    for (let i=0;i<n;i++){
      buf[i*11+0]=g.p[i*3]; buf[i*11+1]=g.p[i*3+1]; buf[i*11+2]=g.p[i*3+2];
      buf[i*11+3]=g.n[i*3]; buf[i*11+4]=g.n[i*3+1]; buf[i*11+5]=g.n[i*3+2];
      buf[i*11+6]=g.c[i*3]; buf[i*11+7]=g.c[i*3+1]; buf[i*11+8]=g.c[i*3+2];
      buf[i*11+9]=g.t[i*2]; buf[i*11+10]=g.t[i*2+1];
    }
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, buf, gl.STATIC_DRAW);
    const stride = 11*4;
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,3,gl.FLOAT,false,stride,0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1,3,gl.FLOAT,false,stride,12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2,3,gl.FLOAT,false,stride,24);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3,2,gl.FLOAT,false,stride,36);
    gl.bindVertexArray(null);
    return { vao, count: n, raw: buf };
  }
  resize(w: number, h: number, dpr: number) {
    const gl = this.gl;
    this.dpr = dpr;
    const W = Math.max(1, Math.floor(w*dpr)), H = Math.max(1, Math.floor(h*dpr));
    if (this.canvas.width !== W || this.canvas.height !== H) { this.canvas.width = W; this.canvas.height = H; }
    gl.viewport(0,0,W,H);
  }
  begin(vp: Mat4, cam: number[], fog: number[], fogRange: number[]) {
    const gl = this.gl;
    gl.clearColor(fog[0], fog[1], fog[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(this.prog);
    gl.uniformMatrix4fv(this.u.uVP!, false, vp);
    gl.uniform3f(this.u.uCam!, cam[0], cam[1], cam[2]);
    gl.uniform3f(this.u.uSun!, 0.45, 0.82, 0.35);
    gl.uniform3f(this.u.uFog!, fog[0], fog[1], fog[2]);
    gl.uniform2f(this.u.uFogRange!, fogRange[0], fogRange[1]);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.atlas);
    gl.uniform1i(this.u.uAtlas!, 0);
  }
  draw(m: Mesh, model: Mat4, opts: { tex?: boolean; tint?: Col; alpha?: number; emis?: number } = {}) {
    const gl = this.gl;
    gl.uniformMatrix4fv(this.u.uModel!, false, model);
    gl.uniform1f(this.u.uTexOn!, opts.tex ? 1 : 0);
    const t = opts.tint || [1,1,1];
    gl.uniform3f(this.u.uTint!, t[0], t[1], t[2]);
    gl.uniform1f(this.u.uAlpha!, opts.alpha === undefined ? 1 : opts.alpha);
    gl.uniform1f(this.u.uEmis!, opts.emis || 0);
    gl.bindVertexArray(m.vao);
    gl.drawArrays(gl.TRIANGLES, 0, m.count);
    gl.bindVertexArray(null);
  }
  setBlend(on: boolean) {
    const gl = this.gl;
    if (on) { gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); }
    else { gl.disable(gl.BLEND); gl.depthMask(true); }
  }
}

// uv rects in the atlas. WebGL samples v=0 at the canvas top row.
const vOf = (y: number) => y / 512;
export const UV_BOARD_1 = [[0, vOf(96)],[1, vOf(96)],[1, vOf(0)],[0, vOf(0)]];
export const UV_BOARD_2 = [[0, vOf(192)],[1, vOf(192)],[1, vOf(96)],[0, vOf(96)]];
export function uvDigit(d: number): number[][] {
  const i = ((d % 10) + 10) % 10;
  const u0 = (i % 5) * 102 / 512, u1 = ((i % 5) * 102 + 102) / 512;
  const row = Math.floor(i / 5);
  const yTop = 192 + row * 160, yBot = yTop + 160;
  return [[u0, vOf(yBot)],[u1, vOf(yBot)],[u1, vOf(yTop)],[u0, vOf(yTop)]];
}

// ---------- dynamic batching: many parts, one draw call ----------
export class Batch {
  gl: WebGL2RenderingContext;
  vao: WebGLVertexArrayObject;
  vbo: WebGLBuffer;
  data: Float32Array;
  verts = 0;
  constructor(gl: WebGL2RenderingContext, capVerts = 24000) {
    this.gl = gl;
    this.data = new Float32Array(capVerts * 11);
    const vao = gl.createVertexArray()!;
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    const stride = 11 * 4;
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, stride, 12);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(3); gl.vertexAttribPointer(3, 2, gl.FLOAT, false, stride, 36);
    gl.bindVertexArray(null);
    this.vao = vao; this.vbo = vbo;
  }
  reset() { this.verts = 0; }
  private grow(need: number) {
    let cap = this.data.length / 11;
    while (cap < need) cap *= 2;
    const nd = new Float32Array(cap * 11);
    nd.set(this.data);
    this.data = nd;
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
  }
  push(raw: Float32Array, count: number, m: Mat4, tint: Col) {
    if ((this.verts + count) * 11 > this.data.length) this.grow(this.verts + count);
    const d = this.data;
    const m0 = m[0], m1 = m[1], m2 = m[2], m4 = m[4], m5 = m[5], m6 = m[6],
          m8 = m[8], m9 = m[9], m10 = m[10], m12 = m[12], m13 = m[13], m14 = m[14];
    const tr = tint[0], tg = tint[1], tb = tint[2];
    let o = this.verts * 11;
    for (let i = 0; i < count; i++) {
      const s = i * 11;
      const x = raw[s], y = raw[s + 1], z = raw[s + 2];
      const nx = raw[s + 3], ny = raw[s + 4], nz = raw[s + 5];
      d[o] = m0 * x + m4 * y + m8 * z + m12;
      d[o + 1] = m1 * x + m5 * y + m9 * z + m13;
      d[o + 2] = m2 * x + m6 * y + m10 * z + m14;
      d[o + 3] = m0 * nx + m4 * ny + m8 * nz;
      d[o + 4] = m1 * nx + m5 * ny + m9 * nz;
      d[o + 5] = m2 * nx + m6 * ny + m10 * nz;
      d[o + 6] = raw[s + 6] * tr;
      d[o + 7] = raw[s + 7] * tg;
      d[o + 8] = raw[s + 8] * tb;
      d[o + 9] = raw[s + 9];
      d[o + 10] = raw[s + 10];
      o += 11;
    }
    this.verts += count;
  }
  flush(gl: GL, opts: { tex?: boolean; alpha?: number; emis?: number } = {}) {
    if (!this.verts) return;
    const g = this.gl;
    g.bindBuffer(g.ARRAY_BUFFER, this.vbo);
    g.bufferSubData(g.ARRAY_BUFFER, 0, this.data.subarray(0, this.verts * 11));
    g.uniformMatrix4fv(gl.u.uModel!, false, IDENTITY);
    g.uniform1f(gl.u.uTexOn!, opts.tex ? 1 : 0);
    g.uniform3f(gl.u.uTint!, 1, 1, 1);
    g.uniform1f(gl.u.uAlpha!, opts.alpha === undefined ? 1 : opts.alpha);
    g.uniform1f(gl.u.uEmis!, opts.emis || 0);
    g.bindVertexArray(this.vao);
    g.drawArrays(g.TRIANGLES, 0, this.verts);
    g.bindVertexArray(null);
    this.verts = 0;
  }
}
export const IDENTITY = (() => { const m = new Float32Array(16); m[0] = 1; m[5] = 1; m[10] = 1; m[15] = 1; return m; })();

// All of Parcastle's shading. One painted-surface shader dresses every solid thing; ground, water and light passes have their own.
// Surfaces: [roughness, metal, relief, tone] per texture layer, in the order art/textures.py writes them.
export const SURF = {
  plain: [.8, 0, .5, .8], skin: [.62, 0, .35, .9], cloth: [.95, 0, .8, 1], knit: [1, 0, 1.3, 1], leather: [.58, 0, .9, 1], fur: [.95, 0, 1.2, 1], hair: [.5, 0, 1.0, 1],
  iron: [.52, .8, .8, 1], steel: [.3, .95, .45, 1], gold: [.3, 1, .6, 1], wood: [.78, 0, .8, 1], bark: [.95, 0, 1.6, 1], planks: [.82, 0, 1.2, 1], rock: [.9, 0, 1.6, 1],
  masonry: [.9, 0, 1.6, 1], cobble: [.82, 0, 1.6, 1], shingle: [.85, 0, 1.4, 1], thatch: [.95, 0, 1.4, 1], moss: [1, 0, 1.3, 1], leaf: [.6, 0, .5, .9], grass: [.95, 0, 1.1, 1], dirt: [.95, 0, 1.2, 1],
  snow: [.7, 0, .7, .9], sand: [.95, 0, .9, 1], paper: [.95, 0, .5, .8], scales: [.42, 0, 1.2, 1], shell: [.55, 0, 1.4, 1], feather: [.7, 0, .9, 1], rope: [.92, 0, 1.4, 1], glaze: [.16, 0, .4, .8],
  brick: [.9, 0, 1.4, 1], quilt: [.8, 0, 1.3, 1], strata: [.92, 0, 1.8, 1], tile: [.6, 0, 1.4, 1], needles: [.85, 0, 1.2, 1], bedrock: [.9, 0, 1.7, 1],
};
export const LAYERS = Object.keys(SURF);
const surfTable = `const vec4 SURF[${LAYERS.length}] = vec4[${LAYERS.length}](${LAYERS.map((k) => `vec4(${SURF[k].map((v) => v.toFixed(2)).join(',')})`).join(',')});`;

export const HEAD = `precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform mat4 uView, uProj; uniform vec3 uCam; uniform float uTime; uniform vec4 uWind;`;

export const LIGHT = `
uniform vec3 uSunDir, uSunCol, uSky, uHorizon, uBounce, uFogCol; uniform vec4 uFog; uniform mat4 uSM0, uSM1; uniform sampler2DShadow tS0, tS1; uniform sampler2D tLight; uniform vec4 uLR; uniform vec4 uShade; uniform float uExpo; uniform vec4 uCloud;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float pcf(sampler2DShadow s, vec3 c, float r){
#ifdef LOW
  return texture(s, c);
#elif defined(MID)
  float a = h21(gl_FragCoord.xy) * 6.283; vec2 d = vec2(cos(a), sin(a)) * r * .85; return (texture(s, c) + texture(s, c + vec3(d, 0)) + texture(s, c - vec3(d, 0))) * .3333;
#else
  float a = h21(gl_FragCoord.xy) * 6.283; vec2 d = vec2(cos(a), sin(a)) * r, e = vec2(-d.y, d.x);
  return (texture(s, c) + texture(s, c + vec3(d, 0)) + texture(s, c - vec3(d, 0)) + texture(s, c + vec3(e*.62, 0)) + texture(s, c - vec3(e*.62, 0))) * .2;
#endif
}
float inBox(vec3 c){ vec2 q = min(c.xy, 1. - c.xy); return smoothstep(0., .02, min(q.x, q.y)) * step(c.z, 1.); }
float shadowAt(vec3 w, vec3 n){
  vec3 p = w + n * uShade.y; vec3 a = (uSM0 * vec4(p, 1)).xyz, b = (uSM1 * vec4(p, 1)).xyz; float s = 1.;
  s = min(s, mix(1., pcf(tS0, a, uShade.z), inBox(a))); s = min(s, mix(1., pcf(tS1, b, uShade.w), inBox(b)));
  float c = vn(w.xz * uCloud.y + uTime * uCloud.zw); return s * mix(1., smoothstep(.3, .62, c), uCloud.x);
}
vec3 envAt(vec3 d, float rough){ float y = d.y; vec3 c = mix(uHorizon, uSky, smoothstep(-.05, .75, y)); c = mix(c, uBounce, smoothstep(.12 + rough*.3, -.5, y)); float s = max(dot(d, uSunDir), 0.); return c + uSunCol * (pow(s, mix(180., 6., rough)) * mix(1.6, .12, rough)); }
vec3 lampAt(vec3 w, vec3 n){ vec2 q = (w.xz + n.xz * .7 - uLR.xy) / uLR.zw; vec4 l = texture(tLight, q); return l.rgb * (.55 + .45 * clamp(n.y * .4 + .6, 0., 1.)) * clamp(1.15 - (w.y - l.a) * .16, .15, 1.); }
vec3 fogged(vec3 c, vec3 w){ float d = length(w - uCam); float f = 1. - exp(-max(d - uFog.x, 0.) * uFog.y); float low = smoothstep(uFog.z, uFog.z - uFog.w, w.y); f = clamp(f + low * .85, 0., 1.); vec3 v = normalize(w - uCam); vec3 fc = uFogCol + uSunCol * pow(max(dot(v, uSunDir), 0.), 8.) * .1; return mix(c, fc, f); }
vec3 toneMap(vec3 x){ x *= uExpo; x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return pow(clamp(x, 0., 1.), vec3(1. / 2.2)); }
vec3 lin(vec3 c){ return c * c * (c * .305306011 + .682171111) + c * .012522878; }
// the painted-surface model: soft sun, sky light under baked shade, a highlight, a rim from the sky
vec3 surface(vec3 al, vec3 n, vec3 v, vec3 w, float rough, float metal, float ao, float sss, float sh, out float glint){
  float nl = dot(n, uSunDir), nv = clamp(dot(n, v), 0., 1.); float d = clamp((nl + sss) / (1. + sss), 0., 1.); d *= mix(1., d, sss); vec3 sun = uSunCol * sh;
  vec3 sky = mix(uBounce, mix(uHorizon, uSky, clamp(n.y, 0., 1.)), n.y * .5 + .5); float a2 = ao * ao; vec3 amb = sky * mix(ao, a2, .4);
  vec3 lamp = lampAt(w, n); vec3 dif = al * (1. - metal) * (sun * d * mix(.55, 1., ao) + amb + lamp * mix(.5, 1., ao));
  dif += al * sun * sss * .35 * pow(clamp(dot(-v, uSunDir) * .5 + .5, 0., 1.), 3.) * (1. - metal);
  vec3 hv = normalize(uSunDir + v); float nh = clamp(dot(n, hv), 0., 1.), a = rough * rough, q = nh * nh * (a * a - 1.) + 1.; float D = a * a / (3.14159 * q * q + 1e-5); float k = a * .5 + .1; float G = 1. / ((nv * (1. - k) + k) * (max(nl, 0.) * (1. - k) + k) * 4. + .02);
  vec3 f0 = mix(vec3(.035), al, metal); float fr = pow(1. - nv, 5.); vec3 F = f0 + (1. - f0) * fr * (1. - rough * .7); vec3 sp = sun * F * min(D * G, 12.) * max(nl, 0.);
  vec3 r = reflect(-v, n); vec3 env = envAt(r, rough) * mix(.35, 1., ao) * ao; vec3 rf = env * F * mix(1., 1.15, metal) + lamp * F * .7;
  vec3 rim = mix(uSky, uSunCol, .35 + .35 * nl) * pow(1. - nv, 3.5) * ao * .22 * (1. - metal * .5) * smoothstep(-.4, .5, n.y + .3);
  glint = clamp((max(sp.r, sp.g) - .9) * .5, 0., 1.); return dif + sp + rf + rim * (al * .7 + .3);
}`;
export const BUMP = `
vec3 bump(vec3 n, vec3 w, vec2 uv, vec2 t){ vec3 p1 = dFdx(w), p2 = dFdy(w); vec2 u1 = dFdx(uv), u2 = dFdy(uv); vec3 a = cross(p2, n), b = cross(n, p1); vec3 T = a * u1.x + b * u2.x, B = a * u1.y + b * u2.y; float m = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return normalize(n + (T * t.x + B * t.y) * m); }`;

// ---------------------------------------------------------------- solid things
const VS_IN = `in vec4 aP, aN, aC, aK; in vec2 aUV; uniform vec3 uLo, uSz;`;
const BONES = `uniform highp sampler2D tB; mat4 boneM(float b, int r){ int x = int(b + .5) * 3; vec4 a = texelFetch(tB, ivec2(x, r), 0), c = texelFetch(tB, ivec2(x + 1, r), 0), d = texelFetch(tB, ivec2(x + 2, r), 0); return mat4(a.x, c.x, d.x, 0, a.y, c.y, d.y, 0, a.z, c.z, d.z, 0, a.w, c.w, d.w, 1); }`;
const PLACE = `
in vec4 iPos, iRot; // place and size; turn (cos, sin), lean, row of bones
#ifdef SKIN
in vec4 iFx, iTint; ${BONES}
#else
in vec4 iTint;
#endif
void place(out vec3 w, out vec3 n){
  vec3 p = uLo + aP.xyz * uSz; n = aN.xyz;
#ifdef SKIN
  int row = int(iRot.w + .5); mat4 m = boneM(aK.x, row) * (aK.z / 255.) + boneM(aK.y, row) * (1. - aK.z / 255.); p = (m * vec4(p, 1)).xyz; n = mat3(m) * n;
#endif
  p *= iPos.w; float c = iRot.x, s = iRot.y; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
#ifndef SKIN
  float lean = iRot.z; p.x += p.y * lean;
#endif
  w = p + iPos.xyz;
#ifdef WIND
  float g = aK.x / 255.; float ph = dot(iPos.xz, vec2(.35, .27)); float gust = sin(uTime * uWind.z + ph) * .5 + sin(uTime * uWind.z * 2.7 + ph * 2.3 + w.y) * .28 + .45; float fl = sin(uTime * 6.3 + dot(w, vec3(5.1, 3.7, 4.3))) * .16;
  w.xz += uWind.xy * (gust + fl) * g * iPos.w; w.y -= gust * g * .1 * length(uWind.xy);
#endif
}`;
export const solidVS = `${HEAD} ${VS_IN} ${PLACE} ${surfTable}
out vec3 vW, vN; out vec2 vUV; out vec4 vC; flat out vec4 vS; flat out float vL; out float vGlow;
#ifdef SKIN
out vec4 vFx; out vec3 vL0;
#endif
void main(){ vec3 w, n; place(w, n); vW = w; vN = n; vUV = aUV / 1024.; int k = int(aK.w + .5); vL = float(k); vS = SURF[k]; vC = vec4(aC.rgb * iTint.rgb, aC.a); vGlow = aN.w * iTint.a;
#ifdef SKIN
  vFx = iFx; vL0 = uLo + aP.xyz * uSz;
#endif
  gl_Position = uProj * uView * vec4(w, 1); }`;
export const solidFS = `${HEAD} uniform sampler2DArray tM; ${LIGHT} ${BUMP}
in vec3 vW, vN; in vec2 vUV; in vec4 vC; flat in vec4 vS; flat in float vL; in float vGlow; out vec4 o; uniform float uCut; 
#ifdef SKIN
in vec4 vFx; in vec3 vL0;
#endif
void main(){
#ifdef SKIN
  float grain = vn(vL0.xy * 14. + vL0.z * 9.); if (vFx.y > 0. && grain < vFx.y * 1.08) discard; if (vFx.y < 0. && vL0.y > -vFx.y + (grain - .5) * .22) discard;
#endif
  if (vW.y > uCut) discard;
  vec3 v = normalize(uCam - vW); vec3 n = normalize(vN); vec4 t = texture(tM, vec3(vUV, vL)); vec2 b = (t.rg * 2. - 1.) * vS.z;
  n = bump(n, vW, vUV, -b); float tone = mix(1., t.b * 2., vS.w * .85); vec3 al = lin(clamp(vC.rgb, 0., 1.)) * tone; float rough = clamp(vS.x + (.5 - t.a) * .35, .08, 1.), metal = vS.y; float ao = vC.a * mix(1., t.a * .6 + .62, .7);
#ifdef SKIN
  al = mix(al, vec3(.006, .007, .012) + al * .05, vFx.z); rough = mix(rough, .22, vFx.z * .8); metal *= 1. - vFx.z; al = mix(al, vec3(.55, .72, .85), vFx.w * .6);
#endif
  float sss = vL < 1.5 && vL > .5 ? .35 : (vL > 17.5 && vL < 20.5) || vL > 33.5 ? .5 : 0.; float g; float sh = shadowAt(vW, normalize(vN)); vec3 c = surface(al, n, v, vW, rough, metal, ao, sss, sh, g);
#ifdef SKIN
  float away = smoothstep(12., 30., length(uCam - vW)); // the smaller they are on the screen, the more light they carry, so nobody sinks into the ground
  { float nv = clamp(dot(n, v), 0., 1.); vec3 key = mix(uSky, uSunCol, .45) + vec3(.10, .085, .06); c += (key * pow(1. - nv, 2.4) * (.55 + .45 * n.y) * (.5 + .7 * away)) * (al * .7 + .06 + .05 * away) + al * (uSky + uBounce + vec3(.16, .14, .11) * away) * (.22 + .42 * away) * ao; }
#endif
  c = mix(c, al * 2.1, min(vGlow * 1.2, 1.)); float gl = clamp(vGlow * 1.1 + g * .55, 0., 1.);
#ifdef SKIN
  if (vFx.y > 0.) { float e = smoothstep(.12, 0., grain - vFx.y * 1.08); c = mix(c, vFx.z > .5 ? vec3(.0) : vec3(1.6, .7, .22), e * .85); gl = max(gl, e * .5 * (1. - vFx.z)); }
  c = mix(c, c * 1.45 + vec3(.115, .078, .042), vFx.x * .85);
#endif
#ifdef SKIN
  o = vec4(toneMap(mix(fogged(c, vW), c, .35 + .3 * away)), gl);
#else
  o = vec4(toneMap(fogged(c, vW)), gl);
#endif
}`;
export const depthVS = `${HEAD} ${VS_IN} ${PLACE} void main(){ vec3 w, n; place(w, n); gl_Position = uProj * uView * vec4(w, 1); }`;
export const depthFS = `precision mediump float; void main(){}`;

// ---------------------------------------------------------------- the ground: four surfaces that meet along their own relief
export const groundVS = `${HEAD} in vec3 position; in vec3 normal; in vec4 aC, aW; out vec3 vW, vN; out vec4 vC, vB; void main(){ vW = position; vN = normal; vC = aC; vB = aW; gl_Position = uProj * uView * vec4(position, 1); }`;
export const groundFS = `${HEAD} uniform sampler2DArray tM; ${LIGHT} ${BUMP}
in vec3 vW, vN; in vec4 vC, vB; out vec4 o; uniform vec4 uGL, uGS; uniform vec3 uG0, uG1, uG2, uG3; uniform vec4 uRough; uniform float uWetAll, uSpark; uniform vec4 uRingA[4]; uniform vec4 uRingC[4];
vec4 lay(float k, vec2 uv){ return texture(tM, vec3(uv, k)); }
void main(){
  vec3 N = normalize(vN), v = normalize(uCam - vW); vec2 p = vW.xz; vec3 an = abs(N); float big = vn(p * .23) * .6 + vn(p * .61 + 7.) * .4;
  // the same tile seen at two sizes, mixed by a slow noise, so it never repeats to the eye
  vec2 ug = p * uGS.x; vec4 g0 = mix(lay(uGL.x, ug), lay(uGL.x, ug.yx * .43 + .37), smoothstep(.35, .65, big));
  vec2 up = p * uGS.y; vec4 g1 = lay(uGL.y, up);
  bool xf = an.x > an.z; vec2 ur = (an.y > .72 ? p : (xf ? vec2(p.y, vW.y) : vec2(p.x, vW.y))) * uGS.z; vec4 g2 = lay(uGL.z, ur);
  vec2 ue = p * uGS.w; vec4 g3 = lay(uGL.w, ue);
  float w1 = smoothstep(.36, .64, vB.x + (g1.a - .5) * .5 - (g0.a - .5) * .3 + (big - .5) * .1), w2 = smoothstep(.38, .62, vB.y + (g2.a - .5) * .45), w3 = smoothstep(.4, .6, vB.z + (g3.a - .5) * .4 + (big - .5) * .2);
  vec3 a0 = lin(uG0) * g0.b * 2., a1 = lin(uG1) * g1.b * 2., a2 = lin(uG2) * g2.b * 2., a3 = lin(uG3) * g3.b * 2.;
  vec3 al = mix(mix(mix(a0, a1, w1), a2, w2), a3, w3) * (vC.rgb * 2.); vec2 b = mix(mix(mix(g0.rg, g1.rg, w1), g2.rg, w2), g3.rg, w3) * 2. - 1.; float h = mix(mix(mix(g0.a, g1.a, w1), g2.a, w2), g3.a, w3);
  float rough = mix(mix(mix(uRough.x, uRough.y, w1), uRough.z, w2), uRough.w, w3); vec2 uvb = w2 > .5 ? ur : p; float bs = w2 > .5 ? 1.5 : 1.3; vec3 n = bump(N, vW, uvb, -b * bs);
  float wet = clamp(vB.w + uWetAll, 0., 1.); float pud = smoothstep(.52, .3, h + (1. - wet) * .7 + (1. - N.y) * 2.); al *= mix(1., .55, wet); rough = mix(rough, mix(.42, .06, pud), wet); n = normalize(mix(n, N, pud * .92));
  float ao = vC.a * mix(1., h * .6 + .62, .8); float g; vec3 c = surface(al, n, v, vW, rough, 0., ao, w1 + w2 + w3 < .4 ? .3 : 0., shadowAt(vW, N), g);
  c += uSunCol * uSpark * w3 * step(.988, h21(floor(p * 34.))) * pow(max(0., sin(h21(floor(p * 34.) + 3.) * 40. + dot(v, vec3(40)))), 20.) * 2.;
  float gl = g * .5;
  for (int i = 0; i < 4; i++) { vec4 r = uRingA[i]; if (r.w <= 0.) continue; float d = length(p - r.xy); float e = fwidth(d); float line = smoothstep(r.z + e, r.z, d) * smoothstep(r.z - .07 - e * 1.6, r.z - .05 - e * .8, d); float dash = smoothstep(-.1, .1, sin(atan(p.y - r.y, p.x - r.x) * floor(r.z * 7.) + uTime * 1.2)); float inside = smoothstep(r.z, r.z - .3, d) * (.05 + .1 * smoothstep(r.z - 1.2, r.z, d)); float q = max(line * mix(.45, 1., dash), inside) * r.w; c = mix(c, uRingC[i].rgb * 1.15, q); gl = max(gl, line * r.w * .10); }
  o = vec4(toneMap(fogged(c, vW)), gl);
}`;
export const groundDepthVS = `${HEAD} in vec3 position; void main(){ gl_Position = uProj * uView * vec4(position, 1); }`;

// ---------------------------------------------------------------- water. aW: depth, flow x, flow z, foam; falls use their own path
export const waterVS = `${HEAD} in vec3 position; in vec4 aW; in vec2 aUV; out vec3 vW; out vec4 vB; out vec2 vUV; void main(){ vec3 p = position; vB = aW; vUV = aUV; p.y += (sin(p.x * 1.7 + uTime * 1.3) + sin(p.z * 2.1 - uTime * 1.1)) * .012; vW = p; gl_Position = uProj * uView * vec4(p, 1); }`;
export const waterFS = `${HEAD} ${LIGHT} in vec3 vW; in vec4 vB; in vec2 vUV; out vec4 o; uniform vec3 uDeep, uShallow, uFoam; uniform float uRough, uRain, uFall;
float wav(vec2 p){ return vn(p) * .6 + vn(p * 2.3 + 11.) * .3 + vn(p * 5.1 + 3.) * .1; }
void main(){ vec3 v = normalize(uCam - vW);
  if (uFall > .5) { // falling water: ropes of it, tearing as they drop
    float g = sqrt(vUV.y + .12), t = uTime, x = vUV.x + (vn(vec2(vUV.x * 3.1, g * 2.2 - t * 1.5)) - .5) * .16; // sqrt: it gathers speed on the way down
    float big = vn(vec2(x * 4.6 + 3., g * 1.9 - t * 1.9)), rope = vn(vec2(x * 13., g * 2.7 - t * 2.7)), thin = vn(vec2(x * 34. + 7., g * 4.6 - t * 4.3)), hair = vn(vec2(x * 80., g * 8. - t * 7.5)); float f = big * .34 + rope * .32 + thin * .22 + hair * .12, d = vB.w;
    float e = vB.x + (rope - .5) * .34 + (thin - .5) * .16; float edge = smoothstep(.06, .30, e); float white = smoothstep(.34, .66, f + d * .22 + (1. - vB.x) * .06); float fold = .60 + .62 * smoothstep(.25, .75, rope * .6 + big * .4) + (hair - .5) * .24; float sh = shadowAt(vW, vec3(0, 1, 0)); float rim = pow(1. - vB.x, 3.) * .25;
    vec3 lit = uSunCol * sh * .56 + mix(uHorizon, uSky, .5) * .92 + lampAt(vW, vec3(0, 1, 0)); vec3 col = mix(lin(mix(uDeep, uShallow, .35 + f * .7)) * 1.1, lin(uFoam) * (fold + rim), white) * lit; float al = edge * mix(.34 + f * .5, 1., white) * smoothstep(0., .05, vUV.y + .03);
    o = vec4(toneMap(fogged(col, vW)), clamp(al, 0., 1.)); return; }
  vec2 f = vB.yz * 2.; float t = uTime; float p0 = fract(t * .35), p1 = fract(t * .35 + .5); vec2 q = vW.xz; vec2 e = vec2(.06, 0); float mixp = abs(p0 * 2. - 1.);
  #define H(u) mix(wav((u) * 1.7 - f * p0 * 2.6), wav((u) * 1.7 - f * p1 * 2.6 + 5.), mixp)
  float h = H(q), hx = H(q + e.xy), hz = H(q + e.yx); vec3 n = normalize(vec3((h - hx) * uRough, .22, (h - hz) * uRough));
  if (uRain > 0.) { vec2 c = floor(q * 2.4), r = fract(q * 2.4) - .5; float k = h21(c); float ph = fract(t * 1.1 + k); float d = length(r - (vec2(h21(c + 3.), h21(c + 9.)) - .5) * .5); n.xz += normalize(r + 1e-4) * sin((d - ph * .5) * 50.) * smoothstep(.08, 0., abs(d - ph * .5)) * (1. - ph) * uRain * .5; n = normalize(n); }
  float dep = vB.x; float nv = max(dot(n, v), 0.); float fr = .03 + .97 * pow(1. - nv, 5.); vec3 body = mix(lin(uShallow), lin(uDeep), smoothstep(0., 1., dep)); float sh = shadowAt(vW, vec3(0, 1, 0)); vec3 lamp = lampAt(vW, vec3(0, 1, 0)); vec3 c = body * (uSunCol * sh * .7 + mix(uHorizon, uSky, .6) + lamp);
  vec3 r = reflect(-v, n); r.y = abs(r.y); vec3 env = envAt(r, .08); c = mix(c, env + lamp * 1.6 * smoothstep(.35, .8, h), clamp(fr * 1.3, 0., 1.)); vec3 hv = normalize(uSunDir + v); float sp = pow(max(dot(n, hv), 0.), 260.) * 7. * sh; c += uSunCol * sp;
  float sp0 = length(f); vec2 fd = sp0 > .06 ? f / sp0 : vec2(1, 0); vec2 fq = vec2(dot(q, fd) - t * (.35 + sp0 * 1.1), dot(q, vec2(-fd.y, fd.x))); fq.y += (vn(fq * vec2(.7, 1.1) + 4.) - .5) * .5; float fine = vn(fq * vec2(6.5, 26.) + 3.), hair = vn(fq * vec2(15., 60.) + 1.); float strk = vn(fq * vec2(1.5, 7.)) * .42 + vn(fq * vec2(3.4, 15.) + 9.) * .34 + fine * .24; float shore = smoothstep(.2, .02, dep + (h - .5) * .12); float lace = smoothstep(.46, .84, strk + shore * .3 + vB.w * .30 - .04) * (.62 + .5 * fine) * (.72 + .4 * hair); float foam = clamp(max(shore * .8, vB.w) * lace, 0., 1.); c = mix(c, lin(uFoam) * (uSunCol * sh * .75 + mix(uHorizon, uSky, .7) + lamp), foam * .92);
  float al = clamp(.55 + dep * 1.2 + foam + fr, 0., 1.) * smoothstep(-.01, .05, dep + foam * .1); o = vec4(toneMap(fogged(c, vW)), al); }`;

// ---------------------------------------------------------------- sky dome behind the far hills
export const skyVS = `${HEAD} in vec3 position; out vec3 vD; void main(){ vD = position; vec4 p = uProj * vec4(mat3(uView) * position, 1); gl_Position = p.xyww; }`;
export const skyFS = `${HEAD} ${LIGHT} in vec3 vD; out vec4 o; uniform vec3 uSkyTop, uSkyLow; uniform vec4 uSkyK; // clouds, stars, sun disc, cloud speed
float fb(vec2 p){ float a = 0., w = .5; for (int i = 0; i < 5; i++) { a += vn(p) * w; p = p * 2.03 + 7.1; w *= .5; } return a; }
void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c = mix(uSkyLow, uSkyTop, smoothstep(-.06, .55, y)); float s = max(dot(d, uSunDir), 0.); c += uSunCol * (pow(s, 6.) * .12 + pow(s, 40.) * .22 + smoothstep(.9985, .9992, s) * uSkyK.z * 3.); vec2 p = d.xz / (abs(y) + .16); float k = fb(p * .9 + uTime * uSkyK.w); float cl = smoothstep(.48, .8, k) * uSkyK.x * smoothstep(-.05, .12, y); float lit = smoothstep(.75, .4, fb(p * .9 + uSunDir.xz * .22 + uTime * uSkyK.w)); c = mix(c, mix(uFogCol * .8, uSunCol * .55 + uSkyLow * .6, lit), cl); vec2 g = floor(d.xz / (y + .6) * 90.); float st = step(.9965, h21(g)) * uSkyK.y * (.5 + .5 * sin(uTime * 2. + h21(g + 1.) * 40.)) * smoothstep(.05, .3, y) * (1. - cl); c += st; c = mix(c, uFogCol, smoothstep(.1, -.08, y)); o = vec4(toneMap(c), clamp(pow(s, 60.) * .3 + st * .6, 0., 1.)); }`;

// ---------------------------------------------------------------- lamps poured into a small map seen from above; every surface reads it
export const lampVS = `in vec2 position; in vec4 iA, iB; uniform vec4 uLR; out vec2 vQ; out vec4 vCol; void main(){ vQ = position; vCol = vec4(iB.rgb, iA.y); vec2 p = iA.xz + position * iA.w; vec2 q = (p - uLR.xy) / uLR.zw * 2. - 1.; gl_Position = vec4(q, 0, 1); }`;
export const lampFS = `precision highp float; in vec2 vQ; in vec4 vCol; out vec4 o; void main(){ float d = length(vQ); float f = clamp(1. - d, 0., 1.); f = f * f * (1. + 2. * f * f); o = vec4(vCol.rgb * f, vCol.a * step(d, 1.) * f); }`;

// ---------------------------------------------------------------- after the picture: glow, colour, lens
export const quadVS = `in vec2 position; out vec2 vUV; void main(){ vUV = position * .5 + .5; gl_Position = vec4(position, 0, 1); }`;
export const brightFS = `precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec3 c = vec3(0); float w = 0.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1) * 2. - 1.; vec4 s = texture(t, vUV + d * uPx); float l = max(s.r, max(s.g, s.b)); vec3 k = s.rgb * s.rgb * (s.a * 1.25 + smoothstep(.86, 1., l) * .18); c += k; } o = vec4(c * .25, 1); }`;
export const downFS = `precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec3 c = texture(t, vUV).rgb * 4.; c += texture(t, vUV + uPx).rgb + texture(t, vUV - uPx).rgb + texture(t, vUV + vec2(uPx.x, -uPx.y)).rgb + texture(t, vUV + vec2(-uPx.x, uPx.y)).rgb; o = vec4(c / 8., 1); }`;
export const upFS = `precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec2 h = uPx; vec3 c = texture(t, vUV + vec2(-h.x * 2., 0)).rgb + texture(t, vUV + vec2(h.x * 2., 0)).rgb + texture(t, vUV + vec2(0, h.y * 2.)).rgb + texture(t, vUV - vec2(0, h.y * 2.)).rgb; c += (texture(t, vUV + h).rgb + texture(t, vUV - h).rgb + texture(t, vUV + vec2(h.x, -h.y)).rgb + texture(t, vUV + vec2(-h.x, h.y)).rgb) * 2.; o = vec4(c / 12., 1); }`;
export const finalFS = `precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t, tG; uniform vec2 uPx; uniform vec4 uGrade, uLens; uniform vec3 uTintLo, uTintHi, uFlash; uniform float uTime, uAspect;
float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){ vec2 uv = vUV; vec3 c;
  // a little of the lens' softness toward the top and foot of the picture, as when a small thing is photographed close
  float b = smoothstep(uLens.y, 1., abs(uv.y - uLens.z) * 2.) * uLens.x; c = texture(t, uv).rgb;
#ifdef BLUR
  if (b > .02) { vec3 s = c; float w = 1.; for (int i = 0; i < 10; i++) { float a = float(i) * 2.399 + hh(uv * 900.) * .6, r = sqrt(float(i) + .6) * b * 1.6; s += texture(t, uv + vec2(cos(a), sin(a)) * r * uPx * 1.6).rgb; w += 1.; } c = s / w; }
#else
  // smooth the stairs left on hard edges
  vec3 L = vec3(.299, .587, .114); float m = dot(c, L), n1 = dot(texture(t, uv + vec2(-.5, -.5) * uPx).rgb, L), n2 = dot(texture(t, uv + vec2(.5, -.5) * uPx).rgb, L), n3 = dot(texture(t, uv + vec2(-.5, .5) * uPx).rgb, L), n4 = dot(texture(t, uv + vec2(.5, .5) * uPx).rgb, L); float lo = min(m, min(min(n1, n2), min(n3, n4))), hi = max(m, max(max(n1, n2), max(n3, n4))); vec2 d = vec2(-((n1 + n2) - (n3 + n4)), (n1 + n3) - (n2 + n4)); if (hi - lo > .09) { float q = 1. / (min(abs(d.x), abs(d.y)) + .03); d = clamp(d * q, -5., 5.) * uPx; c = .5 * (texture(t, uv + d * -.166).rgb + texture(t, uv + d * .166).rgb); } else c += (m - (n1 + n2 + n3 + n4) * .25) * 1.15; // and bring back what a small picture stretched over a sharp screen would lose
#endif
  vec3 g = texture(tG, uv).rgb; c = 1. - (1. - c) * (1. - clamp(sqrt(max(g, 0.)) * uGrade.w, 0., 1.));
  float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, uGrade.x); c = (c - .5) * uGrade.y + .5 + uGrade.z; c += uTintLo * (1. - l) * (1. - l) + uTintHi * l * l; vec2 q = (uv - .5) * vec2(uAspect * .72, 1.); c *= 1. - uLens.w * smoothstep(.28, .95, dot(q, q) * 1.9); c += uFlash * (1. - l * .3); c += (hh(uv * vec2(917., 631.) + fract(uTime)) - .5) * .018; o = vec4(clamp(c, 0., 1.), 1); }`;

// ---------------------------------------------------------------- sprites: dust, sparks, smoke, leaves, water, ink
export const puffVS = `${HEAD} ${'' /* one quad per puff */} in vec2 position; in vec4 iA, iB, iC; out vec2 vUV; out vec4 vC; flat out vec2 vK; out vec3 vW; void main(){ // iA place+size, iB colour+alpha, iC angle, cell, add, stretch
  float a = iC.x, c = cos(a), s = sin(a); vec2 p = position; vec3 R = vec3(uView[0][0], uView[1][0], uView[2][0]), U = vec3(uView[0][1], uView[1][1], uView[2][1]); p.y *= iC.w; p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * iA.w; vec3 w = iA.xyz + R * p.x + U * p.y; vW = w; float k = iC.y; vUV = (vec2(mod(k, 8.), floor(k / 8.)) + (position * vec2(1, -1) * .485 + .5)) / vec2(8., 4.); vC = iB; vK = vec2(iC.z, k); gl_Position = uProj * uView * vec4(w, 1); gl_Position.z -= .0006 * gl_Position.w; }`;
export const puffFS = `${HEAD} ${LIGHT} uniform sampler2D tP; in vec2 vUV; in vec4 vC; flat in vec2 vK; in vec3 vW; out vec4 o; void main(){ vec4 t = texture(tP, vUV); float a = t.a * vC.a; if (a < .004) discard; vec3 c = lin(vC.rgb) * t.rgb * 1.3; vec3 lit = uSunCol * .52 + mix(uHorizon, uSky, .5) * .8 + lampAt(vW, vec3(0, 1, 0)); c = mix(c * lit, c * 3.2, step(.01, vK.x)); c = toneMap(fogged(c, vW)); o = vec4(c * a, a * (1. - vK.x)); }`;
// ribbons: trails, slashes, lightning, ropes of light
export const ribVS = `${HEAD} in vec3 position; in vec4 aC; in vec2 aUV; out vec4 vC; out vec2 vUV; out vec3 vW; void main(){ vC = aC; vUV = aUV; vW = position; gl_Position = uProj * uView * vec4(position, 1); }`;
export const ribFS = `${HEAD} ${LIGHT} in vec4 vC; in vec2 vUV; in vec3 vW; out vec4 o; void main(){ float e = 1. - abs(vUV.x * 2. - 1.); float k = smoothstep(0., .55, e); float a = vC.a * k; vec3 c = lin(vC.rgb) * mix(1.2, 3.4, smoothstep(.55, 1., e) * vUV.y); c = toneMap(c); o = vec4(c * a, a * (1. - vUV.y)); }`;
// marks on the ground
export const rainVS = `${HEAD} in vec2 position; in vec4 iA; uniform vec4 uRB; out vec2 vUV; out vec3 vW; out float vA; void main(){ // rain that stays put in the world while a square of it follows the camera
  float H = 9., sp = 14. + iA.w * 6., y = H * (1. - fract(iA.z + uTime * sp / H)) - .6; vec3 d = normalize(vec3(.16 + uWind.x * .7, -1., .06)); vec2 q = uRB.xy + (fract(iA.xy - uRB.xy / uRB.z + .5) - .5) * uRB.z; vec3 p = vec3(q.x + d.x * (H - y), y, q.y + d.z * (H - y)), e = uCam - p; float D = length(e); vec3 R = normalize(cross(d, e)); vUV = position; vA = smoothstep(2., 5., D); vW = p + d * position.y * (.26 + .2 * iA.w) + R * position.x * max(.008, D * .00085); gl_Position = uProj * uView * vec4(vW, 1); }`;
export const rainFS = `${HEAD} ${LIGHT} in vec2 vUV; in vec3 vW; in float vA; uniform vec4 uRC; out vec4 o; void main(){ float a = (1. - abs(vUV.x) * abs(vUV.x)) * smoothstep(-1., .5, vUV.y) * smoothstep(1., .8, vUV.y) * uRC.a * vA; if (a < .01) discard; vec3 c = lin(uRC.rgb) * (uSunCol * .3 + mix(uHorizon, uSky, .5) * 1.5 + lampAt(vW, vec3(0, 1, 0)) * 1.4); o = vec4(toneMap(fogged(c, vW)) * a, a * .8); }`;
export const markVS = `${HEAD} in vec2 position; in vec4 iA, iB, iC, iD; out vec2 vUV; out vec4 vC; flat out vec4 vK; out vec3 vW; void main(){ float c = cos(iC.x), s = sin(iC.x); vec2 p = position * iA.w; p = vec2(p.x * c - p.y * s * iC.w, p.x * s + p.y * c * iC.w); vW = iA.xyz + vec3(p.x, .03 + dot(p, iD.xy), p.y); vUV = position; vC = iB; vK = iC; gl_Position = uProj * uView * vec4(vW, 1); gl_Position.z -= .0016 * gl_Position.w; }`;
export const markFS = `${HEAD} ${LIGHT} in vec2 vUV; in vec4 vC; flat in vec4 vK; in vec3 vW; out vec4 o; float rip(vec2 q){ return vn(q * 2.1 + uTime * .16) * .30 + vn(q * 4.7 - uTime * .21) * .11; } vec2 ripple(vec2 q){ const float e = .07; return vec2(rip(q + vec2(e, 0)) - rip(q - vec2(e, 0)), rip(q + vec2(0, e)) - rip(q - vec2(0, e))) / (2. * e) * 1.25; } void main(){ float d = length(vUV), a = 0., wet = 0.; vec3 nI = vec3(0, 1, 0); float k = vK.y; float an = atan(vUV.y, vUV.x);
  if (k < .5) a = smoothstep(1., 0., d) * smoothstep(1., .2, d); // soft shade
  else if (k < 1.5) { float n = vn(vUV * 5. + vK.z) * .5 + vn(vUV * 13.) * .3; a = smoothstep(.95, .2, d + n * .5 - .1); } // scorch, ink, wet
  else if (k < 2.5) { float w = fwidth(d) * 1.5; a = smoothstep(1., 1. - w, d) * smoothstep(.9 - w, .9, d) + smoothstep(.85 + w, .85, d) * smoothstep(.79 - w, .79, d) * smoothstep(.1, .3, sin(an * 18. + uTime * 2.5)) * .8; float f = sqrt(vK.z); a = max(a, step(d, .9) * (.10 + .30 * smoothstep(f * .9 + .01, f * .9 - .02, d) + .35 * smoothstep(.06, 0., abs(d - f * .9)))); } // warning ring, filling up until the blow lands
  else if (k < 3.5) { a = smoothstep(1., .9, d) * smoothstep(.62, .86, d); a *= .75 + .25 * sin(an * 3. + uTime * 4.); } // under a chosen one
  else if (k < 4.5) { float f = fract(d * 1. - vK.z); a = smoothstep(vK.z, vK.z - .05, d) * smoothstep(vK.z - .28, vK.z - .04, d) * (1. - vK.z); } // shock
  else if (k > 5.5) { vec2 r2 = vUV / max(d, 1e-3); float r = .44 + .54 * (vn(r2 * 1.7 + vK.z * 7.) * .6 + vn(r2 * 4.3 + vK.z * 3.) * .4); a = smoothstep(r, r - .07, d); vec2 g = vUV * 3.4 + vK.z, f = fract(g) - .5; float h = h21(floor(g)); a = max(a, smoothstep(.2 * h, .2 * h - .07, length(f)) * step(.6, h) * smoothstep(1., .85, d)); wet = 1.; float cs = cos(vK.x), sn = sin(vK.x); vec2 rq = vec2(r2.x, r2.y * vK.w); nI = normalize(vec3(-ripple(vW.xz) + vec2(rq.x * cs - rq.y * sn, rq.x * sn + rq.y * cs) * smoothstep(.17, .0, r - d) * 1.15, 1.).xzy); } // ink, still wet: a skin that moves, standing up at the rim
  else { vec2 q = abs(vUV); a = smoothstep(1., .92, max(q.x, q.y)) * (smoothstep(.8, .95, max(q.x, q.y)) + .14 + .3 * step(.5, fract((vUV.x * 3. - abs(vUV.y) * 1.2) - uTime * 1.6))); } // lane
  a *= vC.a; if (a < .003) discard; vec3 c = lin(vC.rgb) * mix(uSunCol * shadowAt(vW, vec3(0, 1, 0)) * .6 + mix(uHorizon, uSky, .6) * .8 + lampAt(vW, vec3(0, 1, 0)), vec3(1.35), step(1.5, k) * step(k, 5.5)); if (wet > .5) { vec3 v = normalize(uCam - vW), R = reflect(-v, nI); float sh = shadowAt(vW, vec3(0, 1, 0)), f = .03 + .8 * pow(1. - max(dot(nI, v), 0.), 4.); c = c * .55 + envAt(R, .2) * f * (.45 + .55 * sh) + uSunCol * sh * pow(max(dot(nI, normalize(v + uSunDir)), 0.), 60.) * 1.1 + uSky * pow(max(dot(nI, normalize(v + vec3(-.5, .8, -.6))), 0.), 40.) * .5 + lampAt(vW, nI) * (.03 + f * .5); } o = vec4(toneMap(c) * a, a); }`;

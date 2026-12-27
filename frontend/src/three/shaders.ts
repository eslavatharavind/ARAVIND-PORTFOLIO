export const backdropVertex = /* glsl */ `
void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }`;

/** The page colour with a fine grid of darker dots. Waves cross it, and dots grow near the pointer. */
export const backdropFragment = /* glsl */ `
precision highp float;
uniform vec2 uSize; uniform float uDpr; uniform float uTime; uniform float uScroll; uniform vec2 uPointer; uniform float uPointerOn;
uniform vec3 uColor; uniform vec3 uInk;
void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uDpr;
  vec2 scrolled = px + vec2(0.0, uScroll);
  float gap = 24.0;
  vec2 cell = floor(scrolled / gap), local = (fract(scrolled / gap) - 0.5) * gap;
  vec2 centre = (cell + 0.5) * gap - vec2(0.0, uScroll);
  float wave = sin(cell.x * 0.21 + cell.y * 0.13 - uTime * 0.9) * sin(cell.x * 0.07 - cell.y * 0.19 + uTime * 0.6);
  wave = smoothstep(0.15, 1.0, wave);
  float near = uPointerOn * exp(-pow(distance(centre, uPointer) / 130.0, 2.0));
  float radius = 0.9 + wave * 1.1 + near * 2.6;
  float dot_ = 1.0 - smoothstep(radius - 0.6, radius + 0.6, length(local));
  gl_FragColor = vec4(mix(uColor, uInk, dot_ * (0.07 + wave * 0.13 + near * 0.3)), 1.0);
}`;

export const particleVertex = /* glsl */ `
attribute vec3 aColor; attribute float aSize;
uniform float uPixels; uniform float uSolid; varying vec3 vColor; varying float vFade;
void main() {
  vec4 view = modelViewMatrix * vec4(position, 1.0);
  vec3 origin = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float scale = length(modelMatrix[0].xyz);
  // Nearer particles are larger and brighter; the name stays fully solid
  vFade = mix(clamp(0.62 + (view.z - origin.z) / (6.0 * scale), 0.14, 1.0), 1.0, uSolid);
  vColor = aColor;
  gl_PointSize = aSize * uPixels * scale * (0.55 + 0.75 * vFade) / -view.z;
  gl_Position = projectionMatrix * view;
}`;

export const particleFragment = /* glsl */ `
precision mediump float;
varying vec3 vColor; varying float vFade;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vColor, (1.0 - smoothstep(0.65, 1.0, d)) * vFade);
}`;

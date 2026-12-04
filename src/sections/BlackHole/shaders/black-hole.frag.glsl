precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + vec2(45.32));
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f *= f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += noise(p) * amplitude;
    p = mat2(1.6, -1.2, 1.2, 1.6) * p + vec2(17.1);
    amplitude *= 0.5;
  }
  return sum;
}

vec3 starField(vec2 p) {
  vec3 result = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float scale = 90.0 + float(i) * 95.0;
    vec2 cell = floor(p * scale);
    vec2 local = fract(p * scale) - 0.5;
    float seed = hash21(cell + vec2(float(i) * 71.0));
    vec2 offset = vec2(hash21(cell), hash21(cell + vec2(2.0))) - 0.5;
    float star = 1.0 - smoothstep(0.006, 0.025, length(local - offset * 0.7));
    star *= step(0.989 - float(i) * 0.003, seed);
    vec3 tint = mix(vec3(0.48, 0.65, 0.92), vec3(1.0, 0.76, 0.52), hash21(cell + 4.1));
    result += tint * star * (0.65 + 0.35 * sin(uTime * 0.8 + seed * 28.0));
  }
  return result;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float cinematicOffset = aspect > 1.25 ? 0.2 : 0.0;
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 q = p - vec2(cinematicOffset, 0.025) - uPointer * vec2(0.022, 0.016);
  float radius = length(q);
  float angle = atan(q.y, q.x);

  // A radial lens map bends the background around the dark core.
  vec2 direction = q / max(radius, 0.0001);
  float bend = 0.105 / (radius + 0.075);
  vec2 lensed = q + direction * bend * exp(-radius * 1.8);
  vec3 color = vec3(0.002, 0.005, 0.012);
  color += vec3(0.018, 0.032, 0.058) * fbm(lensed * 3.2 + vec2(uTime * 0.004, 0.0));
  color += starField(lensed + 0.5);

  // Thin, uneven photon ring with a warmer lower edge.
  float ringWarp = sin(angle * 5.0 + uTime * 0.22) * 0.0025
    + sin(angle * 11.0 - uTime * 0.16) * 0.0012;
  float ringRadius = 0.235 + ringWarp;
  float ring = exp(-pow((radius - ringRadius) * 118.0, 2.0));
  float ringHalo = exp(-pow((radius - 0.245) * 23.0, 2.0));
  vec3 ringColor = mix(vec3(1.0, 0.32, 0.075), vec3(1.0, 0.91, 0.68), smoothstep(-0.25, 0.42, q.y));
  float ringPulse = 0.9 + 0.1 * sin(uTime * 1.4 + angle * 3.0);
  color += ringColor * (ring * 1.65 + ringHalo * 0.16) * ringPulse;

  // Edge-on accretion disk: layered orbital filaments, not a single cloud.
  float diskY = q.y * 2.9;
  float diskRadius = length(vec2(q.x, diskY));
  float diskAngle = atan(diskY, q.x);
  float innerEdge = smoothstep(0.265, 0.34, diskRadius);
  float outerEdge = 1.0 - smoothstep(0.88, 1.04, diskRadius);
  float orbit = diskAngle * 3.4 - log(max(diskRadius, 0.001)) * 5.8 - uTime * 0.62;
  vec2 flowUv = vec2(diskAngle * 3.8 + uTime * 0.13, diskRadius * 21.0 - uTime * 0.24);
  float turbulence = fbm(flowUv) * 0.58 + fbm(flowUv * 2.3 + vec2(4.2, -uTime * 0.08)) * 0.27 + fbm(flowUv * 4.1 + vec2(-uTime * 0.19, 8.7)) * 0.15;
  float bands = 0.5 + 0.5 * sin(diskRadius * 58.0 - orbit * 0.62 + turbulence * 5.0);
  float filaments = 0.5 + 0.5 * sin(orbit + turbulence * 5.5 + sin(diskAngle * 4.0 - uTime * 0.3));
  float fineFilaments = pow(max(0.0, 0.5 + 0.5 * sin(orbit * 2.2 + turbulence * 8.0 + diskRadius * 31.0)), 5.0);
  float outerDust = exp(-pow((diskRadius - 0.68 - sin(diskAngle * 3.0 + uTime * 0.08) * 0.035) * 9.0, 2.0)) * (0.35 + turbulence * 0.65);
  float verticalProfile = exp(-abs(q.y) * 8.2);
  float clumps = smoothstep(0.2, 0.82, turbulence + bands * 0.32);
  float diskDensity = innerEdge * outerEdge * verticalProfile
    * (0.12 + 0.43 * bands + 0.28 * filaments + fineFilaments * 0.22) * (0.34 + clumps * 0.78);
  float relativisticBoost = 0.48 + 1.05 * smoothstep(-0.5, 0.52, -q.x);
  float hotSpots = pow(max(0.0, sin(orbit * 1.7 + turbulence * 4.0)), 8.0);
  vec3 plasma = mix(vec3(0.48, 0.035, 0.012), vec3(1.0, 0.68, 0.32), smoothstep(0.25, 0.78, turbulence + bands * 0.3));
  plasma = mix(plasma, vec3(0.58, 0.76, 1.0), smoothstep(0.78, 1.0, turbulence) * 0.28);
  color += plasma * diskDensity * relativisticBoost * (1.55 + hotSpots * 0.7);
  color += mix(vec3(0.16, 0.28, 0.42), vec3(0.78, 0.42, 0.2), smoothstep(0.35, 0.82, turbulence)) * outerDust * verticalProfile * 0.24;
  color += vec3(1.0, 0.27, 0.07) * exp(-pow((diskRadius - 0.34) * 17.0, 2.0)) * verticalProfile * 0.22;

  // Black event horizon occludes the disk and leaves a soft gravitational rim.
  float horizon = 1.0 - smoothstep(0.218, 0.228, radius);
  color *= 1.0 - horizon;
  float innerGlow = exp(-pow((radius - 0.218) * 62.0, 2.0));
  color += ringColor * innerGlow * 0.12;
  color *= 1.0 - smoothstep(0.9, 1.55, length(p));
  color = pow(max(color, vec3(0.0)), vec3(0.92));
  gl_FragColor = vec4(color, 1.0);
}

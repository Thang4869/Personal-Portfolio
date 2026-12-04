precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0)), f.x), f.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    value += noise(p) * amp;
    p = mat2(1.6, -1.2, 1.2, 1.6) * p + 17.17;
    amp *= 0.5;
  }
  return value;
}

vec3 stars(vec2 uv) {
  vec3 result = vec3(0.0);
  for (int layer = 0; layer < 3; layer++) {
    float scale = 82.0 + float(layer) * 74.0;
    vec2 cell = floor(uv * scale);
    vec2 local = fract(uv * scale) - 0.5;
    float seed = hash21(cell + float(layer) * 91.7);
    vec2 offset = vec2(hash21(cell + 2.3), hash21(cell + 7.1)) - 0.5;
    float radius = mix(0.006, 0.018, hash21(cell + 11.0));
    float star = 1.0 - smoothstep(radius * 0.25, radius, length(local - offset * 0.72));
    star *= step(0.986 - float(layer) * 0.004, seed);
    float twinkle = 0.82 + 0.18 * sin(uTime * 0.7 + seed * 30.0);
    vec3 tint = mix(vec3(0.58, 0.68, 0.88), vec3(1.0, 0.88, 0.72), hash21(cell + 19.4));
    result += tint * star * twinkle * (0.45 + float(layer) * 0.22);
  }
  return result;
}

vec3 accretion(vec2 disk, float radius, float angle, float time, float thickness) {
  float inner = smoothstep(0.235, 0.285, radius);
  float outer = 1.0 - smoothstep(0.76, 0.91, radius);
  float spiral = angle * 4.0 - log(max(radius, 0.001)) * 5.2 - time * 0.72;
  vec2 flow = vec2(angle * 3.5 + time * 0.16, radius * 24.0 - time * 0.38);
  float turbulence = fbm(flow) * 0.56
    + fbm(flow * 2.1 + vec2(3.7, -time * 0.12)) * 0.29
    + fbm(flow * 4.0 + vec2(-time * 0.2, 8.1)) * 0.15;
  float turbulentBands = 0.5 + 0.5 * sin(spiral + turbulence * 7.0 + sin(angle * 3.0));
  float fineThreads = pow(max(0.0, 0.5 + 0.5 * sin(spiral * 2.3 + radius * 42.0 + turbulence * 9.0)), 5.0);
  float clumps = smoothstep(0.24, 0.82, turbulence + turbulentBands * 0.25);
  float density = inner * outer * exp(-abs(disk.y) / max(thickness, 0.001));
  density *= (0.12 + turbulentBands * 0.48 + fineThreads * 0.34) * (0.32 + clumps * 0.92);
  float beaming = mix(0.48, 1.55, smoothstep(-0.48, 0.48, -disk.x));
  float hot = pow(max(0.0, sin(spiral * 1.55 + turbulence * 5.0)), 9.0);
  vec3 plasma = mix(vec3(0.34, 0.012, 0.035), vec3(1.0, 0.26, 0.035), smoothstep(0.25, 0.72, turbulence + turbulentBands * 0.25));
  plasma = mix(plasma, vec3(1.0, 0.91, 0.72), smoothstep(0.57, 0.91, turbulentBands + turbulence * 0.35) * 0.88);
  plasma *= beaming * (1.35 + hot * 0.8);
  float purpleRim = exp(-pow((radius - 0.79) * 18.0, 2.0));
  return plasma * density + vec3(0.48, 0.015, 0.42) * purpleRim * density * 0.9;
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 screen = (vUv - 0.5) * vec2(aspect, 1.0);
  float orbitRotation = uPointer.x * 0.62;
  float inclination = 0.32 + (uPointer.y * 0.5 + 0.5) * 0.92;
  float projectedHeight = max(sin(inclination), 0.13);
  float c = cos(orbitRotation);
  float s = sin(orbitRotation);
  vec2 rotated = mat2(c, -s, s, c) * screen;
  vec2 q = rotated - vec2(0.0, 0.015);
  float radius = length(q);
  float angle = atan(q.y, q.x);

  // Background stars are gently lensed around the photon region.
  vec2 rayDirection = q / max(radius, 0.0001);
  float lensStrength = 0.026 / max(radius - 0.12, 0.055);
  vec2 lensedScreen = screen + rayDirection * lensStrength * exp(-radius * 2.8);
  vec3 color = vec3(0.004, 0.003, 0.009);
  color += vec3(0.018, 0.012, 0.026) * fbm(lensedScreen * 3.4 + uTime * 0.006);
  color += stars(lensedScreen + 0.5);

  // Project the physical disk plane into the view: inclination changes its apparent thickness.
  vec2 disk = vec2(q.x, q.y / projectedHeight);
  float diskRadius = length(disk);
  float diskAngle = atan(disk.y, disk.x);
  float diskThickness = mix(0.105, 0.19, projectedHeight);
  color += accretion(disk, diskRadius, diskAngle, uTime, diskThickness);

  // The far side is bent over and under the shadow, producing the two lensed arcs.
  float arcRadius = length(q);
  float arcAngle = atan(q.y, q.x);
  float upperArc = exp(-pow((arcRadius - (0.285 + 0.035 * sin(arcAngle))) * 34.0, 2.0));
  float lowerArc = exp(-pow((arcRadius - (0.302 - 0.026 * sin(arcAngle))) * 31.0, 2.0));
  float arcMask = smoothstep(0.10, 0.72, abs(sin(arcAngle))) * (0.55 + 0.45 * sin(arcAngle * 2.0 + uTime * 0.22));
  vec3 lensHot = mix(vec3(0.95, 0.12, 0.035), vec3(1.0, 0.88, 0.68), 0.72 + 0.18 * sin(arcAngle * 5.0 + uTime));
  color += lensHot * (upperArc * 0.58 + lowerArc * 0.38) * arcMask;

  // A compact, asymmetric photon rim surrounds the true black shadow.
  float rimWarp = sin(angle * 5.0 + uTime * 0.18) * 0.0022 + sin(angle * 9.0 - uTime * 0.13) * 0.001;
  float photonRing = exp(-pow((radius - (0.205 + rimWarp)) * 145.0, 2.0));
  float halo = exp(-pow((radius - 0.218) * 28.0, 2.0));
  vec3 rimColor = mix(vec3(1.0, 0.22, 0.045), vec3(1.0, 0.94, 0.76), smoothstep(-0.42, 0.38, q.y));
  color += rimColor * (photonRing * 1.9 + halo * 0.12);

  float shadow = 1.0 - smoothstep(0.198, 0.207, radius);
  color *= 1.0 - shadow;
  color *= 1.0 - smoothstep(0.95, 1.48, length(screen));
  color = color / (1.0 + color * 0.12);
  color = pow(max(color, vec3(0.0)), vec3(0.88));
  gl_FragColor = vec4(color, 1.0);
}

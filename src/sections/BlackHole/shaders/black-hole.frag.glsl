precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;
varying vec2 vUv;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += vec2(dot(p, p + vec2(45.32)));
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += noise(p) * amplitude;
    p = mat2(1.6, -1.2, 1.2, 1.6) * p + vec2(17.1);
    amplitude *= 0.5;
  }
  return value;
}

vec3 stars(vec2 p) {
  vec3 color = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float scale = 95.0 + float(i) * 85.0;
    vec2 cell = floor(p * scale);
    vec2 f = fract(p * scale) - vec2(0.5);
    float randomValue = hash21(cell + vec2(float(i) * 71.0));
    vec2 offset = vec2(hash21(cell), hash21(cell + vec2(2.0))) - vec2(0.5);
    float distanceToStar = length(f - offset * 0.7);
    float star = (1.0 - smoothstep(0.002, 0.027, distanceToStar))
      * step(0.986 - float(i) * 0.004, randomValue);
    color += mix(
      vec3(0.55, 0.68, 0.9),
      vec3(1.0, 0.73, 0.48),
      hash21(cell + vec2(4.1))
    ) * star * (0.55 + 0.45 * sin(uTime * 0.7 + randomValue * 30.0));
  }
  return color;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  vec2 q = p - vec2(0.0, 0.035) - uPointer * vec2(0.025, 0.018);
  float radius = length(q);
  float angle = atan(q.y, q.x);
  vec2 lens = q + normalize(q + vec2(0.00001))
    * (0.075 / max(radius, 0.075)) * exp(-radius * 2.2);

  float backgroundNoise = fbm(lens * 3.0 + vec2(uTime * 0.006, 0.0));
  vec3 color = vec3(0.006, 0.012, 0.022)
    + vec3(0.025, 0.045, 0.075) * smoothstep(0.42, 0.88, backgroundNoise)
    + stars(lens + vec2(0.5));

  vec3 gold = mix(
    vec3(1.0, 0.42, 0.12),
    vec3(1.0, 0.88, 0.63),
    smoothstep(-0.18, 0.22, q.y)
  );
  float ringPulse = 0.96 + 0.04 * sin(uTime * 1.35 + sin(angle * 3.0) * 0.7);
  color += gold * (
    exp(-pow((radius - 0.255) * 145.0, 2.0)) * 1.9 * ringPulse
    + exp(-pow((radius - 0.27) * 17.0, 2.0)) * 0.22
  );

  float diskY = q.y * 2.65;
  float diskRadius = length(vec2(q.x, diskY));
  float diskAngle = atan(diskY, q.x);
  float orbital = diskAngle * 3.0 - log(max(diskRadius, 0.001)) * 5.2 - uTime * 0.52;
  vec2 flow = vec2(
    diskAngle * 4.2 + uTime * 0.12,
    diskRadius * 18.0 - orbital * 0.2 - uTime * 0.16
  );
  float turbulence = fbm(flow) + 0.16 * fbm(flow * 2.1 + vec2(8.3, -uTime * 0.09));
  float filaments = 0.5 + 0.5 * sin(
    orbital + turbulence * 6.0 + sin(diskAngle * 5.0 - uTime * 0.2) * 0.7
  );
  float innerWake = smoothstep(0.25, 0.34, diskRadius)
    * (1.0 - smoothstep(0.78, 0.98, diskRadius));
  float density = innerWake * (0.18 + 0.82 * turbulence) * (0.28 + 0.72 * filaments);
  float fade = exp(-abs(q.y) * 7.5);
  float disk = density * fade;
  float beam = 0.55 + 0.9 * smoothstep(-0.42, 0.58, q.y);

  vec3 hot = mix(
    vec3(0.78, 0.075, 0.018),
    vec3(1.0, 0.77, 0.36),
    smoothstep(0.3, 0.76, turbulence)
  );
  hot = mix(hot, vec3(0.62, 0.78, 1.0), smoothstep(0.72, 0.98, turbulence) * 0.42);
  float shear = 0.72 + 0.28 * sin(diskAngle * 2.0 - uTime * 0.8 + diskRadius * 9.0);
  color += hot * disk * beam * 1.85 * shear
    + vec3(1.0, 0.36, 0.12) * exp(-pow((diskRadius - 0.34) * 15.0, 2.0)) * fade * 0.35;

  float glow = exp(-pow((radius - 0.218) * 75.0, 2.0));
  float horizon = 1.0 - smoothstep(0.218, 0.226, radius);
  color *= 1.0 - horizon;
  color += gold * glow * (0.18 + 0.035 * sin(uTime * 1.8 + angle * 2.0));
  color *= 1.0 - smoothstep(0.35, 1.45, length(p));
  color = pow(max(color, vec3(0.0)), vec3(0.92));
  gl_FragColor = vec4(color, 1.0);
}

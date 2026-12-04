precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uCameraPosition;
uniform vec3 uCameraRight;
uniform vec3 uCameraUp;
uniform vec3 uCameraForward;
uniform float uTanHalfFov;
varying vec2 vUv;

const float EVENT_HORIZON = 0.58;
const float DISK_INNER = 0.86;
const float DISK_OUTER = 3.25;
const float STEP_SIZE = 0.072;
const int RAY_STEPS = 112;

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
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += noise(p) * amplitude;
    p = mat2(1.62, -1.18, 1.18, 1.62) * p + 13.7;
    amplitude *= 0.5;
  }
  return value;
}

vec3 starfield(vec3 direction) {
  vec2 sky = vec2(atan(direction.x, direction.z) / 6.2831853 + 0.5,
    asin(clamp(direction.y, -1.0, 1.0)) / 3.14159265 + 0.5);
  vec3 result = vec3(0.0);
  for (int layer = 0; layer < 3; layer++) {
    float scale = 260.0 + float(layer) * 190.0;
    vec2 cell = floor(sky * vec2(scale, scale * 0.55));
    vec2 local = fract(sky * vec2(scale, scale * 0.55)) - 0.5;
    float seed = hash21(cell + float(layer) * 73.1);
    vec2 offset = vec2(hash21(cell + 4.7), hash21(cell + 19.2)) - 0.5;
    float size = mix(0.016, 0.052, hash21(cell + 8.4));
    float star = 1.0 - smoothstep(size * 0.18, size, length(local - offset * 0.76));
    star *= step(0.978 - float(layer) * 0.006, seed);
    float twinkle = 0.82 + 0.18 * sin(uTime * (0.6 + seed) + seed * 41.0);
    float starHue = hash21(cell + 29.0);
    vec3 coolStar = mix(vec3(0.42, 0.62, 1.0), vec3(0.68, 0.86, 1.0), starHue);
    vec3 warmStar = mix(vec3(1.0, 0.62, 0.34), vec3(1.0, 0.91, 0.72), starHue);
    vec3 tint = mix(coolStar, warmStar, step(0.68, hash21(cell + 51.0)));
    float halo = exp(-length(local - offset * 0.76) * 28.0) * 0.18;
    result += tint * (star + halo) * twinkle * (0.82 + float(layer) * 0.38);
  }
  float nebula = fbm(sky * vec2(90.0, 48.0));
  float cloud = smoothstep(0.48, 0.82, nebula);
  result += vec3(0.085, 0.018, 0.105) * cloud;
  result += vec3(0.012, 0.045, 0.095) * smoothstep(0.62, 0.9, fbm(sky * vec2(145.0, 82.0) + 17.0));
  return result;
}

vec3 plasmaEmission(vec3 position, vec3 rayDirection, float time) {
  float radius = length(position.xy);
  float angle = atan(position.y, position.x);
  float radial = smoothstep(DISK_INNER, DISK_INNER + 0.16, radius)
    * (1.0 - smoothstep(DISK_OUTER - 0.25, DISK_OUTER, radius));
  float spiral = angle * 5.2 - log(max(radius, 0.001)) * 7.0 - time * 0.82;
  vec2 turbulenceUv = vec2(angle * 5.0 + time * 0.11, radius * 8.5 - time * 0.42);
  float turbulence = fbm(turbulenceUv) * 0.58
    + fbm(turbulenceUv * 2.15 + vec2(7.2, -time * 0.18)) * 0.28
    + fbm(turbulenceUv * 4.1 + vec2(-time * 0.12, 3.4)) * 0.14;
  float filamentWave = 0.5 + 0.5 * sin(spiral + turbulence * 8.5 + sin(angle * 3.0));
  float filaments = smoothstep(0.16, 0.88, filamentWave);
  float knots = pow(max(0.0, sin(spiral * 1.7 + turbulence * 6.0)), 7.0);
  float density = radial * (0.18 + filaments * 0.62 + knots * 0.62) * (0.7 + turbulence * 0.55);
  vec3 tangent = normalize(vec3(-position.y, position.x, 0.0));
  float doppler = 1.0 + 0.68 * dot(tangent, -rayDirection);
  float temperature = smoothstep(0.25, 0.82, filaments * 0.68 + turbulence * 0.42);
  vec3 plasma = mix(vec3(0.48, 0.008, 0.16), vec3(1.0, 0.16, 0.012), temperature);
  plasma = mix(plasma, vec3(1.0, 0.78, 0.48), smoothstep(0.48, 0.82, filaments + knots * 0.3));
  float whiteHot = smoothstep(0.78, 1.08, filaments * 0.72 + knots * 0.52);
  plasma = mix(plasma, vec3(1.0, 0.97, 0.88), whiteHot * 0.78);
  float purple = smoothstep(2.25, 3.18, radius) * (1.0 - smoothstep(3.0, 3.45, radius));
  plasma = mix(plasma, vec3(0.82, 0.018, 0.62), purple * 0.88);
  float innerHeat = exp(-pow((radius - 1.12) * 2.8, 2.0));
  plasma = mix(plasma, vec3(1.0, 0.95, 0.78), innerHeat * 0.42);
  return plasma * density * doppler * 2.15;
}

void main() {
  vec2 screen = (vUv - 0.5) * 2.0;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec3 rayDirection = normalize(uCameraForward
    + uCameraRight * screen.x * aspect * uTanHalfFov
    + uCameraUp * screen.y * uTanHalfFov);
  vec3 position = uCameraPosition;
  vec3 direction = rayDirection;
  vec3 accumulated = vec3(0.0);
  float closestRadius = 100.0;
  float transmittance = 1.0;
  bool captured = false;
  bool diskHit = false;

  // Integrate a bent light path through the Schwarzschild-like gravitational field.
  for (int i = 0; i < RAY_STEPS; i++) {
    float radius = length(position);
    closestRadius = min(closestRadius, radius);
    if (radius < EVENT_HORIZON) {
      captured = true;
      break;
    }
    if (radius > 24.0 && i > 12) break;

    vec3 perpendicular = position - direction * dot(position, direction);
    vec3 acceleration = -1.5 * EVENT_HORIZON * perpendicular / max(radius * radius * radius, 0.035);
    direction = normalize(direction + acceleration * STEP_SIZE);
    vec3 nextPosition = position + direction * STEP_SIZE;

    // The disk is a thin 3D plane. Sampling it along the curved ray creates
    // the upper and lower lensed images when the far side passes behind the hole.
    float slab = exp(-abs(position.z) * 34.0);
    float diskRadius = length(position.xy);
    if (slab > 0.025 && diskRadius > DISK_INNER && diskRadius < DISK_OUTER) {
      vec3 emission = plasmaEmission(position, direction, uTime);
      float stepOpacity = clamp(slab * 0.12, 0.0, 0.25);
      accumulated += emission * transmittance * stepOpacity;
      transmittance *= 1.0 - stepOpacity * 0.72;
      diskHit = true;
    }
    position = nextPosition;
  }

  vec3 background = starfield(direction);
  float lensHalo = exp(-pow((closestRadius - EVENT_HORIZON * 1.52) * 5.8, 2.0));
  vec3 photonGlow = vec3(1.0, 0.48, 0.18) * lensHalo * 0.19;
  vec3 color = captured ? vec3(0.001, 0.001, 0.003) : background * transmittance;
  color += accumulated;
  color += photonGlow * (captured ? 0.0 : 1.0);

  // A faint gravitationally scattered corona remains visible around the shadow.
  float corona = exp(-pow((closestRadius - EVENT_HORIZON * 1.7) * 2.8, 2.0));
  color += vec3(0.42, 0.045, 0.19) * corona * (diskHit ? 0.34 : 0.62);
  color *= vec3(1.08, 1.0, 1.06);
  color = color / (1.0 + color * 0.12);
  color = pow(max(color, vec3(0.0)), vec3(0.78));
  gl_FragColor = vec4(color, 1.0);
}

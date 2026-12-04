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
// Schwarzschild isotropic-coordinate mass parameter: the horizon is at rho = M/2.
const float SCHWARZSCHILD_A = 0.58;
const float DISK_INNER = 0.86;
const float DISK_OUTER = 3.25;
const int RAY_STEPS = 320;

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
  // Advect the plasma texture around the disk, rather than merely pulsing its brightness.
  float orbitalAngle = angle - time * (1.18 / pow(max(radius, 0.9), 1.35));
  float spiral = orbitalAngle * 5.2 - log(max(radius, 0.001)) * 7.0;
  vec2 turbulenceUv = vec2(orbitalAngle * 5.0, radius * 8.5 - time * 0.18);
  float turbulence = fbm(turbulenceUv) * 0.58
    + fbm(turbulenceUv * 2.15 + vec2(7.2, -time * 0.18)) * 0.28
    + fbm(turbulenceUv * 4.1 + vec2(-time * 0.12, 3.4)) * 0.14;
  float filamentWave = 0.5 + 0.5 * sin(spiral + turbulence * 9.5 + sin(orbitalAngle * 3.0));
  float filaments = smoothstep(0.28, 0.78, filamentWave);
  float knots = pow(max(0.0, sin(spiral * 1.7 + turbulence * 6.0)), 7.0);
  float density = radial * (0.24 + filaments * 0.78 + knots * 0.72) * (0.82 + turbulence * 0.62);
  vec3 tangent = normalize(vec3(-position.y, position.x, 0.0));
  float doppler = 1.0 + 0.68 * dot(tangent, -rayDirection);
  float temperature = smoothstep(0.25, 0.82, filaments * 0.68 + turbulence * 0.42);
  vec3 plasma = mix(vec3(0.62, 0.006, 0.24), vec3(1.0, 0.095, 0.004), temperature);
  float hotFilament = smoothstep(0.48, 0.88, filaments + knots * 0.34);
  plasma = mix(plasma, vec3(1.0, 0.42, 0.055), hotFilament * 0.78);
  float whiteHot = smoothstep(0.82, 1.18, filaments * 0.7 + knots * 0.58);
  plasma = mix(plasma, vec3(1.0, 0.94, 0.78), whiteHot * 0.62);
  float purple = smoothstep(1.95, 2.75, radius) * (1.0 - smoothstep(2.85, 3.42, radius));
  plasma = mix(plasma, vec3(0.92, 0.012, 0.72), purple * 0.94);
  float magentaRim = smoothstep(2.72, 3.12, radius) * (1.0 - smoothstep(3.12, 3.42, radius));
  plasma += vec3(0.24, 0.0, 0.18) * magentaRim;
  float innerHeat = exp(-pow((radius - 1.12) * 2.8, 2.0));
  plasma = mix(plasma, vec3(1.0, 0.95, 0.78), innerHeat * 0.42);
  return plasma * density * doppler * 3.15;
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

  // Adaptive integration keeps distant camera views and near-horizon views consistent.
  // Plane-crossing interpolation prevents the thin disk from disappearing between samples.
  for (int i = 0; i < RAY_STEPS; i++) {
    float radius = length(position);
    closestRadius = min(closestRadius, radius);
    if (radius < EVENT_HORIZON) {
      captured = true;
      break;
    }
    if (radius > 24.0 && dot(position, direction) > 0.0) break;

    float stepSize = clamp((radius - EVENT_HORIZON) * 0.035, 0.004, 0.12);
    // Schwarzschild light rays in isotropic coordinates can be integrated as
    // optical-geodesics in the equivalent refractive index n(rho).
    float safeRadius = max(radius, EVENT_HORIZON + 0.008);
    float dLogNdr = -3.0 * SCHWARZSCHILD_A
      / (safeRadius * (safeRadius + SCHWARZSCHILD_A))
      - SCHWARZSCHILD_A
      / (safeRadius * (safeRadius - SCHWARZSCHILD_A));
    vec3 gradLogN = (position / safeRadius) * dLogNdr;
    vec3 acceleration = gradLogN - direction * dot(direction, gradLogN);
    vec3 halfDirection = normalize(direction + acceleration * stepSize * 0.5);
    vec3 midpoint = position + halfDirection * (stepSize * 0.5);
    float midpointRadius = max(length(midpoint), EVENT_HORIZON + 0.008);
    float midpointDLogNdr = -3.0 * SCHWARZSCHILD_A
      / (midpointRadius * (midpointRadius + SCHWARZSCHILD_A))
      - SCHWARZSCHILD_A
      / (midpointRadius * (midpointRadius - SCHWARZSCHILD_A));
    vec3 midpointGradLogN = (midpoint / midpointRadius) * midpointDLogNdr;
    vec3 midpointAcceleration = midpointGradLogN
      - halfDirection * dot(halfDirection, midpointGradLogN);
    vec3 nextDirection = normalize(direction + midpointAcceleration * stepSize);
    vec3 nextPosition = position + normalize(direction + nextDirection) * stepSize;

    // Treat the accretion disk as a finite-thickness, optically thick plasma.
    // Volumetric sampling is essential at edge-on views: a ray can travel along
    // the disk plane without ever crossing z = 0, which a thin-plane test misses.
    vec3 samplePosition = (position + nextPosition) * 0.5;
    float diskRadius = length(samplePosition.xy);
    float diskHeight = 0.018 + diskRadius * 0.018;
    float verticalDensity = exp(-0.5 * pow(samplePosition.z / diskHeight, 2.0));
    float radialDensity = smoothstep(DISK_INNER, DISK_INNER + 0.14, diskRadius)
      * (1.0 - smoothstep(DISK_OUTER - 0.22, DISK_OUTER, diskRadius));
    float diskDensity = verticalDensity * radialDensity;
    if (diskDensity > 0.008 && transmittance > 0.002) {
      vec3 emission = plasmaEmission(samplePosition, nextDirection, uTime);
      float opticalDepth = diskDensity * stepSize / diskHeight * 1.8;
      float stepOpacity = clamp(1.0 - exp(-opticalDepth), 0.0, 0.985);
      accumulated += emission * transmittance * stepOpacity;
      transmittance *= 1.0 - stepOpacity;
      diskHit = true;
    }

    position = nextPosition;
    direction = nextDirection;
  }
  vec3 background = starfield(direction);
  float lensHalo = exp(-pow((closestRadius - EVENT_HORIZON * 1.52) * 5.8, 2.0));
  vec3 photonGlow = vec3(1.0, 0.48, 0.18) * lensHalo * 0.19;
  // Composite in ray order: disk emission encountered before the event horizon
  // remains visible in front of the black shadow. Only the background is hidden
  // when the ray is captured; never discard already accumulated disk light.
  vec3 color = accumulated + (captured ? vec3(0.0) : background * transmittance);
  color += photonGlow * (captured ? 0.0 : 1.0);

  // A faint gravitationally scattered corona remains visible around the shadow.
  float corona = exp(-pow((closestRadius - EVENT_HORIZON * 1.7) * 2.8, 2.0));
  color += vec3(0.58, 0.018, 0.3) * corona * (diskHit ? 0.42 : 0.72) * (captured ? 0.0 : 1.0);
  // Filmic compression preserves the saturated orange and magenta channels.
  color = max(color, vec3(0.0));
  color = color / (vec3(0.72) + color);
  color = pow(color, vec3(0.72));
  color = clamp(color * vec3(1.08, 0.94, 1.12), 0.0, 1.0);
  gl_FragColor = vec4(color, 1.0);
}

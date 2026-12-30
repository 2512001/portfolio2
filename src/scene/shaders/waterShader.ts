import * as THREE from 'three';

export function createWaterShaderMaterial(isUltra = false): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(-0.34, 0.24, -0.91).normalize() },
      uSunColor: { value: new THREE.Color('#ffd37d') },
      uShallowColor: { value: new THREE.Color('#27c9be') },
      uDeepColor: { value: new THREE.Color('#0c546e') },
      uSkyReflect: { value: new THREE.Color('#5a98b8') },
      uFoamColor: { value: new THREE.Color('#eefcff') },
      uDetail: { value: isUltra ? 1.5 : 1.0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying float vWave;

      void main() {
        vUv = uv;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float w1 = sin(worldPos.x * 0.65 + uTime * 1.45) * 0.055;
        float w2 = cos(worldPos.z * 0.55 - uTime * 1.85) * 0.045;
        float w3 = sin((worldPos.x + worldPos.z) * 1.2 + uTime * 2.1) * 0.025;
        float wave = w1 + w2 + w3;
        worldPos.y += wave;
        vWave = wave;
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uShallowColor;
      uniform vec3 uDeepColor;
      uniform vec3 uSkyReflect;
      uniform vec3 uFoamColor;
      uniform float uDetail;

      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying float vWave;

      // Crisp procedural ripple normal matching voxel aesthetic yet shimmering realistically
      float ripple(vec2 p) {
        vec2 q = p;
        float a = sin(q.x * 2.2 + uTime * 1.8) * cos(q.y * 1.9 - uTime * 1.5);
        float b = sin((q.x * 1.3 - q.y * 2.4) + uTime * 2.3) * 0.5;
        float c = cos((q.x * 3.1 + q.y * 2.8) - uTime * 2.9 * uDetail) * 0.25;
        return a + b + c;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float eps = 0.08;
        float hL = ripple(p + vec2(-eps, 0.0));
        float hR = ripple(p + vec2(eps, 0.0));
        float hD = ripple(p + vec2(0.0, -eps));
        float hU = ripple(p + vec2(0.0, eps));
        vec3 N = normalize(vec3((hL - hR) * 1.35, 1.0, (hD - hU) * 1.35));

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

        // Voxel-styled caustics pattern on shallow turquoise water
        float caustic = sin(p.x * 1.9 + uTime * 1.6) * sin(p.y * 2.1 - uTime * 1.2);
        caustic = smoothstep(0.32, 0.92, caustic);

        // Shallow turquoise near banks (UV x near 0/1) & deeper cerulean in center channel
        float edgeDist = min(vUv.x, 1.0 - vUv.x);
        float depthFactor = smoothstep(0.04, 0.36, edgeDist);
        vec3 waterColor = mix(uShallowColor, uDeepColor, depthFactor);
        waterColor += vec3(0.06, 0.22, 0.21) * caustic * 0.55;

        // Golden-hour warm reflection from sun direction + sky Fresnel
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 42.0);
        float warmGlow = pow(max(dot(N, uSunDir), 0.0), 4.0) * 0.22;

        waterColor = mix(waterColor, mix(uSkyReflect, uSunColor, 0.42), fresnel * 0.55);
        waterColor += uSunColor * (spec * 1.15 + warmGlow);

        // Animated shoreline foam along river edges
        float shoreNoise = ripple(p * 1.45) * 0.025;
        float foamEdge = 1.0 - smoothstep(0.01, 0.085 + shoreNoise, edgeDist);

        // Extra splash foam right beneath the waterwheel on the right bank
        float wheelDist = length(vWorldPos.xz - vec2(12.2, 5.2));
        float wheelFoam = (1.0 - smoothstep(1.0, 3.8, wheelDist)) * (0.55 + 0.45 * sin(wheelDist * 6.0 - uTime * 5.0));

        float totalFoam = clamp(foamEdge * 0.78 + wheelFoam * 0.85, 0.0, 1.0);
        vec3 finalColor = mix(waterColor, uFoamColor, totalFoam);

        // Slight transparency so submerged pebble riverbed shines through
        float alpha = mix(0.68, 0.92, clamp(depthFactor * 0.7 + totalFoam * 0.6, 0.0, 1.0));
        gl_FragColor = vec4(finalColor, alpha);
      }
    `,
  });
}

export function createWaterfallMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        float flow = vUv.y * 4.5 + uTime * 3.8;
        float streak1 = sin(vUv.x * 26.0 + sin(flow * 1.3) * 0.8);
        float streak2 = sin(vUv.x * 48.0 - flow * 0.5);
        float foam = smoothstep(0.15, 0.9, streak1 * 0.6 + streak2 * 0.4);
        float topEdge = smoothstep(1.0, 0.86, vUv.y);
        float bottomSplash = 1.0 - smoothstep(0.0, 0.24, vUv.y);

        vec3 base = mix(vec3(0.22, 0.72, 0.82), vec3(0.88, 0.98, 1.0), foam * 0.75 + bottomSplash * 0.65);
        float alpha = clamp(0.65 + foam * 0.28 + bottomSplash * 0.25, 0.0, 0.96) * (0.45 + 0.55 * topEdge);
        gl_FragColor = vec4(base, alpha);
      }
    `,
  });
}

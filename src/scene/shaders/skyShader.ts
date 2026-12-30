import * as THREE from 'three';

export function createSkyDomeMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: new THREE.Vector3(-0.34, 0.16, -0.92).normalize() },
      uZenithColor: { value: new THREE.Color('#214473') },
      uMidColor: { value: new THREE.Color('#6f8eb0') },
      uHorizonColor: { value: new THREE.Color('#f7b56a') },
      uSunColor: { value: new THREE.Color('#fff2be') },
      uGlowColor: { value: new THREE.Color('#ff9d42') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      uniform vec3 uZenithColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uGlowColor;
      varying vec3 vWorldDir;

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, -0.1, 1.0);

        // Rich golden-hour horizon fading through dusty lavender-blue into deep twilight cerulean
        vec3 sky = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.34, h));
        sky = mix(sky, uZenithColor, smoothstep(0.28, 0.85, h));

        // Sun disc & golden atmospheric halo
        float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
        float haloWide = pow(sunAmt, 5.0) * 0.55;
        float haloTight = pow(sunAmt, 36.0) * 0.85;
        float disc = smoothstep(0.9965, 0.9988, sunAmt);

        sky += uGlowColor * haloWide;
        sky += uSunColor * haloTight;
        sky = mix(sky, vec3(1.0, 0.98, 0.88), disc);

        // Lower horizon warm haze beneath ground line
        if (dir.y < 0.0) {
          sky = mix(uHorizonColor * 0.72, vec3(0.14, 0.22, 0.28), smoothstep(0.0, -0.25, dir.y));
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
}

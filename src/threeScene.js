import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { CONFIG } from "./config";
export function initThree() {
    const isLowEnd = window.innerWidth < 900;
    const isHome = document.body.classList.contains("home");

    // ================= SCENE =================
    const scene = new THREE.Scene();

    const fogColor = 0x05060c;
    scene.background = new THREE.Color(fogColor);
    scene.fog = new THREE.Fog(fogColor, 40, 200);

    // ================= CAMERA =================
    const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    camera.position.z = 30;

    // ================= RENDERER =================
    const renderer = new THREE.WebGLRenderer({
        canvas: document.querySelector("#webgl"),
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.2));

    // ================= LIGHT =================
    const ambient = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambient);

    const point = new THREE.PointLight(0x6f86ff, 5);
    point.position.set(20, 20, 20);
    scene.add(point);

    // ================= GEOMETRY =================
    const geometry = new THREE.IcosahedronGeometry(10, 5);

    const material = new THREE.ShaderMaterial({
        uniforms: {
            uTime: { value: 0 },
            uColor: { value: new THREE.Color(0x6f86ff) }
        },

        vertexShader: `
      uniform float uTime;
      varying vec3 vNormal;

      void main() {
        vNormal = normal;

        float wave = sin(position.y * 4.0 + uTime * 3.0) * 0.5;
        vec3 newPosition = position + normal * wave;

        gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
      }
    `,

        fragmentShader: `
      uniform vec3 uColor;
      varying vec3 vNormal;

      void main() {
        float glow = pow(1.0 - dot(vNormal, vec3(0.0,0.0,1.0)), 3.0);
        vec3 finalColor = uColor + uColor * glow;
        gl_FragColor = vec4(finalColor, 1.0);
      }
    `
    });

    const mesh = new THREE.Mesh(geometry, material);

    if (!isHome) {
        mesh.position.z = -80;  // << AICI e cheia
    }

    scene.add(mesh);

    // ================= PARTICLES =================
    const particlesGeometry = new THREE.BufferGeometry();
    const count = 9000;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 1000;
    }

    particlesGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.5,
        color: 0x8aa0ff,
        transparent: true,
        opacity: 0.12,
        depthWrite: false
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // ================= BLOOM =================
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));

    const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        1.4,
        0.5,
        0.2
    );

    composer.addPass(bloomPass);

    // ================= ANIMATION =================
    function animate() {
        requestAnimationFrame(animate);

        material.uniforms.uTime.value += 0.02;

        mesh.rotation.y += 0.002;
        mesh.rotation.x += 0.001;

        particles.rotation.y += 0.0005;

        composer.render();
    }

    animate();

    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        composer.setSize(window.innerWidth, window.innerHeight);
    });

    return { camera, mesh };
}
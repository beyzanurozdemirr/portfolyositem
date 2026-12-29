// Sayfanın arkasındaki 3D evren (Three.js). Sayfa kaydırıldıkça kamera içinde ilerler:
//   portal (karşılama) → ışık tüneli (projeler) → sinir ağı (yetenekler) → gezegen (hakkımda, iletişim)
// Telefonda daha az nesne çizilir ve ışık parlaması (bloom) kapanır.
// BAÜN Game Jam platformundaki sahneden uyarlandı.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const BACKGROUND = '#070514';
const VIOLET = new THREE.Color('#7b4dff');
const BLUE = new THREE.Color('#2f7bff');
const CYAN = new THREE.Color('#4cc2ff');
const PATH_LENGTH = 168; // kamera z=12'den z=-156'ya gider

const between = (min, max) => min + Math.random() * (max - min);

export function createUniverse(canvas, { lite, still }) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1.25 : 1.5));
    // Parlama katmanı zemini açtığı için güçlü cihazlarda daha koyu başlanır
    renderer.setClearColor(lite ? BACKGROUND : '#010103');
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(BACKGROUND, 0.02);
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 260);

    const disposables = [];
    const track = (item) => {
        disposables.push(item);
        return item;
    };
    const spinners = [];
    const spin = (obj, x, y, z, bob = 0) => spinners.push({ obj, x, y, z, bob, baseY: obj.position.y });
    const uTime = { value: 0 };
    const uPortal = { value: 1 }; // kamera portaldan geçerken girdap söner

    // Işıklar
    scene.add(new THREE.AmbientLight('#5a4a9a', 0.55));
    const key = new THREE.PointLight(VIOLET, 140, 60, 1.6);
    key.position.set(-4, 4, 2);
    const rim = new THREE.PointLight(BLUE, 160, 70, 1.6);
    rim.position.set(6, -2, -8);
    const travel = new THREE.PointLight(CYAN, 90, 40, 1.8); // kamerayla birlikte ilerler
    scene.add(key, rim, travel);

    // Yıldızlar
    {
        const count = lite ? 700 : 1800;
        const position = new Float32Array(count * 3);
        const color = new Float32Array(count * 3);
        const white = new THREE.Color('#ffffff');
        const c = new THREE.Color();
        for (let i = 0; i < count; i += 1) {
            position.set([between(-70, 70), between(-45, 45), between(-230, 30)], i * 3);
            c.copy(Math.random() < 0.5 ? VIOLET : CYAN).lerp(white, between(0.4, 1));
            color.set([c.r, c.g, c.b], i * 3);
        }
        const geometry = track(new THREE.BufferGeometry());
        geometry.setAttribute('position', new THREE.BufferAttribute(position, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
        const material = track(new THREE.PointsMaterial({
            size: 0.14, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false,
            blending: THREE.AdditiveBlending,
        }));
        scene.add(new THREE.Points(geometry, material));
    }

    // Portal
    const portal = new THREE.Group();
    portal.position.set(0, 0.6, -7);
    scene.add(portal);
    {
        const ring = new THREE.Mesh(
            track(new THREE.TorusGeometry(5.2, 0.1, 20, 160)),
            track(new THREE.MeshStandardMaterial({
                color: '#1b1240', metalness: 0.85, roughness: 0.25, emissive: VIOLET, emissiveIntensity: 1.5,
            })),
        );
        const outer = new THREE.Mesh(
            track(new THREE.TorusGeometry(6.1, 0.035, 12, 160)),
            track(new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.7 })),
        );
        const swirl = track(new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            uniforms: { uTime, uPortal, uA: { value: VIOLET }, uB: { value: BLUE } },
            vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
            fragmentShader: `
              varying vec2 vUv; uniform float uTime; uniform float uPortal; uniform vec3 uA; uniform vec3 uB;
              float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
              float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
                return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
              void main(){
                vec2 p = vUv - 0.5; float r = length(p) * 2.0; float a = atan(p.y, p.x);
                float s = a + 3.5 * (1.0 - r) + uTime * 0.25;
                float n = noise(vec2(cos(s), sin(s)) * 2.5 + r * 4.0 - uTime * 0.15);
                float bands = 0.5 + 0.5 * sin(s * 3.0 + n * 4.0);
                float alpha = smoothstep(1.0, 0.6, r) * (0.08 + 0.3 * n * bands);
                gl_FragColor = vec4(mix(uA, uB, bands) * (0.5 + n * 0.6), alpha * uPortal);
              }`,
        }));
        const disk = new THREE.Mesh(track(new THREE.CircleGeometry(5.1, 96)), swirl);
        disk.position.z = -0.05;
        portal.add(ring, outer, disk);
        spin(outer, 0, 0, 0.12);
    }

    // Yüzen geometrik şekiller
    const lineMaterial = (color, opacity = 0.85) =>
        track(new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
    const addShape = (rawGeometry, position, scale, color) => {
        const geometry = track(rawGeometry);
        const group = new THREE.Group();
        group.add(
            new THREE.Mesh(geometry, track(new THREE.MeshStandardMaterial({
                color: '#241a52', metalness: 0.7, roughness: 0.28, emissive: color, emissiveIntensity: 0.25, flatShading: true,
            }))),
            new THREE.LineSegments(track(new THREE.EdgesGeometry(geometry, 1)), lineMaterial(color)),
        );
        group.position.set(...position);
        group.scale.setScalar(scale);
        group.rotation.set(between(0, 3), between(0, 3), 0);
        scene.add(group);
        spin(group, between(0.08, 0.2), between(0.12, 0.3), 0, 0.35);
    };
    addShape(new THREE.IcosahedronGeometry(1, 0), [-9, 3.4, -6], 1.2, VIOLET);
    addShape(new THREE.OctahedronGeometry(1, 0), [9.4, -2.8, -9], 1.1, BLUE);
    if (!lite) addShape(new THREE.TetrahedronGeometry(1, 0), [10, 5, -22], 1.2, CYAN);

    // Işık tüneli
    for (let i = 0; i < (lite ? 6 : 10); i += 1) {
        const ring = new THREE.Mesh(
            track(new THREE.TorusGeometry(9.5 - (i % 3) * 0.4, 0.03, 8, 120)),
            track(new THREE.MeshBasicMaterial({ color: i % 2 ? BLUE : VIOLET, transparent: true, opacity: 0.35 })),
        );
        ring.position.z = -26 - i * 5.4;
        scene.add(ring);
    }

    // Sinir ağı: katmanlar hâlinde düğümler, komşu katmanlara bağlanır
    {
        const network = new THREE.Group();
        const layers = Array.from({ length: lite ? 5 : 8 }, (_, layer) =>
            Array.from({ length: lite ? 7 : 10 }, (_unused, i, count = lite ? 7 : 10) => {
                const angle = (i / count) * Math.PI * 2 + layer * 0.35;
                const radius = between(5.5, 10);
                return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.75, -88 - layer * (lite ? 9 : 5.6));
            }));
        const nodes = layers.flat();
        const mesh = new THREE.InstancedMesh(
            track(new THREE.IcosahedronGeometry(0.16, 1)), track(new THREE.MeshBasicMaterial()), nodes.length,
        );
        const matrix = new THREE.Matrix4();
        nodes.forEach((point, i) => {
            mesh.setMatrixAt(i, matrix.setPosition(point));
            mesh.setColorAt(i, [VIOLET, CYAN, BLUE][i % 3]);
        });
        track(mesh);
        const links = [];
        layers.slice(1).forEach((layer, l) => layer.forEach((point) => {
            [...layers[l]].sort((a, b) => a.distanceTo(point) - b.distanceTo(point)).slice(0, 2)
                .forEach((near) => links.push(near, point));
        }));
        network.add(mesh, new THREE.LineSegments(
            track(new THREE.BufferGeometry().setFromPoints(links)), lineMaterial(VIOLET, 0.45),
        ));
        scene.add(network);
        spin(network, 0, 0, 0.03);
    }

    // Halkalı gezegen
    {
        const planet = new THREE.Group();
        planet.position.set(2.5, -1, -172);
        planet.add(new THREE.Mesh(
            track(new THREE.SphereGeometry(5.5, 64, 48)),
            track(new THREE.MeshStandardMaterial({ color: '#0d0a2a', roughness: 0.6, emissive: '#2a1470', emissiveIntensity: 0.45 })),
        ));
        // Kenarlarda parlayan ince atmosfer
        planet.add(new THREE.Mesh(
            track(new THREE.SphereGeometry(6.1, 64, 48)),
            track(new THREE.ShaderMaterial({
                transparent: true,
                depthWrite: false,
                side: THREE.BackSide,
                blending: THREE.AdditiveBlending,
                uniforms: { uA: { value: VIOLET }, uB: { value: BLUE } },
                vertexShader: 'varying vec3 vN; varying vec3 vV; varying float vD; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vD = -mv.z; vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
                fragmentShader: 'varying vec3 vN; varying vec3 vV; varying float vD; uniform vec3 uA; uniform vec3 uB; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.4); gl_FragColor = vec4(mix(uA, uB, f), f * 0.5 * smoothstep(60.0, 25.0, vD)); }',
            })),
        ));
        [[9, 0.05, CYAN, 2.4], [11, 0.03, VIOLET, 2.2]].forEach(([radius, tube, color, tilt]) => {
            const ring = new THREE.Mesh(
                track(new THREE.TorusGeometry(radius, tube, 8, 180)),
                track(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.75 })),
            );
            ring.rotation.x = Math.PI / tilt;
            planet.add(ring);
        });
        scene.add(planet);
        spin(planet, 0, 0.08, 0);
    }

    // Işık parlaması, yalnızca güçlü cihazlarda
    let composer = null;
    if (!lite) {
        composer = new EffectComposer(renderer);
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(track(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 0.2)));
        composer.addPass(track(new OutputPass()));
    }

    const pointer = new THREE.Vector2();
    const look = new THREE.Vector2();
    let progress = 0;
    let smooth = 0;
    let last = performance.now();

    const frame = (now = performance.now()) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        smooth = still ? progress : smooth + (progress - smooth) * Math.min(1, dt * 4);
        look.lerp(pointer, Math.min(1, dt * 3));

        const z = 12 - smooth * PATH_LENGTH;
        const swayX = Math.sin(smooth * Math.PI * 3) * 1.2;
        const swayY = Math.sin(smooth * Math.PI * 2) * 0.7;
        camera.position.set(swayX + look.x * 0.8, swayY + look.y * 0.5, z);
        camera.lookAt(swayX * 0.4 + look.x * 1.8, swayY * 0.5 + look.y, z - 12);
        uPortal.value = THREE.MathUtils.smoothstep(z, -4, 8);
        travel.position.set(0, 1.5, z - 6);

        uTime.value += dt;
        spinners.forEach(({ obj, x, y, z: turn, bob, baseY }) => {
            obj.rotation.x += x * dt;
            obj.rotation.y += y * dt;
            obj.rotation.z += turn * dt;
            if (bob) obj.position.y = baseY + Math.sin(uTime.value * 0.8 + baseY) * bob;
        });
        portal.rotation.set(-look.y * 0.12, look.x * 0.2, 0);

        if (composer) composer.render();
        else renderer.render(scene, camera);
    };

    let raf = 0;
    const loop = (now) => {
        frame(now);
        raf = requestAnimationFrame(loop);
    };
    const stop = () => {
        cancelAnimationFrame(raf);
        raf = 0;
    };
    const start = () => {
        if (raf || still) return;
        last = performance.now();
        raf = requestAnimationFrame(loop);
    };

    const resize = () => {
        const { innerWidth: w, innerHeight: h } = window;
        renderer.setSize(w, h, false);
        composer?.setSize(w, h);
        camera.aspect = w / h;
        camera.fov = w / h < 0.8 ? 82 : 60; // dar ekranda portal kadrajda kalsın
        camera.updateProjectionMatrix();
        if (still) frame();
    };
    resize();
    start();

    return {
        setProgress(value) {
            progress = Math.max(0, Math.min(1, value));
            if (still) frame();
        },
        setPointer: (x, y) => pointer.set(x, y),
        resize,
        start,
        stop,
        dispose() {
            stop();
            composer?.dispose();
            disposables.forEach((item) => item.dispose());
            renderer.dispose();
        },
    };
}

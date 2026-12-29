// Sayfanın arkasındaki 3D sahne: tek bir blok bulutu, kaydırdıkça bölümden bölüme biçim değiştirir.
// "Ham veri biçim kazanıyor": yükleme sırasında dağınık olan bloklar açılışta veri küresine toplanır.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { buildShapes } from './shapes';

const BACKGROUND = '#111116';

// Bölümlere göre yerleşim: konum, eğim, ölçek, salınım (yavaş dönüş) ve parlaklık. "narrow": telefon ve tablet.
const STAGES = {
    home: { at: [2.75, 0, 0], tilt: [0.25, 0, -0.2], scale: 1, sway: 1.5, light: 1, narrow: { at: [0, 1.75, -4], light: 0.75 } },
    about: { at: [0, 0, -3.5], tilt: [0, -0.3, 0], scale: 1, sway: 0.12, light: 0.42, narrow: { light: 0.3 } },
    skills: { at: [0, 0, -5], tilt: [0.15, 0.75, 0], scale: 1, sway: 0.3, light: 0.5, narrow: { light: 0.32 } },
    projects: { at: [0, -2.7, 0], tilt: [0.12, 0, 0], scale: 1, sway: 0.08, light: 1, narrow: { at: [0, -2.4, -1], light: 0.8 } },
    timeline: { at: [0, 0, -3], tilt: [0, 0, 0.12], scale: 1, sway: 2.4, light: 0.6, narrow: { at: [1.2, 0, -5], light: 0.35 } },
    contact: { at: [2.4, 0.2, -2], tilt: [0, -0.45, 0], scale: 1, sway: 0.25, light: 0.85, narrow: { at: [0, 1.5, -6], light: 0.5 } },
};

const lerp = THREE.MathUtils.lerp;
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export function createScene(canvas, { lite, still }) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, lite ? 1.25 : 1.5));

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(BACKGROUND);
    scene.fog = new THREE.Fog(BACKGROUND, 8, 21);
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);

    // Metal yüzeylere yansıyan ortam ve mor-mavi ışıklar
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.42;
    pmrem.dispose();
    const key = new THREE.PointLight('#a48cff', 120, 0, 1.9);
    key.position.set(-3.5, 4, 5);
    const rim = new THREE.PointLight('#8a7dff', 62, 0, 1.9);
    rim.position.set(6, -3, -2);
    const pointerLight = new THREE.PointLight('#cbbaff', 26, 7, 1.6);
    scene.add(key, rim, pointerLight);

    // Bloklar
    const count = lite ? 560 : 1500;
    const shapes = buildShapes(count);
    const geometry = new RoundedBoxGeometry(1, 1, 1, lite ? 1 : 2, 0.12);
    const material = new THREE.MeshStandardMaterial({ metalness: 0.55, roughness: 0.3 });
    const blocks = new THREE.InstancedMesh(geometry, material, count);
    blocks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    blocks.frustumCulled = false;
    const group = new THREE.Group();
    group.add(blocks);
    scene.add(group);

    const palette = {
        graphite: new THREE.Color('#3a3750'), violet: new THREE.Color('#7656e8'),
        lavender: new THREE.Color('#a78bfa').multiplyScalar(1.25), blue: new THREE.Color('#5b7cff'),
    };
    const phase = new Float32Array(count);
    const drift = new Float32Array(count * 3);
    const push = new Float32Array(count); // imlecin blokları itme miktarı, yumuşatılmış
    for (let i = 0; i < count; i += 1) {
        const height = shapes.home.s[i * 3 + 1]; // yüksek sütunlar parlak, alçaklar grafit
        const tone = height > 0.75 ? 'lavender' : height > 0.42 ? 'violet' : i % 13 === 0 ? 'blue' : 'graphite';
        blocks.setColorAt(i, palette[tone]);
        phase[i] = Math.random();
        for (let k = 0; k < 3; k += 1) drift[i * 3 + k] = (Math.random() - 0.5) * 2.4;
    }

    // Havada asılı toz
    const dustPositions = new Float32Array((lite ? 120 : 320) * 3).map((_, i) => (Math.random() - 0.5) * [22, 13, 14][i % 3]);
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMaterial = new THREE.PointsMaterial({ color: '#a78bfa', size: 0.028, transparent: true, opacity: 0.6, depthWrite: false });
    const dust = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dust);

    let composer = null;
    if (!lite) {
        composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
        composer.addPass(new RenderPass(scene, camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.16, 0.45, 0.85));
        composer.addPass(new OutputPass());
    }

    const state = { from: 'home', to: 'home', t: 0, smooth: 0, index: 0, intro: still ? 1 : 0, time: 0 };
    const order = Object.keys(STAGES);
    const pointer = new THREE.Vector2(9, 9);
    const center = new THREE.Vector2();
    const look = new THREE.Vector2();
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const hit = new THREE.Vector3(99, 99, 0);
    const localHit = new THREE.Vector3();
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const rotationTo = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const matrix = new THREE.Matrix4();
    let narrow = false;

    const stage = (name, key) => (narrow && STAGES[name].narrow[key]) || STAGES[name][key];

    const writeBlocks = (from, to, t, dt) => {
        const reach = 1.25;
        const settled = t <= 0 || t >= 1;
        for (let i = 0; i < count; i += 1) {
            const a = i * 3;
            const b = i * 4;
            const e = settled ? clamp01(t) : easeInOut(clamp01(t * 1.6 - phase[i] * 0.6));
            const arc = Math.sin(Math.PI * e);
            position.set(
                lerp(from.p[a], to.p[a], e) + drift[a] * arc,
                lerp(from.p[a + 1], to.p[a + 1], e) + drift[a + 1] * arc,
                lerp(from.p[a + 2], to.p[a + 2], e) + drift[a + 2] * arc,
            );
            rotation.fromArray(from.q, b);
            if (e > 0) rotation.slerp(rotationTo.fromArray(to.q, b), e);
            const breathe = 1 + 0.16 * Math.sin(state.time * 1.3 + phase[i] * 6.283);
            scale.set(
                lerp(from.s[a], to.s[a], e),
                lerp(from.s[a + 1], to.s[a + 1], e) * breathe,
                lerp(from.s[a + 2], to.s[a + 2], e),
            );

            // İmlece yakın bloklar dışarı kaçar
            const distance = position.distanceTo(localHit);
            push[i] += ((distance < reach ? 1 - distance / reach : 0) - push[i]) * Math.min(1, dt * 7);
            if (push[i] > 0.002) {
                const away = (push[i] * 0.75) / (distance + 0.001);
                position.x += (position.x - localHit.x) * away;
                position.y += (position.y - localHit.y) * away;
                position.z += (position.z - localHit.z) * away + push[i] * 0.35;
            }
            blocks.setMatrixAt(i, matrix.compose(position, rotation, scale));
        }
        blocks.instanceMatrix.needsUpdate = true;
    };

    const frame = (dt) => {
        state.time += dt;
        if (state.intro < 1) state.intro = Math.min(1, state.intro + dt / 2.4);
        // Hedef bölüme yumuşak yaklaşma: hızlı kaydırmada da ara biçimler atlanmaz
        const goal = order.indexOf(state.from) + state.t;
        state.index = still ? goal : lerp(state.index, goal, Math.min(1, dt * 6));
        const base = THREE.MathUtils.clamp(Math.floor(state.index + 1e-4), 0, order.length - 1);
        const from = order[base];
        const to = order[Math.min(order.length - 1, base + 1)];
        const t = clamp01(state.index - base);
        const e = easeInOut(t);

        look.lerp(pointer.x > 2 ? center : pointer, Math.min(1, dt * 3));
        const mix = (key, k) => lerp(stage(from, key)[k], stage(to, key)[k], e);
        const swing = Math.sin(state.time * 0.16);
        group.position.set(mix('at', 0), mix('at', 1), mix('at', 2));
        group.rotation.set(
            mix('tilt', 0) - look.y * 0.18,
            mix('tilt', 1) + look.x * 0.28 + swing * lerp(stage(from, 'sway'), stage(to, 'sway'), e),
            mix('tilt', 2),
        );
        group.scale.setScalar(lerp(stage(from, 'scale'), stage(to, 'scale'), e));
        group.updateMatrixWorld();

        if (pointer.x <= 2) {
            ray.setFromCamera(pointer, camera);
            plane.constant = -(group.position.z + 1.4);
            ray.ray.intersectPlane(plane, hit);
        } else hit.set(99, 99, 0);
        pointerLight.position.set(hit.x, hit.y, hit.z + 1.6);
        localHit.copy(hit);
        group.worldToLocal(localHit);

        if (state.intro < 1) writeBlocks(shapes.scatter, shapes.home, state.intro, dt);
        else writeBlocks(shapes[from], shapes[to], t, dt);

        dust.rotation.y = state.time * 0.012 + state.index * 0.35;
        dust.position.y = (state.index * 1.6) % 3;
        camera.position.set(look.x * 0.35, look.y * 0.22, 8);
        camera.lookAt(0, 0, -1);
        canvas.style.opacity = lerp(stage(from, 'light'), stage(to, 'light'), e);

        if (composer) composer.render(dt);
        else renderer.render(scene, camera);
    };

    let raf = 0;
    let last = 0;
    const loop = (now) => {
        raf = requestAnimationFrame(loop);
        frame(THREE.MathUtils.clamp((now - last) / 1000, 0, 0.05)); // ilk karede fark eksi çıkabilir
        last = now;
    };
    const setRunning = (running) => {
        if (still || running === Boolean(raf)) return;
        if (running) {
            last = performance.now();
            raf = requestAnimationFrame(loop);
        } else {
            cancelAnimationFrame(raf);
            raf = 0;
        }
    };

    const resize = () => {
        const { innerWidth: w, innerHeight: h } = window;
        narrow = w <= 960;
        renderer.setSize(w, h, false);
        composer?.setPixelRatio(renderer.getPixelRatio());
        composer?.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (still) frame(0);
    };
    resize();
    setRunning(true);

    return {
        setSection(from, t) {
            state.from = from;
            state.t = t;
            if (still) frame(0);
        },
        setPointer: (x, y) => pointer.set(x, y),
        setRunning,
        resize,
        dispose() {
            setRunning(false);
            composer?.passes.forEach((pass) => pass.dispose?.());
            composer?.dispose();
            [geometry, material, blocks, dustGeometry, dustMaterial, environment, room].forEach((item) => item.dispose());
            renderer.dispose();
        },
    };
}

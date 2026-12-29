// Blokların alabileceği biçimler. Her biri sahnedeki bir bölüme karşılık gelir.
// Bir biçim; konum (p), yön (q) ve ölçek (s) dizilerinden oluşur, hepsi aynı blok sayısını kullanır.
import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);
const TAU = Math.PI * 2;

// Ucuz, düzgün dalgalanan gürültü
const wave = (x, y, z) =>
    0.5 + 0.25 * (Math.sin(x * 1.7 + z * 1.3) + Math.sin(y * 2.1 - x * 0.9) * Math.cos(z * 1.6 + y * 0.6));

const create = (count, place) => {
    const shape = { p: new Float32Array(count * 3), q: new Float32Array(count * 4), s: new Float32Array(count * 3) };
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    for (let i = 0; i < count; i += 1) {
        rotation.identity();
        place(i, position, rotation, scale);
        position.toArray(shape.p, i * 3);
        rotation.toArray(shape.q, i * 4);
        scale.toArray(shape.s, i * 3);
    }
    return shape;
};

export const buildShapes = (count) => {
    const direction = new THREE.Vector3();
    const random = (spread) => (Math.random() - 0.5) * spread;
    const size = Math.sqrt(1500 / count); // az blokta her blok biraz büyür

    // Dağınık veri: yükleme anı
    const scatter = create(count, (i, p, q, s) => {
        p.set(random(26), random(16), random(14) - 2);
        q.setFromEuler(new THREE.Euler(random(6), random(6), random(6)));
        s.setScalar(0.07 * size);
    });

    // Karşılama: yüzeyinden veri sütunları yükselen küre
    const globe = create(count, (i, p, q, s) => {
        const y = 1 - (2 * (i + 0.5)) / count;
        const angle = i * 2.399963;
        const r = Math.sqrt(1 - y * y);
        direction.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        const height = 0.1 + 1.25 * wave(direction.x * 2.2, direction.y * 2.2, direction.z * 2.2) ** 2.6;
        p.copy(direction).multiplyScalar(1.7 + height / 2);
        q.setFromUnitVectors(UP, direction);
        s.set(0.078 * size, height, 0.078 * size);
    });

    // Hakkımda: dalgalanan perde
    const columns = Math.round(Math.sqrt(count * 2.1));
    const rows = Math.ceil(count / columns);
    const curtain = create(count, (i, p, q, s) => {
        const u = (i % columns) / (columns - 1) - 0.5;
        const v = Math.floor(i / columns) / (rows - 1) - 0.5;
        p.set(u * 15, v * 7.5, Math.sin(u * 9 + v * 3) * 0.9 + Math.cos(v * 6) * 0.35);
        q.setFromEuler(new THREE.Euler(0, Math.cos(u * 9 + v * 3) * 0.6, 0));
        const dot = 0.05 + 0.11 * wave(u * 8, v * 5, 1);
        s.set(dot * size, dot * size, 0.05);
    });

    // Yetenekler: bir sinir ağının katmanları
    const layers = 6;
    const perLayer = Math.ceil(count / layers);
    const side = Math.ceil(Math.sqrt(perLayer));
    const network = create(count, (i, p, q, s) => {
        const layer = Math.floor(i / perLayer);
        const n = i % perLayer;
        const u = (n % side) / (side - 1) - 0.5;
        const v = Math.floor(n / side) / (side - 1) - 0.5;
        const extent = 5.4 - Math.abs(layer - 2.5) * 0.5;
        p.set((layer - 2.5) * 2.3, u * extent, v * extent);
        const weight = 0.35 + wave(u * 7, v * 7, layer * 2);
        s.set(0.05, 0.11 * size * weight, 0.11 * size * weight);
    });

    // Projeler: veri ovası
    const landscape = create(count, (i, p, q, s) => {
        const u = (i % columns) / (columns - 1) - 0.5;
        const v = Math.floor(i / columns) / (rows - 1);
        const height = 0.06 + 2 * wave(u * 9, v * 5, 0) ** 3.4 * (0.35 + Math.abs(u) * 1.6);
        p.set(u * 17, height / 2, 2.5 - v * 13);
        s.set(0.17 * size, height, 0.17 * size);
    });

    // Deneyim: çift sarmal
    const helix = create(count, (i, p, q, s) => {
        const t = i / count;
        const rung = i % 7 === 0;
        const strand = i % 2;
        const angle = t * TAU * 3.2 + strand * Math.PI;
        const radius = rung ? 1.5 * ((i % 21) / 21) : 1.5 + random(0.16);
        p.set(Math.cos(angle) * radius, (t - 0.5) * 12, Math.sin(angle) * radius);
        q.setFromEuler(new THREE.Euler(0, -angle, 0));
        s.setScalar((rung ? 0.05 : 0.055 + Math.random() * 0.07) * size);
    });

    // İletişim: ışıyan halka
    const ring = create(count, (i, p, q, s) => {
        const angle = (i / count) * TAU * 5;
        const lane = i % 5;
        const length = 0.12 + 0.95 * wave(Math.cos(angle) * 3, Math.sin(angle) * 3, lane) ** 2.4;
        direction.set(Math.cos(angle), Math.sin(angle), 0);
        p.copy(direction).multiplyScalar(3.1 + length / 2).setZ((lane - 2) * 0.17);
        q.setFromUnitVectors(UP, direction);
        s.set(0.075 * size, length, 0.075 * size);
    });

    return { scatter, home: globe, about: curtain, skills: network, projects: landscape, timeline: helix, contact: ring };
};

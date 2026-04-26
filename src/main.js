import * as THREE from 'three';
import GUI from 'lil-gui';

import { createBox } from './shapes/box.js';
import { createSphere } from './shapes/sphere.js';
import { createCone } from './shapes/cone.js';
import { createTorus } from './shapes/torus.js';
import { createCylinder } from './shapes/cylinder.js';

const canvas = document.querySelector('#webgl');
const scene = new THREE.Scene();
const sizes = { width: window.innerWidth, height: window.innerHeight, pixelRatio: Math.min(window.devicePixelRatio, 2) };

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 5;
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(sizes.pixelRatio);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
directionalLight.position.set(2, 2, 2);
scene.add(ambientLight, directionalLight);

const gui = new GUI();

const debugParams = { 
    isAnimating: true,
    currentShape: 'Куб' 
};

gui.add(debugParams, 'isAnimating').name('Увімкнути анімацію');

const folders = {
    'Куб': gui.addFolder('Налаштування Куба'),
    'Сфера': gui.addFolder('Налаштування Сфери'),
    'Конус': gui.addFolder('Налаштування Конуса'),
    'Бублик': gui.addFolder('Налаштування Бублика'),
    'Циліндр': gui.addFolder('Налаштування Циліндра')
};

const shapes = {
    'Куб': createBox(folders['Куб']),
    'Сфера': createSphere(folders['Сфера']),
    'Конус': createCone(folders['Конус']),
    'Бублик': createTorus(folders['Бублик']), 
    'Циліндр': createCylinder(folders['Циліндр'])
};

Object.values(shapes).forEach(shape => scene.add(shape));

Object.values(folders).forEach(f => f.hide());
shapes['Куб'].visible = true;
folders['Куб'].show();

gui.add(debugParams, 'currentShape', Object.keys(shapes))
    .name('Оберіть фігуру')
    .onChange((selectedName) => {
        Object.values(shapes).forEach(shape => shape.visible = false);
        Object.values(folders).forEach(folder => folder.hide());

        shapes[selectedName].visible = true;
        folders[selectedName].show();
    });

window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;
    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();
    renderer.setSize(sizes.width, sizes.height);
});

const tick = () => {
    if (debugParams.isAnimating) {
        Object.values(shapes).forEach(shape => {
            if (shape.visible) {
                shape.rotation.y += 0.01;
            }
        });
    }

    renderer.render(scene, camera);
    
    window.requestAnimationFrame(tick);
};

tick();
import * as THREE from 'three';

export function createCylinder(folder) {
    const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.8, 0.8, 2, 32),
        new THREE.MeshPhysicalMaterial({ color: 0xff00ff, metalness: 0.5, roughness: 0.1, transparent: true })
    );

    mesh.visible = false;
    mesh.rotation.x = Math.PI * 0.15; 

    const params = { color: '#ff00ff', scale: 1 };
    
    folder.addColor(params, 'color').name('Колір').onChange(val => mesh.material.color.set(val));
    folder.add(params, 'scale').min(0.5).max(3).step(0.1).name('Масштаб').onChange(val => mesh.scale.set(val, val, val));

    folder.add(mesh.position, 'x').min(-5).max(5).step(0.1).name('Позиція X');
    folder.add(mesh.position, 'y').min(-3).max(3).step(0.1).name('Позиція Y');
    folder.add(mesh.position, 'z').min(-5).max(5).step(0.1).name('Позиція Z');

    folder.add(mesh.material, 'wireframe').name('Сітка');
    folder.add(mesh.material, 'opacity').min(0.1).max(1).step(0.1).name('Прозорість');

    return mesh;
}
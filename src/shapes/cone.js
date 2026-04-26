import * as THREE from 'three';

export function createCone(folder) {
    const mesh = new THREE.Mesh(
        new THREE.ConeGeometry(1, 2, 32),
        new THREE.MeshPhongMaterial({ color: 0x0000ff, shininess: 100, transparent: true })
    );
    mesh.visible = false;

    const params = { color: '#0000ff', scale: 1 };
    
    folder.addColor(params, 'color').name('Колір').onChange(val => mesh.material.color.set(val));
    folder.add(params, 'scale').min(0.5).max(3).step(0.1).name('Масштаб').onChange(val => mesh.scale.set(val, val, val));

    folder.add(mesh.position, 'x').min(-5).max(5).step(0.1).name('Позиція X');
    folder.add(mesh.position, 'y').min(-3).max(3).step(0.1).name('Позиція Y');
    folder.add(mesh.position, 'z').min(-5).max(5).step(0.1).name('Позиція Z');
    
    folder.add(mesh.material, 'wireframe').name('Сітка');
    folder.add(mesh.material, 'opacity').min(0.1).max(1).step(0.1).name('Прозорість');

    return mesh;
}
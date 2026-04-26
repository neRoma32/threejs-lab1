import * as THREE from 'three';

const textureLoader = new THREE.TextureLoader();
const customTexture = textureLoader.load('/what-eminem-picture.jpg');

export function createBox(folder) {
    const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 1.5, 1.5),
        new THREE.MeshStandardMaterial({ 
            map: customTexture,
            color: 0xffffff,    
            transparent: true 
        })
    );
    mesh.visible = false;

    const params = { color: '#ffffff', scale: 1 };
    
    folder.addColor(params, 'color').name('Тонування').onChange(val => mesh.material.color.set(val));
    folder.add(params, 'scale').min(0.5).max(3).step(0.1).name('Масштаб').onChange(val => mesh.scale.set(val, val, val));
    
    folder.add(mesh.position, 'x').min(-5).max(5).step(0.1).name('Позиція X');
    folder.add(mesh.position, 'y').min(-3).max(3).step(0.1).name('Позиція Y');
    folder.add(mesh.position, 'z').min(-5).max(5).step(0.1).name('Позиція Z');
    
    folder.add(mesh.material, 'wireframe').name('Сітка');
    folder.add(mesh.material, 'opacity').min(0.1).max(1).step(0.1).name('Прозорість');

    return mesh;
}
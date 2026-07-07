import * as THREE from "three";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});

renderer.setSize(600, 600);

document
    .getElementById("globe-container")
    .appendChild(renderer.domElement);

const geometry = new THREE.SphereGeometry(1, 64, 64);

const loader = new THREE.TextureLoader();

const earthTexture = loader.load(
    "../assets/textures/earth_day.jpg",
    () => console.log("✅ Earth texture loaded"),
    undefined,
    (err) => console.error("❌ Texture failed to load", err)
);

const material = new THREE.MeshStandardMaterial({
    map: earthTexture
});

const globe = new THREE.Mesh(geometry, material);
scene.add(globe);

const light = new THREE.DirectionalLight(0xffffff, 3);
light.position.set(5, 5, 5);
scene.add(light);

scene.add(new THREE.AmbientLight(0xffffff, 1));

function animate() {
    requestAnimationFrame(animate);
    globe.rotation.y += 0.003;
    renderer.render(scene, camera);
}

animate();
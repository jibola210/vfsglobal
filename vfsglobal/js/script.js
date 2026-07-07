const material = new THREE.MeshNormalMaterial();const loader = new THREE.TextureLoader();

const earthTexture = loader.load(
    "../assets/textures/earth_day.jpg"
);

const bump = loader.load(
    "../assets/textures/earth_bump.jpg"
);

const specular = loader.load(
    "../assets/textures/earth_specular.jpg"
);

const material = new THREE.MeshStandardMaterial({

    map: earthTexture,

    bumpMap: bump,

    bumpScale:0.04,

    metalness:0.2,

    roughness:0.8

});import * as THREE from "three";

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
45,
600 / 600,
0.1,
1000
);

camera.position.z = 3;

// Renderer
const renderer = new THREE.WebGLRenderer({
antialias:true,
alpha:true
});

renderer.setSize(600,600);

document
.getElementById("globe-container")
.appendChild(renderer.domElement);

// Sphere
const geometry = new THREE.SphereGeometry(
1,
64,
64
);

// Material
const material = new THREE.MeshBasicMaterial({
    map: earthTexture
});

const globe = new THREE.Mesh(
geometry,
material
);

scene.add(globe);

// Lights

const light=new THREE.DirectionalLight(
0xffffff,
2
);

light.position.set(5,5,5);

scene.add(light);

const ambient=new THREE.AmbientLight(
0xffffff,
1
);

scene.add(ambient);

// Animation

function animate(){

requestAnimationFrame(animate);

globe.rotation.y+=0.003;

renderer.render(scene,camera);

}

animate();console.log(earthTexture.image);const counters = document.querySelectorAll(".counter");

const speed = 50;

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = +counter.dataset.target;

            let count = 0;

            const update = () => {

                const increment = target / speed;

                if (count < target) {

                    count += increment;

                    counter.innerText = Math.ceil(count);

                    requestAnimationFrame(update);

                } else {

                    if(target >= 1000000){

                        counter.innerText = (target/1000000)+"M+";

                    }

                    else if(target >= 1000){

                        counter.innerText = target.toLocaleString()+"+";

                    }

                    else{

                        counter.innerText = target;

                    }

                }

            };

            update();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter=>observer.observe(counter));

// Animation

function animate(){

requestAnimationFrame(animate);

globe.rotation.y+=0.003;

renderer.render(scene,camera);

}

animate();
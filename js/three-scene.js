// === SCENE SETUP ===
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    50,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#webgl'),
    alpha: true,
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

// === LIGHTING ===
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 2);
pointLight.position.set(2, 3, 4);
scene.add(pointLight);

// === LOGO 3D (IR) ===
const group = new THREE.Group();
scene.add(group);

// Material premium
const material = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    metalness: 0.8,
    roughness: 0.2
});

// Litera I
const geoI = new THREE.BoxGeometry(0.5, 3, 0.5);
const letterI = new THREE.Mesh(geoI, material);
letterI.position.x = -1;
group.add(letterI);

// Litera R (simplificat low poly)
const geoR1 = new THREE.BoxGeometry(0.5, 3, 0.5);
const geoR2 = new THREE.BoxGeometry(1.2, 0.5, 0.5);
const geoR3 = new THREE.BoxGeometry(0.5, 1.2, 0.5);

const part1 = new THREE.Mesh(geoR1, material);
const part2 = new THREE.Mesh(geoR2, material);
const part3 = new THREE.Mesh(geoR3, material);

part1.position.x = 1;
part2.position.set(1.6, 1, 0);
part3.position.set(2.1, -0.6, 0);

group.add(part1, part2, part3);

// === MOUSE INTERACTION ===
let mouseX = 0;
let mouseY = 0;

window.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// === SCROLL ROTATION ===
window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    group.rotation.y = scrollY * 0.0005;
});

// === ANIMATION LOOP ===
function animate() {
    requestAnimationFrame(animate);

    // Smooth follow mouse
    group.rotation.x += (mouseY * 0.5 - group.rotation.x) * 0.05;
    group.rotation.y += (mouseX * 0.5 - group.rotation.y) * 0.05;

    // Light follow mouse
    pointLight.position.x = mouseX * 5;
    pointLight.position.y = mouseY * 5;

    renderer.render(scene, camera);
}

animate();

// === RESPONSIVE ===
window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
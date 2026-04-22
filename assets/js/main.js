import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x202020);

// Cámara
const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

camera.position.set(0, 120, 300);

// Render
const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Controles
const controls = new OrbitControls(camera, renderer.domElement);

// Luz
const light = new THREE.HemisphereLight(0xffffff, 0x444444, 3);
scene.add(light);

// Piso
const grid = new THREE.GridHelper(500, 50);
scene.add(grid);

// Variables globales
let personaje;
let mixer;
let action;

// Cargar personaje
const loader = new FBXLoader();

loader.load('./assets/models/fbx/Samba Dancing.fbx', function(object){

    personaje = object;
    personaje.scale.set(0.1,0.1,0.1);
    personaje.position.set(0,0,0);

    mixer = new THREE.AnimationMixer(personaje);

    action = mixer.clipAction(object.animations[0]);
    action.play();

    scene.add(personaje);

});

// Reloj
const clock = new THREE.Clock();

// Animación
function animate(){

requestAnimationFrame(animate);

if(mixer) mixer.update(clock.getDelta());

renderer.render(scene,camera);

}

animate();

// Juego
window.jugar = function(usuario){

if(!personaje) return;

let opciones = ['piedra','papel','tijera'];
let cpu = opciones[Math.floor(Math.random()*3)];

if(cpu === 'piedra'){
    action.timeScale = 2.5;
    personaje.rotation.y = 0;
    camera.position.z = 250;
}

if(cpu === 'papel'){
    action.timeScale = 0.7;
    personaje.rotation.y += 0.5;
    camera.position.z = 350;
}

if(cpu === 'tijera'){
    action.timeScale = 1.8;
    personaje.rotation.y -= 1;
    camera.position.z = 300;
}

resultado(usuario,cpu);

}

// Resultado
function resultado(user,cpu){

if(user === cpu){
    alert("Empate 🤝 CPU sacó " + cpu);
}
else if(
(user==='piedra' && cpu==='tijera') ||
(user==='papel' && cpu==='piedra') ||
(user==='tijera' && cpu==='papel')
){
    alert("Ganaste 😎 CPU sacó " + cpu);
}
else{
    alert("Perdiste 😭 CPU sacó " + cpu);
}

}

// Responsive
window.addEventListener('resize', ()=>{

camera.aspect = window.innerWidth / window.innerHeight;
camera.updateProjectionMatrix();
renderer.setSize(window.innerWidth, window.innerHeight);

});
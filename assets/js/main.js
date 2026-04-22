
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {FBXLoader} from 'three/addons/loaders/FBXLoader.js';

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x1b1b1b);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.1,2000);
camera.position.set(0,140,320);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setSize(innerWidth,innerHeight);
document.body.appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);
controls.target.set(0,100,0);
controls.update();
scene.add(new THREE.HemisphereLight(0xffffff,0x444444,3));
scene.add(new THREE.GridHelper(600,60));

const loader=new FBXLoader();
let model,mixer,currentAction;
const actions={};
const clock=new THREE.Clock();

const listaAnimaciones=[
 {key:'1',name:'Body Block',file:'Body Block.fbx'},
 {key:'2',name:'Reloading',file:'Reloading.fbx'},
 {key:'3',name:'Zombie Stand Up',file:'Zombie Stand Up.fbx'},
 {key:'4',name:'Dancing',file:'Dancing.fbx'},
 {key:'5',name:'Punching',file:'Punching.fbx'}
];

loader.load('./assets/models/fbx/The Boss.fbx',obj=>{
 model=obj; model.scale.setScalar(0.1); scene.add(model);
 mixer=new THREE.AnimationMixer(model);
 cargarAnimaciones();
});

function cargarAnimaciones(){
 listaAnimaciones.forEach(anim=>{
  loader.load('./assets/models/fbx/'+anim.file,fbx=>{
   const act=mixer.clipAction(fbx.animations[0]);
   actions[anim.key]=act;
   if(anim.key==='1') fadeTo('1');
  });
 });
}

function fadeTo(key){
 if(!actions[key]) return;
 const next=actions[key];
 next.reset().play();
 if(currentAction && currentAction!==next) currentAction.crossFadeTo(next,0.5,false);
 currentAction=next;
}

addEventListener('keydown',e=>fadeTo(e.key));
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});

(function animate(){requestAnimationFrame(animate); if(mixer)mixer.update(clock.getDelta()); renderer.render(scene,camera);})();

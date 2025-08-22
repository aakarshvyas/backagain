import * as THREE from "three";
let scene, camera, renderer, mesh;
function init3D(){
  const canvas = document.getElementById("hero3d");
  if(!canvas) return;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / 400, 0.1, 100);
  camera.position.z = 2.6;
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  resize();
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  const material = new THREE.MeshStandardMaterial({ color: 0
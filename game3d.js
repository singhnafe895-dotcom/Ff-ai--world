import * as THREE from
  "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

import * as THREE from
"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

export function createLobby(container) {

  // SCENE
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x071827);
  scene.fog = new THREE.Fog(0x071827, 35, 110);

  // CAMERA
  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    300
  );

  // RENDERER
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.5)
  );

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  container.appendChild(renderer.domElement);

  // LIGHTS
  const ambient = new THREE.HemisphereLight(
    0x9edfff,
    0x172333,
    2
  );
  scene.add(ambient);

  const mainLight = new THREE.DirectionalLight(
    0xffffff,
    3
  );

  mainLight.position.set(10, 20, 10);
  mainLight.castShadow = true;
  scene.add(mainLight);

  const blueLight = new THREE.PointLight(
    0x00bfff,
    80,
    35
  );

  blueLight.position.set(0, 5, -8);
  scene.add(blueLight);

  // MATERIALS
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x172b3d,
    metalness: 0.7,
    roughness: 0.35
  });

  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x34495e,
    metalness: 0.85,
    roughness: 0.25
  });

  const neonMat = new THREE.MeshBasicMaterial({
    color: 0x00cfff
  });

  // GROUND
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(180, 180),
    floorMat
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.15;
  ground.receiveShadow = true;
  scene.add(ground);

  // GRID
  const grid = new THREE.GridHelper(
    180, 90, 0x00aaff, 0x25435b
  );

  grid.position.y = -0.12;
  scene.add(grid);

  // CENTRAL PLATFORM
  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(4.5, 5, 0.5, 48),
    metalMat
  );

  platform.position.y = 0.1;
  platform.receiveShadow = true;
  scene.add(platform);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(4.1, 0.09, 8, 80),
    neonMat
  );

  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.38;
  scene.add(ring);

  // BUILDING CREATOR
  function building(x, z, w, h, d) {

    const body = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      metalMat
    );

    body.position.set(x, h / 2 - 0.1, z);
    body.castShadow = true;
    body.receiveShadow = true;
    scene.add(body);

    const light = new THREE.Mesh(
      new THREE.BoxGeometry(w * 0.7, 0.12, 0.08),
      neonMat
    );

    light.position.set(x, h * 0.65, z + d / 2 + 0.05);
    scene.add(light);
  }

  // FUTURISTIC BASE
  building(-11, -9, 7, 10, 5);
  building(11, -9, 7, 10, 5);
  building(-16, 2, 5, 7, 5);
  building(16, 2, 5, 7, 5);

  // GATE
  building(0, -17, 20, 8, 2);

  // TOWER
  for (let i = 0; i < 4; i++) {

    const tower = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 9 + i, 1.5),
      metalMat
    );

    tower.position.set(
      -24 + i * 16,
      (9 + i) / 2,
      -24
    );

    scene.add(tower);
  }

  // CUSTOM PLAYER
  const player = new THREE.Group();
  scene.add(player);

  const armorMat = new THREE.MeshStandardMaterial({
    color: 0x00c8ff,
    metalness: 0.65,
    roughness: 0.3
  });

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x172333,
    metalness: 0.7
  });

  function part(
    parent, geometry, material,
    x, y, z
  ) {

    const mesh = new THREE.Mesh(
      geometry,
      material
    );

    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    parent.add(mesh);
    return mesh;
  }

  // BODY
  part(
    player,
    new THREE.BoxGeometry(0.9, 1.2, 0.5),
    armorMat,
    0, 1.55, 0
  );

  // CHEST ARMOR
  part(
    player,
    new THREE.BoxGeometry(0.65, 0.35, 0.56),
    darkMat,
    0, 1.7, -0.02
  );

  // HEAD
  const head = part(
    player,
    new THREE.SphereGeometry(0.32, 24, 24),
    darkMat,
    0, 2.5, 0
  );

  // HELMET
  part(
    player,
    new THREE.SphereGeometry(
      0.34, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2
    ),
    armorMat,
    0, 2.62, 0
  );

  // VISOR
  part(
    player,
    new THREE.BoxGeometry(0.48, 0.12, 0.1),
    neonMat,
    0, 2.53, -0.28
  );

  // ARMS
  const leftArm = part(
    player,
    new THREE.BoxGeometry(0.25, 0.85, 0.3),
    darkMat,
    -0.62, 1.6, 0
  );

  const rightArm = part(
    player,
    new THREE.BoxGeometry(0.25, 0.85, 0.3),
    darkMat,
    0.62, 1.6, 0
  );

  // LEGS
  const leftLeg = part(
    player,
    new THREE.BoxGeometry(0.32, 0.85, 0.38),
    armorMat,
    -0.24, 0.55, 0
  );

  const rightLeg = part(
    player,
    new THREE.BoxGeometry(0.32, 0.85, 0.38),
    armorMat,
    0.24, 0.55, 0
  );

  player.position.set(0, 0.4, 1.5);

  // PLAYER MOVEMENT
  const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false
  };

  let moving = false;
  let rotation = 0;

  function setMove(name, value) {
    if (name in keys) keys[name] = value;
  }

  // KEYBOARD
  window.addEventListener("keydown", (e) => {
    if (e.key === "w" || e.key === "ArrowUp")
      setMove("forward", true);

    if (e.key === "s" || e.key === "ArrowDown")
      setMove("backward", true);

    if (e.key === "a" || e.key === "ArrowLeft")
      setMove("left", true);

    if (e.key === "d" || e.key === "ArrowRight")
      setMove("right", true);
  });

  window.addEventListener("keyup", (e) => {
    if (e.key === "w" || e.key === "ArrowUp")
      setMove("forward", false);

    if (e.key === "s" || e.key === "ArrowDown")
      setMove("backward", false);

    if (e.key === "a" || e.key === "ArrowLeft")
      setMove("left", false);

    if (e.key === "d" || e.key === "ArrowRight")
      setMove("right", false);
  });

  // CHARACTER COLOR
  function changeColor(color) {
    armorMat.color.set(color);
  }

  // CAMERA ROTATION
  function rotateCamera() {
    rotation += Math.PI / 4;
  }

  // ANIMATION
  const clock = new THREE.Clock();

  function animate() {

    requestAnimationFrame(animate);

    const delta = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime;

    moving = false;

    const speed = 5 * delta;

    if (keys.forward) {
      player.position.z -= speed;
      moving = true;
    }

    if (keys.backward) {
      player.position.z += speed;
      moving = true;
    }

    if (keys.left) {
      player.position.x -= speed;
      moving = true;
    }

    if (keys.right) {
      player.position.x += speed;
      moving = true;
    }

    // LIMIT PLAYER AREA
    player.position.x = THREE.MathUtils.clamp(
      player.position.x, -22, 22
    );

    player.position.z = THREE.MathUtils.clamp(
      player.position.z, -22, 22
    );

    // WALK ANIMATION
    if (moving) {
      leftLeg.rotation.x = Math.sin(time * 9) * 0.45;
      rightLeg.rotation.x = -Math.sin(time * 9) * 0.45;
      leftArm.rotation.x = -Math.sin(time * 9) * 0.25;
      rightArm.rotation.x = Math.sin(time * 9) * 0.25;
    } else {
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;
      leftArm.rotation.x = 0;
      rightArm.rotation.x = 0;
    }

    // THIRD PERSON CAMERA
    const distance = 8;

    const cameraOffset = new THREE.Vector3(
      Math.sin(rotation) * distance,
      4.5,
      Math.cos(rotation) * distance
    );

    const targetCamera = player.position.clone()
      .add(cameraOffset);

    camera.position.lerp(targetCamera, 0.08);

    const lookTarget = player.position.clone();
    lookTarget.y += 1.5;

    camera.lookAt(lookTarget);

    // NEON LIGHT ANIMATION
    ring.rotation.z += delta * 0.2;
    blueLight.intensity = 65 + Math.sin(time * 2) * 15;

    renderer.render(scene, camera);
  }

  animate();

  // RESIZE
  window.addEventListener("resize", () => {

    camera.aspect =
      window.innerWidth / window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
  });

  return {
    setMove,
    changeColor,
    rotateCamera
  };
}

let scene, camera, renderer, player;
let running = false;
let animationId = null;
let crystals = [];
let score = 0;

const keys = {};
const touch = { x: 0, z: 0 };

const game = {
  speed: 0.12,
  rotation: 0,
  lastTime: 0
};

function createMaterial(color) {
  return new THREE.MeshStandardMaterial({ color });
}

function createBox(width, height, depth, color, x, y, z) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    createMaterial(color)
  );

  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}

function createWorld() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x83c9f2);
  scene.fog = new THREE.Fog(0x83c9f2, 25, 100);

  camera = new THREE.PerspectiveCamera(
    65,
    1,
    0.1,
    150
  );

  camera.position.set(0, 6, 10);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "default"
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const container = document.getElementById("gameScene");
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const ambient = new THREE.HemisphereLight(
    0xffffff,
    0x547b43,
    2
  );
  scene.add(ambient);

  const sun = new THREE.DirectionalLight(0xffffff, 2.5);
  sun.position.set(10, 20, 10);
  sun.castShadow = true;
  scene.add(sun);

  createGround();
  createTrees();
  createBuildings();
  createPlayer();
  createCrystals();
  resizeGame();
}

function createGround() {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    createMaterial(0x65a85b)
  );

  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.1;
  ground.receiveShadow = true;
  scene.add(ground);

  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 100),
    createMaterial(0x777777)
  );

  road.rotation.x = -Math.PI / 2;
  road.position.y = -0.07;
  scene.add(road);
}

function createTree(x, z) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.35, 2, 8),
    createMaterial(0x80502b)
  );

  trunk.position.set(x, 1, z);
  trunk.castShadow = true;
  scene.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(1.3, 3, 8),
    createMaterial(0x167b43)
  );

  leaves.position.set(x, 3.1, z);
  leaves.castShadow = true;
  scene.add(leaves);
}

function createTrees() {
  for (let i = 0; i < 35; i++) {
    const x = (Math.random() - 0.5) * 65;
    const z = (Math.random() - 0.5) * 65;

    if (Math.abs(x) > 7) {
      createTree(x, z);
    }
  }
}

function createBuildings() {
  const colors = [0xd8b58a, 0xc7d5e8, 0xd7a7a0];

  for (let i = 0; i < 9; i++) {
    const x = (i % 3 - 1) * 15;
    const z = -15 - Math.floor(i / 3) * 12;

    const building = createBox(
      5,
      4 + Math.random() * 3,
      5,
      colors[i % colors.length],
      x,
      2,
      z
    );

    building.castShadow = true;

    const roof = createBox(
      5.5, 0.5, 5.5,
      0x39465c,
      x, building.position.y + 2.1, z
    );
  }
}

function createPlayer() {
  player = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 1.3, 0.55),
    createMaterial(0x1479d1)
  );

  body.position.y = 1.15;
  body.castShadow = true;
  player.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 16, 16),
    createMaterial(0xffc99d)
  );

  head.position.y = 2.05;
  head.castShadow = true;
  player.add(head);

  const backpack = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.75, 0.3),
    createMaterial(0x273d55)
  );

  backpack.position.set(0, 1.2, 0.4);
  player.add(backpack);

  player.position.set(0, 0, 4);
  scene.add(player);
}

function createCrystals() {
  const crystalMaterial = new THREE.MeshStandardMaterial({
    color: 0x00eaff,
    emissive: 0x0088aa,
    metalness: 0.4,
    roughness: 0.2
  });

  for (let i = 0; i < 8; i++) {
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.55),
      crystalMaterial
    );

    crystal.position.set(
      (Math.random() - 0.5) * 22,
      1,
      (Math.random() - 0.5) * 25
    );

    crystal.userData.collected = false;
    scene.add(crystal);
    crystals.push(crystal);
  }
}

function resizeGame() {
  const container = document.getElementById("gameScene");

  if (!container || !renderer) return;

  const width = container.clientWidth;
  const height = container.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

function movePlayer() {
  let x = touch.x;
  let z = touch.z;

  if (keys["ArrowUp"] || keys["w"]) z -= 1;
  if (keys["ArrowDown"] || keys["s"]) z += 1;
  if (keys["ArrowLeft"] || keys["a"]) x -= 1;
  if (keys["ArrowRight"] || keys["d"]) x += 1;

  const length = Math.hypot(x, z);

  if (length > 0) {
    x /= length;
    z /= length;

    player.position.x += x * game.speed;
    player.position.z += z * game.speed;

    game.rotation = Math.atan2(x, z);
    player.rotation.y = game.rotation;
  }

  player.position.x = THREE.MathUtils.clamp(
    player.position.x, -35, 35
  );

  player.position.z = THREE.MathUtils.clamp(
    player.position.z, -35, 35
  );
}

function checkCrystals() {
  crystals.forEach((crystal) => {
    if (crystal.userData.collected) return;

    const distance = player.position.distanceTo(
      crystal.position
    );

    if (distance < 1.5) {
      crystal.userData.collected = true;
      scene.remove(crystal);
      score += 1;

      document.getElementById("crystalScore").textContent = score;
    }
  });
}

function updateCamera() {
  const target = new THREE.Vector3(
    player.position.x,
    player.position.y + 2,
    player.position.z
  );

  const desired = new THREE.Vector3(
    player.position.x,
    player.position.y + 6,
    player.position.z + 9
  );

  camera.position.lerp(desired, 0.08);
  camera.lookAt(target);
}

function animate(time) {
  if (!running) return;

  animationId = requestAnimationFrame(animate);

  crystals.forEach((crystal) => {
    if (!crystal.userData.collected) {
      crystal.rotation.y += 0.025;
      crystal.position.y = 1 + Math.sin(time * 0.002 + crystal.position.x) * 0.2;
    }
  });

  movePlayer();
  checkCrystals();
  updateCamera();

  renderer.render(scene, camera);
}

function bindControls() {
  document.onkeydown = (event) => {
    keys[event.key] = true;
  };

  document.onkeyup = (event) => {
    keys[event.key] = false;
  };

  document.querySelectorAll("[data-direction]").forEach((button) => {
    const direction = button.dataset.direction;

    const start = (event) => {
      event.preventDefault();

      if (direction === "up") touch.z = -1;
      if (direction === "down") touch.z = 1;
      if (direction === "left") touch.x = -1;
      if (direction === "right") touch.x = 1;
    };

    const stop = () => {
      if (direction === "up" || direction === "down") touch.z = 0;
      if (direction === "left" || direction === "right") touch.x = 0;
    };

    button.addEventListener("pointerdown", start);
    button.addEventListener("pointerup", stop);
    button.addEventListener("pointerleave", stop);
    button.addEventListener("pointercancel", stop);
  });
}

export function startGame() {
  if (running) return;

  try {
    if (!renderer) {
      createWorld();
      bindControls();
    }

    running = true;
    resizeGame();
    animate(0);
  } catch (error) {
    console.error("3D Game Error:", error);
    const container = document.getElementById("gameScene");
    container.textContent =
      "3D game could not start. Check internet and browser WebGL support.";
  }
}

export function stopGame() {
  running = false;

  if (animationId) {
    cancelAnimationFrame(animationId);
  }
}

window.addEventListener("resize", resizeGame);

window.addEventListener("ffaw-start-game", startGame);
window.addEventListener("ffaw-stop-game", stopGame);
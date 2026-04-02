var scene, camera, renderer, controls, stats;
var particles, geometry, material;
var particleCount = 7000;
var positions = new Float32Array(particleCount * 3);
var targetPositions = new Float32Array(particleCount * 3);
var mouseX = 0, mouseY = 0;
var textureLoader = new THREE.TextureLoader();
var particleTexture = textureLoader.load("https://motionarray.imgix.net/preview-34649aJ93evd9dG_0008.jpg?w=660&q=60&fit=max&auto=format");

init();
animate();

function init(){
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 2000);
  camera.position.set(0, 0, 110);

  renderer = new THREE.WebGLRenderer({antialias:true, alpha:true});
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  document.body.appendChild(renderer.domElement);

  controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.4;
  controls.zoomSpeed = 0.8;

  stats = new Stats();
  document.body.appendChild(stats.dom);
  stats.dom.style.position = "fixed";
  stats.dom.style.top = "0px";
  stats.dom.style.left = "0px";

  geometry = new THREE.BufferGeometry();

  for(var i=0;i<particleCount;i++){
    var x = (Math.random() - 0.5) * 200;
    var y = (Math.random() - 0.5) * 200;
    var z = (Math.random() - 0.5) * 200;

    positions[i*3] = x;
    positions[i*3+1] = y;
    positions[i*3+2] = z;

    targetPositions[i*3] = x;
    targetPositions[i*3+1] = y;
    targetPositions[i*3+2] = z;
  }

  geometry.addAttribute("position", new THREE.BufferAttribute(positions, 3));

  material = new THREE.PointsMaterial({
    size: 1.2,
    map: particleTexture,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    color: 0x00ffff
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  window.addEventListener("resize", onResize);

  window.addEventListener("mousemove", function(e){
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  document.getElementById("sphereBtn").addEventListener("click", morphSphere);
  document.getElementById("cubeBtn").addEventListener("click", morphCube);
  document.getElementById("rocketBtn").addEventListener("click", morphRocket);
  document.getElementById("spacemanBtn").addEventListener("click", morphSpaceman);

  morphSphere();
}

function onResize(){
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function morphSphere(){
  var radius = 38;
  for(var i=0;i<particleCount;i++){
    var theta = Math.random() * Math.PI * 2;
    var phi = Math.acos((Math.random() * 2) - 1);

    var x = radius * Math.sin(phi) * Math.cos(theta);
    var y = radius * Math.sin(phi) * Math.sin(theta);
    var z = radius * Math.cos(phi);

    targetPositions[i*3] = x;
    targetPositions[i*3+1] = y;
    targetPositions[i*3+2] = z;
  }
  animateMorph();
}

function morphCube(){
  var size = 35;
  for(var i=0;i<particleCount;i++){
    var x = (Math.random() - 0.5) * size * 2;
    var y = (Math.random() - 0.5) * size * 2;
    var z = (Math.random() - 0.5) * size * 2;

    targetPositions[i*3] = x;
    targetPositions[i*3+1] = y;
    targetPositions[i*3+2] = z;
  }
  animateMorph();
}

function morphRocket(){
  for(var i=0;i<particleCount;i++){
    var section = Math.random();
    var x, y, z;

    if(section < 0.6){
      var angle = Math.random() * Math.PI * 2;
      var radius = 10;
      y = (Math.random() - 0.5) * 70;
      x = Math.cos(angle) * radius;
      z = Math.sin(angle) * radius;
    }else if(section < 0.85){
      var angle2 = Math.random() * Math.PI * 2;
      var t = Math.random();
      var coneRadius = (1 - t) * 10;
      y = 35 + t * 25;
      x = Math.cos(angle2) * coneRadius;
      z = Math.sin(angle2) * coneRadius;
    }else{
      var finSpread = 20;
      y = -35 + Math.random() * 12;
      x = (Math.random() - 0.5) * finSpread;
      z = (Math.random() > 0.5 ? 1 : -1) * 12;
    }

    targetPositions[i*3] = x;
    targetPositions[i*3+1] = y;
    targetPositions[i*3+2] = z;
  }
  animateMorph();
}

function morphSpaceman(){
  for(var i=0;i<particleCount;i++){
    var part = Math.random();
    var x, y, z;

    if(part < 0.25){
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos((Math.random() * 2) - 1);
      var r = 12;

      x = r * Math.sin(phi) * Math.cos(theta);
      y = 32 + r * Math.sin(phi) * Math.sin(theta);
      z = r * Math.cos(phi);
    }else if(part < 0.60){
      x = (Math.random() - 0.5) * 18;
      y = (Math.random() - 0.5) * 32;
      z = (Math.random() - 0.5) * 12;
    }else if(part < 0.80){
      x = (Math.random() > 0.5 ? 1 : -1) * (14 + Math.random() * 14);
      y = 8 + (Math.random() - 0.5) * 16;
      z = (Math.random() - 0.5) * 8;
    }else{
      x = (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 6);
      y = -28 + Math.random() * 22;
      z = (Math.random() - 0.5) * 8;
    }

    targetPositions[i*3] = x;
    targetPositions[i*3+1] = y;
    targetPositions[i*3+2] = z;
  }
  animateMorph();
}

function animateMorph(){
  TweenMax.to({}, 1.5, {
    onUpdate: function(){
      var arr = particles.geometry.attributes.position.array;
      for(var i=0;i<arr.length;i++){
        arr[i] += (targetPositions[i] - arr[i]) * 0.08;
      }
      particles.geometry.attributes.position.needsUpdate = true;
    }
  });
}

function animate(){
  requestAnimationFrame(animate);

  particles.rotation.y += mouseX * 0.002;
  particles.rotation.x += mouseY * 0.002;

  controls.update();
  renderer.render(scene, camera);
  stats.update();
}
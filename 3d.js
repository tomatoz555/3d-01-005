import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Global variables
let scene, camera, renderer, controls;

// ----------------------------------------------------------------------------------
// 1. Initialization and Setup
// ----------------------------------------------------------------------------------

// ...existing code...
function init() {
    // Scene Setup
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x444444);

    // Camera Setup
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(60, 40, 120);

    // Renderer Setup
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    document.body.appendChild(renderer.domElement);

    // Controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 5, 0);
    controls.enableDamping = true;
    controls.update();

    // Light
    const dirLight = new THREE.DirectionalLight(0xffffff, 10.2);
    dirLight.position.set(100, 100, 100);
    dirLight.castShadow = true;
    scene.add(dirLight);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));


    // Add objects
    createField();
    createRiver();
    createMountains();
    createSun();
    createTrees();
    createHouse();
    createClouds();
    createRain();
// ----------------------------------------------------------------------------------
// 9. Rain (ฝน)
// ----------------------------------------------------------------------------------
function createRain() {
    const rainGroup = new THREE.Group();
    const rainDropCount = 200; // จำนวนหยดฝน
    const fieldRadius = 75;
    const fieldThickness = 2;
    for (let i = 0; i < rainDropCount; i++) {
        // สุ่มตำแหน่งในวงกลม (Polar coordinates)
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.sqrt(Math.random()) * (fieldRadius - 2); // -2 เพื่อไม่ให้ตกขอบ
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = 30 + Math.random() * 20; // ความสูงเริ่มต้นของฝน

        // สร้างหยดฝน (ทรงกระบอกเล็กๆ)
        const dropGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 6);
        const dropMat = new THREE.MeshLambertMaterial({ color: 0x66ccff, transparent: true, opacity: 0.7 });
        const drop = new THREE.Mesh(dropGeo, dropMat);
        drop.position.set(x, y, z);
        drop.castShadow = false;
        drop.receiveShadow = false;
        rainGroup.add(drop);
    }
    scene.add(rainGroup);

    // อนิเมตหยดฝนให้ตกลงมาและสุ่มใหม่เมื่อถึงพื้น
    function animateRain() {
        rainGroup.children.forEach(drop => {
            drop.position.y -= 0.7 + Math.random() * 1.5;
            if (drop.position.y < fieldThickness + 0.5) {
                // reset ตำแหน่งใหม่แบบสุ่ม
                const angle = Math.random() * Math.PI * 2;
                const radius = Math.sqrt(Math.random()) * (fieldRadius - 2);
                drop.position.x = Math.cos(angle) * radius;
                drop.position.z = Math.sin(angle) * radius;
                drop.position.y = 30 + Math.random() * 20;
            }
        });
        requestAnimationFrame(animateRain);
    }
    animateRain();
}

    window.addEventListener('resize', onWindowResize);
    setupSPS();
    animate();
}
// ----------------------------------------------------------------------------------
// 2. Field (ท้องนา)
// ----------------------------------------------------------------------------------
function createField() {
    const radius = 75; // รัศมีของท้องนา 
    const segments = 128;
    const thickness = 2; // ความหนา 2 เซนติเมตร

    // ใช้ทรงกระบอกแบนเพื่อให้เป็น "ท้องนา" ทรงกลม
    const geometry = new THREE.CylinderGeometry(radius, radius, thickness, segments);
    const material = new THREE.MeshLambertMaterial({ color: 0x5a8c2a });
    const field = new THREE.Mesh(geometry, material);
    field.position.set(0, thickness / 2, 0); // ให้อยู่ตรงกลางฉาก
    field.receiveShadow = true;
    scene.add(field);
}

// ----------------------------------------------------------------------------------
// 3. River (แม่น้ำ)
// ----------------------------------------------------------------------------------
function createRiver() {
    const fieldThickness = 2;

    // สร้าง geometry สำหรับแม่น้ำ (วงกลม)
    const radius = 20;
    const geometry = new THREE.CircleGeometry(radius, 128);

    // ใช้ MeshPhongMaterial ธรรมดา (ไม่มีคลื่นน้ำขยับได้)
    const material = new THREE.MeshPhongMaterial({
        color: 0x2196f3,
        transparent: true,
        opacity: 0.85
    });

    const river = new THREE.Mesh(geometry, material);
    river.rotation.x = -Math.PI / 2;
    river.position.set(0, fieldThickness + 0.01, 0); // อยู่ตรงกลางฉาก
    river.receiveShadow = true;
    scene.add(river);
}

// ----------------------------------------------------------------------------------
// 4. Mountains (ภูเขา)
// ----------------------------------------------------------------------------------
function createMountains() {
    const fieldThickness = 2;

    // ภูเขาลูกซ้าย 
    const radius1 = 18;
    const geo1 = new THREE.SphereGeometry(
        radius1,
        32,
        32,
        0,
        Math.PI * 2,
        0,
        Math.PI / 2
    );
    const mat1 = new THREE.MeshLambertMaterial({ color: 0x8d5524, flatShading: true });
    const m1 = new THREE.Mesh(geo1, mat1);
    m1.position.set(-15, fieldThickness / 2, 32);
    m1.castShadow = true;
    m1.receiveShadow = true;
    scene.add(m1);

    

    // ภูเขาลูกขวา 
    const radius2 = 26;
    const geo2 = new THREE.SphereGeometry(
        radius2,
        32,
        32,
        0,
        Math.PI * 2,
        0,
        Math.PI / 2
    );
    const mat2 = new THREE.MeshLambertMaterial({ color: 0x8d5524, flatShading: true });
    const m2 = new THREE.Mesh(geo2, mat2);
    m2.position.set(20, fieldThickness / 2, 38);
    m2.castShadow = true;
    m2.receiveShadow = true;
    scene.add(m2);

   

 
}
// ----------------------------------------------------------------------------------
// 5. Sun (พระอาทิตย์)
// ----------------------------------------------------------------------------------
function createSun() {
    const geometry = new THREE.SphereGeometry(4, 32, 32);
    const material = new THREE.MeshBasicMaterial({ color: 0xffa500 });
    const sun = new THREE.Mesh(geometry, material);
    sun.position.set(20, 38, 70);
    scene.add(sun);
}

// ----------------------------------------------------------------------------------
// 6. Trees (ต้นไม้)
// ----------------------------------------------------------------------------------
function createTrees() {
    const fieldThickness = 2;
    const fieldRadius = 70; // รัศมีของท้องนา
    const treeCount = 50;   // จำนวนต้นไม้รอบขอบท้องนา

    // ตำแหน่งบ้าน ภูเขา แม่น้ำ (สำหรับกันไม่ให้ต้นไม้เข้าใกล้)
    const forbiddenZones = [
        { x: 40, z: -20, r: 15 },   // บ้าน
        { x: -15, z: 32, r: 25 },   // ภูเขาซ้าย
        { x: 20, z: 38, r: 33 },    // ภูเขาขวา
        
    ];

    let placed = 0;
    let attempts = 0;
    while (placed < treeCount && attempts < treeCount * 5) {
        attempts++;
        // สุ่มมุมรอบขอบท้องนา
        const angle = Math.random() * Math.PI * 2;
        const radius = fieldRadius * 0.98 + Math.random() * 3; // ติดขอบท้องนา (สุ่มเล็กน้อย)
        let x = Math.cos(angle) * radius;
        let z = Math.sin(angle) * radius;

        // ตรวจสอบไม่ให้เข้าใกล้โซนต้องห้าม
        let tooClose = false;
        for (const zone of forbiddenZones) {
            const dx = x - zone.x;
            const dz = z - zone.z;
            if (Math.sqrt(dx * dx + dz * dz) < zone.r) {
                tooClose = true;
                break;
            }
        }
        if (tooClose) continue;

        const tree = new THREE.Group();

        // ลำต้น (หนากว่าเดิม)
        const trunkGeo = new THREE.CylinderGeometry(1.2, 1.5, 8, 10);
        const trunkMat = new THREE.MeshLambertMaterial({ color: 0x6d4c1c });
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 4;
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        tree.add(trunk);

        // ใบไม้ (ใหญ่ขึ้น)
        const leafGeo = new THREE.SphereGeometry(4.2, 14, 14);
        const leafMat = new THREE.MeshLambertMaterial({ color: 0x3e6629 });
        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.position.y = 9.5;
        leaf.castShadow = true;
        leaf.receiveShadow = true;
        tree.add(leaf);

        // ฐานต้นไม้ติดกับท้องนา (y = fieldThickness)
        tree.position.set(x, fieldThickness, z);
        scene.add(tree);
        placed++;
    }
}

// ----------------------------------------------------------------------------------
// 7. House (บ้าน/กระท่อม)
// ----------------------------------------------------------------------------------
function createHouse() {
    const house = new THREE.Group();

    // ฐานบ้าน
    const baseGeo = new THREE.CylinderGeometry(4, 4, 6, 24);
    const baseMat = new THREE.MeshLambertMaterial({ color: 0xc68642 });
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = 3; // กึ่งกลางของฐานบ้าน (สูง 6 หน่วย)
    base.castShadow = true;
    base.receiveShadow = true;
    house.add(base);

    // หลังคา
    const roofGeo = new THREE.ConeGeometry(6, 3, 24);
    const roofMat = new THREE.MeshLambertMaterial({ color: 0xe08e2c });
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.y = 7.5;
    roof.castShadow = true;
    roof.receiveShadow = true;
    house.add(roof);

    // ถังน้ำข้างบ้าน
    const tankGeo = new THREE.CylinderGeometry(1, 1, 3, 12);
    const tankMat = new THREE.MeshLambertMaterial({ color: 0x8d5524 });
    const tank = new THREE.Mesh(tankGeo, tankMat);
    tank.position.set(6, 1.5, 2);
    tank.castShadow = true;
    tank.receiveShadow = true;
    house.add(tank);

    // ให้ฐานบ้านอยู่สูงกว่าท้องนาแต่ติดกัน (ท้องนา y = thickness/2, ฐานบ้านสูง 6 หน่วย)
    const fieldThickness = 2;
    house.position.set(40, fieldThickness, -20);
    scene.add(house);
}

// ----------------------------------------------------------------------------------
// 8. Clouds (เมฆ)
// ----------------------------------------------------------------------------------
function createClouds() {
    // ฟังก์ชันสร้างเมฆ 1 ก้อน พร้อม fade out
    function spawnCloud() {
        const cloud = new THREE.Group();
        const puffCount = 2 + Math.floor(Math.random() * 3);
        for (let j = 0; j < puffCount; j++) {
            // ปรับขนาดเมฆให้ใหญ่ขึ้น 1.5 เท่า
            const geo = new THREE.SphereGeometry((2 + Math.random()) * 1.5, 12, 12);
            const mat = new THREE.MeshLambertMaterial({ color: 0x7ca6a6, transparent: true, opacity: 0.85 });
            const puff = new THREE.Mesh(geo, mat);
            puff.position.set((j * 2 + Math.random()) * 1.5, Math.random() * 1.5, Math.random() * 1.5);
            cloud.add(puff);
        }
        // สุ่มตำแหน่งรอบพื้นที่ท้องนา
        const x = (Math.random() - 0.5) * 200;
        const y = 28 + Math.random() * 10;
        const z = (Math.random() - 0.5) * 150;
        cloud.position.set(x, y, z);
        scene.add(cloud);

        // ทำให้เมฆค่อยๆจางหายไป
        let opacity = 0.85;
        const fadeDuration = 2000 + Math.random() * 2000; // 2-4 วินาที
        const fadeStep = 30; // ms
        let elapsed = 0;
        const fadeInterval = setInterval(() => {
            elapsed += fadeStep;
            opacity = Math.max(0, 0.85 * (1 - elapsed / fadeDuration));
            cloud.children.forEach(puff => {
                puff.material.opacity = opacity;
            });
            if (opacity <= 0) {
                clearInterval(fadeInterval);
                scene.remove(cloud);
            }
        }, fadeStep);
    }

    // สร้างเมฆเริ่มต้น
    for (let i = 0; i < 6; i++) {
        spawnCloud();
    }

    // สร้างเมฆใหม่ซ้ำทุก 10 วินาที
    setInterval(() => {
        spawnCloud();
    }, 1000);
}
// ----------------------------------------------------------------------------------
// SPS (Scene renders Per Second)
// ----------------------------------------------------------------------------------
let spsDiv, spsFrameCount = 0, spsLastTime = performance.now(), sps = 0;

function setupSPS() {
    spsDiv = document.createElement('div');
    spsDiv.style.position = 'fixed';
    spsDiv.style.left = '10px';
    spsDiv.style.top = '10px';
    spsDiv.style.color = '#fff';
    spsDiv.style.background = 'rgba(0,0,0,0.5)';
    spsDiv.style.padding = '4px 10px';
    spsDiv.style.fontFamily = 'monospace';
    spsDiv.style.fontSize = '16px';
    spsDiv.style.zIndex = 1000;
    spsDiv.innerText = 'SPS: 0';
    document.body.appendChild(spsDiv);
}//353
// ----------------------------------------------------------------------------------
// Animation Loop and Resize Handler
// ----------------------------------------------------------------------------------

function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
}
// SPS counter
    spsFrameCount++;
    const now = performance.now();
    if (now - spsLastTime >= 1000) {
        sps = spsFrameCount;
        spsFrameCount = 0;
        spsLastTime = now;
        if (spsDiv) spsDiv.innerText = 'SPS: ' + sps;
    }//385
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Start the application
init();

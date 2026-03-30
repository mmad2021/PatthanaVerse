import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import "./styles.css";

const apiKey = "";
let scene;
let camera;
let renderer;
let controls;
let nodes = [];
let humanNodes = [];
let vithiNodes = [];
let particles = [];
let flows = [];
let isRotating = true;
let isDarkMode = true;
let clock = new THREE.Clock();
let activePaccayaId = null;
let starPoints;
let vithiActive = false;

const COLOR_OBJECT = 0xdc2626;
const COLOR_PACCAYA_OFF = 0x92400e;
const COLOR_PACCAYA_ON = 0xfacc15;
const COLOR_UNIVERSAL = 0x10b981;

const PATTANA_DATA = [
  { id: "hetu", name: "Hetu", pali: "ဟေတုပစ္စည်း", desc: "မြစ်ပင်၌ အမြစ်သည် သစ်ပင်ကို တည်မြဲစေသကဲ့သို့ စိတ်စေတသိက်တို့ကို တည်မြဲစေသော အကြောင်း။" },
  { id: "arammana", name: "Arammana", pali: "အာရမ္မဏပစ္စည်း", desc: "စိတ်၏အာရုံပြုရာ။ တောင်ဝှေးသည် မစွမ်းမသန်သူကို ထောက်ကန်ပေးသကဲ့သို့။" },
  { id: "adhipati", name: "Adhipati", pali: "အဓိပတိပစ္စည်း", desc: "စကြဝဠာမင်းကဲ့သို့ မိမိနှင့်အတူဖြစ်သော တရားတို့ကို အကြီးအမှူးပြု၍ ဖြစ်စေသော အကြောင်း။" },
  { id: "anantara", name: "Anantara", pali: "အနန္တရပစ္စည်း", desc: "ရှေ့စိတ်နှင့် နောက်စိတ်အကြားတွင် အခြားစိတ်မခြားဘဲ ဆက်တိုက်ဖြစ်ပေါ်စေသော အကြောင်း။" },
  { id: "samanantara", name: "Samanantara", pali: "သမနန္တရပစ္စည်း", desc: "ကောင်းစွာ အခြားမရှိဘဲ တဆက်တည်း ဖြစ်စေသော အကြောင်း။" },
  { id: "sahajata", name: "Sahajata", pali: "သဟဇာတပစ္စည်း", desc: "ဆီမီးနှင့် အလင်းရောင်ကဲ့သို့ အတူတကွ တပြိုင်နက် ဖြစ်ပေါ်လာစေသော အကြောင်း။" },
  { id: "annamanna", name: "Annamanna", pali: "အညမညပစ္စည်း", desc: "သုံးခွထောက်ကဲ့သို့ အချင်းချင်း အပြန်အလှန် အမှီပြုသော အကြောင်း။" },
  { id: "nissaya", name: "Nissaya", pali: "နိဿယပစ္စည်း", desc: "သစ်ပင်တို့သည် မြေကြီးကို မှီရသကဲ့သို့ မှီရာဖြစ်သော အကြောင်းတရား။" },
  { id: "upanissaya", name: "Upanissaya", pali: "ဥပနိဿယပစ္စည်း", desc: "ကြီးသော အမှီပြုရာ။ မိုးကြီးသည် သတ္တဝါတို့အား ကျေးဇူးပြုသကဲ့သို့။" },
  { id: "purejata", name: "Purejata", pali: "ပုရေဇာတပစ္စည်း", desc: "ရှေ့ကနှင့်နှင့်ရှိနေပြီး နောက်မှဖြစ်သော တရားတို့ကို ကျေးဇူးပြုသော အကြောင်း။" },
  { id: "pacchajata", name: "Pacchajata", pali: "ပစ္ဆာဇာတပစ္စည်း", desc: "နောက်မှဖြစ်သော စိတ်စေတသိက်တို့က ရှေ့ကဖြစ်နှင့်သော ရုပ်အား ထောက်ပံ့ခြင်း။" },
  { id: "asevana", name: "Asevana", pali: "အာသေဝနပစ္စည်း", desc: "ရှေ့ရှေ့က ထပ်ဖန်တလဲလဲ လေ့လာအပ်သော အရှိန်အဟုန်။" },
  { id: "kamma", name: "Kamma", pali: "ကမ္မပစ္စည်း", desc: "ပြုလုပ်စီရင်ခြင်းဖြင့် ကျေးဇူးပြုခြင်း။ အတိတ်ကံကြောင့် အကျိုးပေးခြင်း။" },
  { id: "vipaka", name: "Vipaka", pali: "ဝိပါကပစ္စည်း", desc: "အေးမြသော လေကဲ့သို့ ငြိမ်သက်စွာ ကျေးဇူးပြုသော အကျိုး။" },
  { id: "ahara", name: "Ahara", pali: "အာဟာရပစ္စည်း", desc: "ထောက်ပံ့ ခိုင်မြဲစေတတ်သော အကြောင်း။ နာမ်အာဟာရသည် စိတ်ကို ခိုင်ခံ့စေသည်။" },
  { id: "indriya", name: "Indriya", pali: "ဣန္ဒြိယပစ္စည်း", desc: "မိမိဆိုင်ရာ ကိစ္စအသီးသီးတွင် အစိုးရသော အကြောင်း။" },
  { id: "jhana", name: "Jhana", pali: "ဈာနပစ္စည်း", desc: "အာရုံသို့ စူးစိုက် စိုက်ကြည့်တတ်သော အကြောင်း။ သမာဓိအားဖြင့် ထောက်ပံ့မှု။" },
  { id: "magga", name: "Magga", pali: "မဂ္ဂပစ္စည်း", desc: "လမ်းကဲ့သို့ သွားရာဌာနသို့ ဆောင်ပို့တတ်သော အကြောင်း။" },
  { id: "sampayutta", name: "Sampayutta", pali: "သမ္ပယုတ္တပစ္စည်း", desc: "နို့နှင့်ရေကဲ့သို့ ကောင်းစွာရောနှော၍ ကျေးဇူးပြုသော အကြောင်း။" },
  { id: "vippayutta", name: "Vippayutta", pali: "ဝိပ္ပယုတ္တပစ္စည်း", desc: "ဆီနှင့်ရေကဲ့သို့ မရောနှောဘဲ ကျေးဇူးပြုသော အကြောင်း။" },
  { id: "atthi", name: "Atthi", pali: "အတ္ထိပစ္စည်း", desc: "ရှိနေဆဲဖြစ်သော တရားတို့က ကျေးဇူးပြုသော အကြောင်း။" },
  { id: "natthi", name: "Natthi", pali: "နတ္ထိပစ္စည်း", desc: "မရှိခြင်းဖြင့် ကျေးဇူးပြုသော အကြောင်း။" },
  { id: "vigata", name: "Vigata", pali: "ဝိဂတပစ္စည်း", desc: "ကင်းမဲ့သွားခြင်းဖြင့် ကျေးဇူးပြုသော အကြောင်း။" },
  { id: "avigata", name: "Avigata", pali: "အဝိဂတပစ္စည်း", desc: "မကင်းမကွာ ရှိနေခြင်းဖြင့် ကျေးဇူးပြုသော အကြောင်း။" }
];

const CONFIGS = {
  eye: { color: 0x2563eb, target: "eye_sensor", main: ["arammana", "purejata", "indriya", "atthi", "avigata"] },
  ear: { color: 0x1d4ed8, target: "ear_sensor", main: ["arammana", "purejata", "indriya", "atthi", "avigata"] },
  nose: { color: 0x059669, target: "nose_sensor", main: ["arammana", "purejata", "indriya", "atthi", "avigata"] },
  tongue: { color: 0xea580c, target: "tongue_sensor", main: ["arammana", "purejata", "indriya", "atthi", "avigata"] },
  body: { color: 0x7c3aed, target: "body_sensor", main: ["arammana", "purejata", "indriya", "atthi", "avigata"] },
  mind: { color: 0xdb2777, target: "brain_sensor", main: ["hetu", "sahajata", "anantara", "samanantara", "adhipati", "asevana", "kamma", "sampayutta"] },
  universal: { color: 0x10b981, target: "human_all", main: ["kamma", "ahara", "jhana", "magga", "natthi", "vigata"] },
  anger: { color: 0xff0000, target: "brain_sensor", main: ["hetu", "arammana", "upanissaya", "kamma", "asevana"], msg: "မနှစ်သက်ဖွယ်အာရုံကြောင့် ဒေါသဟိတ်ဖြင့် စိတ်ဆိုးခြင်းဖြစ်ပေါ်နေသည်။" },
  metta: { color: 0xff69b4, target: "brain_sensor", main: ["hetu", "sahajata", "sampayutta", "vipaka", "avigata"], msg: "အဒေါသဟိတ် (မေတ္တာ) ကြောင့် စိတ်နှလုံး အေးချမ်းခြင်းဖြစ်ပေါ်နေသည်။" }
};

const VITHI_STEPS = [
  { id: "v1", name: "Atita Bhavanga", pali: "အတီတဘဝင်", desc: "အာရုံမထင်ရှားမီ ဖြစ်ပေါ်နေသော လွန်လေပြီးသော ဘဝင်စိတ်။" },
  { id: "v2", name: "Bhavanga Calana", pali: "ဘဝင်္ဂစလန", desc: "အာရုံနှင့် တိုက်မိသောကြောင့် လှုပ်ရှားသွားသော ဘဝင်စိတ်။" },
  { id: "v3", name: "Bhavangupaccheda", pali: "ဘဝင်္ဂုပစ္ဆေဒ", desc: "ဘဝင်အစဉ်ကို ဖြတ်တောက်လိုက်သောစိတ်။" },
  { id: "v4", name: "Pancadvaravajjana", pali: "ပဉ္စဒွါရာဝဇ္ဇန်း", desc: "အာရုံကို စတင်၍ ဆင်ခြင်သောစိတ်။" },
  { id: "v5", name: "Pancavinnana", pali: "ပဉ္စဝိညာဉ်", desc: "အာရုံကို တိုက်ရိုက်သိမြင်သောစိတ်။" },
  { id: "v6", name: "Sampaticchana", pali: "သမ္ပဋိစ္ဆိုင်း", desc: "အာရုံကို လက်ခံယူသောစိတ်။" },
  { id: "v7", name: "Santirana", pali: "သန္တီရဏ", desc: "အာရုံကို စုံစမ်းစစ်ဆေးသောစိတ်။" },
  { id: "v8", name: "Votthapana", pali: "ဝုဋ္ဌော", desc: "အာရုံကို အဆုံးအဖြတ်ပေးသောစိတ်။" },
  { id: "v9", name: "Javana", pali: "ဇဝန", desc: "အာရုံကို ၇ ကြိမ်တိုင်တိုင် အရှိန်အဟုန်ဖြင့် ခံစားသောစိတ်။" },
  { id: "v10", name: "Tadarammana", pali: "တဒါရုံ", desc: "အာရုံကို ဆက်လက်မှတ်သားသောစိတ်။" }
];

function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.set(0, 30, 100);

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x010409, 1);
  document.body.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.autoRotate = isRotating;

  setupEnv();
  setupNodes();
  setupHuman();
  animate();

  document.getElementById("btn-eye").onclick = () => triggerSense("eye");
  document.getElementById("btn-ear").onclick = () => triggerSense("ear");
  document.getElementById("btn-nose").onclick = () => triggerSense("nose");
  document.getElementById("btn-tongue").onclick = () => triggerSense("tongue");
  document.getElementById("btn-body").onclick = () => triggerSense("body");
  document.getElementById("btn-mind").onclick = () => triggerSense("mind");
  document.getElementById("btn-anger").onclick = () => triggerScenario("anger");
  document.getElementById("btn-metta").onclick = () => triggerScenario("metta");
  document.getElementById("btn-universal").onclick = triggerUniversal;
  document.getElementById("btn-reset").onclick = resetAll;
  document.getElementById("btn-rotate").onclick = function () {
    isRotating = !isRotating;
    this.classList.toggle("active", isRotating);
    controls.autoRotate = isRotating;
  };
  document.getElementById("btn-theme").onclick = toggleTheme;
  document.getElementById("ai-deep-dive").onclick = deepDiveAI;
  document.getElementById("info-close").onclick = () => {
    document.getElementById("info-panel").style.display = "none";
  };
}

function setupEnv() {
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const sun = new THREE.PointLight(0xffffff, 1);
  sun.position.set(50, 50, 50);
  scene.add(sun);

  const starGeo = new THREE.BufferGeometry();
  const starCount = 2000;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i += 1) {
    starPos[i] = (Math.random() - 0.5) * 1200;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starPoints = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0x444444, size: 1 }));
  scene.add(starPoints);
}

function setupNodes() {
  const radius = 45;
  PATTANA_DATA.forEach((p, i) => {
    const phi = Math.acos(-1 + (2 * i) / PATTANA_DATA.length);
    const theta = Math.sqrt(PATTANA_DATA.length * Math.PI) * phi;
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.5),
      new THREE.MeshPhongMaterial({
        color: COLOR_PACCAYA_OFF,
        emissive: COLOR_PACCAYA_OFF,
        emissiveIntensity: 0.1,
        transparent: true,
        opacity: 0.7
      })
    );
    mesh.position.set(
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi) + 20,
      radius * Math.cos(phi)
    );
    mesh.userData = { ...p, originalPos: mesh.position.clone() };
    scene.add(mesh);
    nodes.push(mesh);
  });

  createSpecial(-70, 20, 0, COLOR_OBJECT, "ပြင်ပအာရုံ (Object)", "external", "စိတ်၏အာရုံပြုရာဝတ္ထု");
}

function setupHuman() {
  const hGroup = new THREE.Group();
  hGroup.position.set(0, -10, 0);

  const bodyPts = [
    { p: [0, 30, 0], id: "brain_sensor", t: "ဦးနှောက် (Mind Base)" },
    { p: [-1.5, 27.5, 2], id: "eye_sensor", t: "မျက်စိ (Eye)" },
    { p: [3, 26, 0], id: "ear_sensor", t: "နား (Ear)" },
    { p: [0, 25, 2.8], id: "nose_sensor", t: "နှာခေါင်း (Nose)" },
    { p: [0, 23, 2.5], id: "tongue_sensor", t: "လျှာ (Tongue)" },
    { p: [0, 10, 0], id: "body_sensor", t: "ကိုယ်ခန္ဓာ (Body)" }
  ];

  bodyPts.forEach((pt) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 16, 16),
      new THREE.MeshPhongMaterial({ color: 0x64748b, emissive: 0x334155, transparent: true, opacity: 0.8 })
    );
    mesh.position.set(...pt.p);
    mesh.userData = { id: pt.id, title: pt.t, type: "sensor", desc: "အာရုံခံ အစိတ်အပိုင်း" };
    humanNodes.push(mesh);
    hGroup.add(mesh);
  });

  const head = new THREE.Mesh(
    new THREE.IcosahedronGeometry(5, 2),
    new THREE.MeshBasicMaterial({ color: 0x475569, wireframe: true, transparent: true, opacity: 0.15 })
  );
  head.position.set(0, 27, 0);
  head.scale.y = 1.2;
  hGroup.add(head);

  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(5, 3, 20, 8),
    new THREE.MeshBasicMaterial({ color: 0x475569, wireframe: true, transparent: true, opacity: 0.15 })
  );
  torso.position.y = 10;
  hGroup.add(torso);

  scene.add(hGroup);
}

function createSpecial(x, y, z, color, title, id, desc) {
  const mesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(4, 1),
    new THREE.MeshPhongMaterial({ color, emissive: color, emissiveIntensity: 0.5 })
  );
  mesh.position.set(x, y, z);
  mesh.userData = { title, id, desc, type: "special" };
  scene.add(mesh);
  nodes.push(mesh);
}

function triggerSense(key) {
  resetAll();
  const config = CONFIGS[key];
  document.querySelectorAll(".btn").forEach((button) => button.classList.remove("active"));
  document.getElementById(`btn-${key}`).classList.add("active");

  document.getElementById("legend-active").classList.remove("opacity-40");

  const ext = nodes.find((node) => node.userData.id === "external");
  const sensor = humanNodes.find((node) => node.userData.id === config.target);
  const brain = humanNodes.find((node) => node.userData.id === "brain_sensor");
  if (!ext || !sensor || !brain) {
    return;
  }

  sensor.material.color.setHex(config.color);
  sensor.material.emissive.setHex(config.color);
  sensor.material.emissiveIntensity = 2;

  nodes.forEach((node) => {
    if (config.main.includes(node.userData.id)) {
      node.material.color.setHex(COLOR_PACCAYA_ON);
      node.material.emissive.setHex(COLOR_PACCAYA_ON);
      node.material.emissiveIntensity = 2;
      node.scale.set(2.2, 2.2, 2.2);

      flows.push({ start: ext.position, end: node.position, color: COLOR_OBJECT, interval: 0.6 });
      const sPos = new THREE.Vector3();
      sensor.getWorldPosition(sPos);
      const bPos = new THREE.Vector3();
      brain.getWorldPosition(bPos);
      flows.push({ start: node.position, end: sPos, color: COLOR_PACCAYA_ON, interval: 0.5 });
      flows.push({ start: sPos, end: bPos, color: config.color, interval: 0.4 });
    } else if (node.userData.originalPos) {
      node.material.opacity = 0.2;
    }
  });

  window.setTimeout(() => runVithiAnimation(), 1200);
}

function triggerScenario(key) {
  resetAll();
  const config = CONFIGS[key];
  document.getElementById(`btn-${key}`).classList.add("active");

  const msgEl = document.getElementById("scenario-msg");
  msgEl.innerText = config.msg;
  msgEl.style.display = "block";

  const ext = nodes.find((node) => node.userData.id === "external");
  const brain = humanNodes.find((node) => node.userData.id === "brain_sensor");
  if (!ext || !brain) {
    return;
  }

  brain.material.color.setHex(config.color);
  brain.material.emissive.setHex(config.color);
  brain.material.emissiveIntensity = 3;

  nodes.forEach((node) => {
    if (config.main.includes(node.userData.id)) {
      const nodeColor = key === "anger" ? 0xff4444 : 0xec4899;
      node.material.color.setHex(nodeColor);
      node.material.emissive.setHex(nodeColor);
      node.material.emissiveIntensity = 2.5;
      node.scale.set(2.8, 2.8, 2.8);

      flows.push({
        start: ext.position,
        end: node.position,
        color: key === "anger" ? 0xcc0000 : 0xff99cc,
        interval: 0.4
      });
      const bPos = new THREE.Vector3();
      brain.getWorldPosition(bPos);
      flows.push({ start: node.position, end: bPos, color: nodeColor, interval: 0.3 });
    } else if (node.userData.originalPos) {
      node.material.opacity = 0.05;
    }
  });

  window.setTimeout(() => runVithiAnimation(), 1000);
}

function triggerUniversal() {
  resetAll();
  const config = CONFIGS.universal;
  document.getElementById("btn-universal").classList.add("active");
  document.getElementById("legend-active").classList.remove("opacity-40");
  document.getElementById("legend-active-dot").style.backgroundColor = "#10b981";
  document.getElementById("legend-active-text").innerText = "သက်ရောက်မှုရှိသော နိယာမ";

  nodes.forEach((node) => {
    if (config.main.includes(node.userData.id)) {
      node.material.color.setHex(COLOR_UNIVERSAL);
      node.material.emissive.setHex(COLOR_UNIVERSAL);
      node.material.emissiveIntensity = 2.5;
      node.scale.set(2.5, 2.5, 2.5);
      humanNodes.forEach((humanNode) => {
        const hp = new THREE.Vector3();
        humanNode.getWorldPosition(hp);
        flows.push({ start: node.position, end: hp, color: COLOR_UNIVERSAL, interval: 0.8 });
      });
    } else if (node.userData.originalPos) {
      node.material.opacity = 0.1;
    }
  });
}

async function runVithiAnimation() {
  if (vithiActive) {
    return;
  }
  vithiActive = true;
  const banner = document.getElementById("vithi-banner");
  const stepName = document.getElementById("vithi-step-name");
  banner.style.display = "block";

  const brain = humanNodes.find((node) => node.userData.id === "brain_sensor");
  if (!brain) {
    return;
  }
  const brainPos = new THREE.Vector3();
  brain.getWorldPosition(brainPos);

  for (let i = 0; i < VITHI_STEPS.length; i += 1) {
    const step = VITHI_STEPS[i];
    stepName.innerText = step.pali;

    const mesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.2),
      new THREE.MeshPhongMaterial({ color: 0x9333ea, emissive: 0x9333ea, emissiveIntensity: 2 })
    );
    const angle = (i / VITHI_STEPS.length) * Math.PI * 1.5 - Math.PI * 0.75;
    mesh.position.set(Math.sin(angle) * 18, 20 + Math.cos(angle) * 18, 0);
    mesh.userData = { ...step, type: "vithi", title: step.pali };
    scene.add(mesh);
    vithiNodes.push(mesh);

    const prev = i === 0 ? brainPos : vithiNodes[i - 1].position;
    flows.push({ start: prev, end: mesh.position, color: 0xa855f7, interval: 0.15 });

    await new Promise((resolve) => window.setTimeout(resolve, 600));
  }
  window.setTimeout(() => {
    banner.style.display = "none";
  }, 2000);
}

function resetAll() {
  particles.forEach((particle) => scene.remove(particle.mesh));
  particles = [];
  flows = [];
  vithiNodes.forEach((node) => scene.remove(node));
  vithiNodes = [];
  vithiActive = false;
  document.getElementById("vithi-banner").style.display = "none";
  document.getElementById("scenario-msg").style.display = "none";
  document.getElementById("legend-active-dot").style.backgroundColor = "#facc15";
  document.getElementById("legend-active-text").innerText = "သက်ရောက်မှုရှိသော ပစ္စည်း";

  nodes.forEach((node) => {
    node.scale.set(1, 1, 1);
    if (node.userData.originalPos) {
      node.material.color.setHex(COLOR_PACCAYA_OFF);
      node.material.emissive.setHex(COLOR_PACCAYA_OFF);
      node.material.emissiveIntensity = 0.1;
      node.material.opacity = 0.7;
    }
  });

  humanNodes.forEach((node) => {
    node.material.color.setHex(0x64748b);
    node.material.emissive.setHex(0x334155);
    node.scale.set(1, 1, 1);
  });

  document.querySelectorAll(".btn").forEach((button) => button.classList.remove("active"));
  document.getElementById("info-panel").style.display = "none";
  document.getElementById("legend-active").classList.add("opacity-40");
}

function spawn(start, end, color) {
  const particle = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 8, 8),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 })
  );
  scene.add(particle);
  particles.push({ mesh: particle, start: start.clone(), end: end.clone(), t: 0, speed: 0.015 });
}

function toggleTheme() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle("light-mode");
  renderer.setClearColor(isDarkMode ? 0x010409 : 0xf1f5f9, 1);
  starPoints.material.color.setHex(isDarkMode ? 0x444444 : 0x94a3b8);
}

async function deepDiveAI() {
  if (!activePaccayaId) {
    return;
  }
  const res = document.getElementById("ai-response");
  res.innerHTML = "✨ ဆင်ခြင်နေပါသည်...";
  res.classList.remove("hidden");
  const result = await callGemini(`Explain ${activePaccayaId} in 24 Paccaya briefly in Burmese.`);
  res.innerText = result;
}

async function callGemini(prompt) {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Error";
  } catch {
    return "Connection Error";
  }
}

function animate() {
  window.requestAnimationFrame(animate);
  controls.update();
  const time = clock.getElapsedTime();
  flows.forEach((flow) => {
    if (!flow.last || time - flow.last > flow.interval) {
      spawn(flow.start, flow.end, flow.color);
      flow.last = time;
    }
  });

  for (let i = particles.length - 1; i >= 0; i -= 1) {
    const particle = particles[i];
    particle.t += particle.speed;
    if (particle.t >= 1) {
      scene.remove(particle.mesh);
      particles.splice(i, 1);
    } else {
      particle.mesh.position.lerpVectors(particle.start, particle.end, particle.t);
    }
  }

  renderer.render(scene, camera);
}

window.onclick = (event) => {
  const mouse = new THREE.Vector2(
    (event.clientX / window.innerWidth) * 2 - 1,
    -(event.clientY / window.innerHeight) * 2 + 1
  );
  const ray = new THREE.Raycaster();
  ray.setFromCamera(mouse, camera);
  const ints = ray.intersectObjects([...nodes, ...humanNodes, ...vithiNodes]);
  if (ints.length > 0) {
    const data = ints[0].object.userData;
    const panel = document.getElementById("info-panel");
    panel.style.display = "block";
    document.getElementById("p-title").innerText = data.pali || data.title;
    document.getElementById("p-pali").innerText = data.pali || "";
    document.getElementById("p-body").innerText = data.desc;
    activePaccayaId = data.id;
    document.getElementById("ai-deep-dive").classList.remove("hidden");
  }
};

window.onload = init;
window.onresize = () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
};

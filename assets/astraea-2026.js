import * as THREE from "./vendor/three.module.js";
import { RoomEnvironment } from "./vendor/room-environment.js";
import Lenis from "./vendor/lenis.mjs";

document.documentElement.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

let lenis = null;
if (!reducedMotion.matches) {
  lenis = new Lenis({
    duration: 1.05,
    smoothWheel: true,
    wheelMultiplier: 0.9,
  });

  function raf(time) {
    lenis.raf(time);
    window.requestAnimationFrame(raf);
  }
  window.requestAnimationFrame(raf);
}

const header = document.querySelector("#site-header");
const menuToggle = document.querySelector("#menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");

function setMenu(open) {
  menuToggle?.setAttribute("aria-expanded", String(open));
  menuToggle?.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
  mobileMenu?.classList.toggle("is-open", open);
  mobileMenu?.setAttribute("aria-hidden", String(!open));
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a, button").forEach((item) => {
  item.addEventListener("click", () => setMenu(false));
});

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 28);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) setMenu(false);
});

document.addEventListener("click", (event) => {
  if (!mobileMenu?.classList.contains("is-open")) return;
  if (header?.contains(event.target) || mobileMenu.contains(event.target)) return;
  setMenu(false);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    setMenu(false);

    if (lenis) {
      lenis.scrollTo(target, { offset: -92, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    }
  });
});

const revealItems = [...document.querySelectorAll("[data-reveal]")];
if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
}

const counters = [...document.querySelectorAll("[data-count]")];
function animateCounter(element) {
  const target = Number.parseInt(element.dataset.count || "0", 10);
  if (!Number.isFinite(target)) return;
  if (reducedMotion.matches) {
    element.textContent = target.toLocaleString("zh-CN");
    return;
  }

  const start = performance.now();
  const duration = 1200;

  function frame(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 4);
    element.textContent = (
      progress >= 1 ? target : Math.round(target * eased)
    ).toLocaleString("zh-CN");
    if (progress < 1) window.requestAnimationFrame(frame);
  }

  window.requestAnimationFrame(frame);
}

if (!("IntersectionObserver" in window)) {
  counters.forEach(animateCounter);
} else {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

if (finePointer.matches && !reducedMotion.matches) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1100px) rotateX(${(-y * 2.2).toFixed(2)}deg) rotateY(${(x * 2.4).toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

const architectureLayerData = {
  core: {
    number: "00",
    title: "统一调度，保留上下文。",
    description:
      "主控智能体把目标拆成任务，再按权限分派给各业务智能体。每一步都保留执行上下文与可追溯记录。",
    points: ["目标理解与任务拆解", "跨部门调度与上下文传递", "异常升级与人工接管"],
    status: "持续运行",
  },
  inside: {
    number: "01",
    title: "内部办公，流程不再断在交接处。",
    description:
      "财务、运营、图书与市场共用同一套任务上下文。数据留在企业系统内，结果按权限回到对应部门。",
    points: ["财务与经营数据协同", "运营任务持续跟进", "图书与市场信息统一沉淀"],
    status: "10 个部门",
  },
  outside: {
    number: "02",
    title: "对外业务，每一次沟通都能接着上一句。",
    description:
      "招聘、客服与内容任务由对外智能体承接。关键节点保留人工确认，沟通过程与结果回到统一任务链。",
    points: ["招聘流程连续推进", "客服上下文跨会话保留", "内容任务人工确认后执行"],
    status: "受控执行",
  },
  store: {
    number: "03",
    title: "门店现场，从画面到任务闭环。",
    description:
      "门店智能体接入现场画面与业务数据，把异常整理成可派发、可复核的运营任务，处理结果再回到门店。",
    points: ["现场画面与业务数据接入", "异常识别与任务派发", "处理结果回写门店"],
    status: "188 家门店",
  },
};

const layerPanel = document.querySelector(".layer-panel");
const layerNumber = document.querySelector("#layer-number");
const layerTitle = document.querySelector("#layer-title");
const layerDescription = document.querySelector("#layer-description");
const layerPoints = document.querySelector("#layer-points");
const layerStatus = document.querySelector(".layer-status strong");
const layerButtons = [...document.querySelectorAll("[data-layer]")];

function setLayer(layerId) {
  const layer = architectureLayerData[layerId];
  if (!layer) return;

  layerButtons.forEach((button) => {
    const active = button.dataset.layer === layerId;
    button.classList.toggle("is-active", active);
    if (button.getAttribute("role") === "tab") {
      button.setAttribute("aria-selected", String(active));
    }
  });

  layerNumber.textContent = layer.number;
  layerTitle.textContent = layer.title;
  layerDescription.textContent = layer.description;
  layerPoints.innerHTML = layer.points.map((point) => `<li>${point}</li>`).join("");
  layerStatus.textContent = layer.status;

  if (!reducedMotion.matches) {
    layerPanel?.animate(
      [
        { opacity: 0.45, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 320, easing: "cubic-bezier(.22,1,.36,1)" },
    );
  }
}

layerButtons.forEach((button) => {
  button.addEventListener("click", () => setLayer(button.dataset.layer));
});

const dialog = document.querySelector("#demo-dialog");
const formView = document.querySelector("#demo-form-view");
const successView = document.querySelector("#demo-success");
const form = document.querySelector("#demo-form");
const formStatus = document.querySelector("#form-status");
const summary = document.querySelector("#demo-summary");
const copySummary = document.querySelector("#copy-summary");
const editSummary = document.querySelector("#edit-summary");
const copyStatus = document.querySelector("#copy-status");
const dialogClose = document.querySelector("#dialog-close");
let lastTrigger = null;
let currentSummary = "";

function openDialog(trigger) {
  lastTrigger = trigger || null;
  if (!dialog) return;
  setMenu(false);
  formView.hidden = false;
  successView.hidden = true;
  copyStatus.textContent = "";
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("modal-open");
  window.setTimeout(() => document.querySelector("#company")?.focus(), 50);
}

function closeDialog() {
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-open-demo]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    openDialog(trigger);
  });
});

dialogClose?.addEventListener("click", closeDialog);
dialog?.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});
dialog?.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (lastTrigger instanceof HTMLElement) lastTrigger.focus();
});

const LEAD_ENDPOINT = "https://agent.morefunbooks.cn/inbox/api/leads";
const submitButton = form?.querySelector('button[type="submit"]');

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const payload = {
    kind: "demo",
    company: String(data.get("company") || "").trim(),
    name: String(data.get("name") || "").trim(),
    contact: String(data.get("contact") || "").trim(),
    scale: String(data.get("scope") || "").trim(),
    message: String(data.get("need") || "").trim(),
    website: String(data.get("website") || ""),
    page: location.pathname + location.search,
  };

  currentSummary = [
    "Astraea Plan 部署评估预约",
    `公司：${payload.company || "待确认"}`,
    `联系人：${payload.name || "待确认"}`,
    `联系方式：${payload.contact}`,
    `门店规模：${payload.scale || "待确认"}`,
    `希望先接入：${payload.message || "待确认"}`,
  ].join("\n");

  formStatus.textContent = "正在提交……";
  if (submitButton) submitButton.disabled = true;

  function fail(message) {
    formStatus.textContent = `${message} 也可以直接加微信 longjunhao。`;
    if (submitButton) submitButton.disabled = false;
  }

  fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })
    .then((response) => response.json().then((body) => ({ ok: response.ok, body })))
    .then((result) => {
      if (!result.ok || !result.body?.ok) {
        fail(result.body?.error ? String(result.body.error) : "提交没有成功。");
        return;
      }

      summary.textContent = currentSummary;
      formStatus.textContent = "";
      formView.hidden = true;
      successView.hidden = false;
      successView.focus();
    })
    .catch(() => fail("网络不通，没能提交。"));
});

function selectSummary() {
  const range = document.createRange();
  range.selectNodeContents(summary);
  const selection = window.getSelection();
  selection.removeAllRanges();
  selection.addRange(range);
}

copySummary?.addEventListener("click", () => {
  copyStatus.textContent = "";
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(currentSummary)
      .then(() => {
        copyStatus.textContent = "已复制，可以发送给项目团队。";
      })
      .catch(() => {
        selectSummary();
        copyStatus.textContent = "摘要已选中，请使用系统复制快捷键。";
      });
  } else {
    selectSummary();
    copyStatus.textContent = "摘要已选中，请使用系统复制快捷键。";
  }
});

editSummary?.addEventListener("click", () => {
  successView.hidden = true;
  formView.hidden = false;
  document.querySelector("#company")?.focus();
});

const copyToast = document.querySelector("#copy-toast");
let toastTimer = 0;

document.querySelectorAll("[data-copy-wechat]").forEach((button) => {
  button.addEventListener("click", () => {
    const wechat = document.querySelector("#wechat-id")?.textContent.trim() || "longjunhao";
    const original = button.textContent;

    function acknowledge() {
      button.textContent = "已复制";
      copyToast?.classList.add("is-visible");
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        copyToast?.classList.remove("is-visible");
        button.textContent = original;
      }, 1600);
    }

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(wechat).then(acknowledge).catch(() => {
        window.prompt("复制微信号：", wechat);
      });
    } else {
      window.prompt("复制微信号：", wechat);
    }
  });
});

document.querySelector("#year").textContent = String(new Date().getFullYear());

async function initAgentScene() {
  const canvas = document.querySelector("#agent-canvas");
  const stage = document.querySelector("#agent-stage");
  if (!canvas || !stage) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
  } catch {
    stage.classList.add("is-fallback");
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0.1, 7.6);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmremGenerator.fromScene(room, 0.04).texture;
  room.dispose?.();

  const ambient = new THREE.AmbientLight(0xddeeff, 1.45);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xffffff, 3.4);
  keyLight.position.set(4, 4, 5);
  scene.add(keyLight);

  const blueLight = new THREE.PointLight(0x3a8dff, 32, 10, 2);
  blueLight.position.set(-2.8, -1.6, 3.5);
  scene.add(blueLight);

  const warmLight = new THREE.PointLight(0xffc678, 18, 9, 2);
  warmLight.position.set(3.2, 2.6, 2.8);
  scene.add(warmLight);

  const world = new THREE.Group();
  world.rotation.z = -0.08;
  scene.add(world);

  const texture = new THREE.TextureLoader().load("./textures/earth-night.jpg", (loadedTexture) => {
    loadedTexture.colorSpace = THREE.SRGBColorSpace;
    loadedTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  });

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1.48, 96, 96),
    new THREE.MeshStandardMaterial({
      map: texture,
      emissiveMap: texture,
      color: 0x183248,
      emissive: 0x17364d,
      emissiveIntensity: 1.25,
      roughness: 0.72,
      metalness: 0.18,
    }),
  );
  earth.rotation.y = -0.72;
  world.add(earth);

  const glassShell = new THREE.Mesh(
    new THREE.SphereGeometry(1.69, 96, 96),
    new THREE.MeshPhysicalMaterial({
      color: 0xe8f7ff,
      roughness: 0.035,
      metalness: 0,
      transmission: 0.98,
      thickness: 0.55,
      ior: 1.34,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      iridescence: 0.35,
      iridescenceIOR: 1.28,
      transparent: true,
      opacity: 0.88,
    }),
  );
  world.add(glassShell);

  const innerWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.52, 2),
    new THREE.MeshBasicMaterial({
      color: 0x8bd2ff,
      wireframe: true,
      transparent: true,
      opacity: 0.07,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  world.add(innerWire);

  const ringGroup = new THREE.Group();
  world.add(ringGroup);
  const ringMaterials = [
    new THREE.MeshBasicMaterial({
      color: 0x99d8ff,
      transparent: true,
      opacity: 0.19,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    new THREE.MeshBasicMaterial({
      color: 0xe9b661,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  ];

  [
    [2.02, 0.012, 0.54, -0.32],
    [2.18, 0.009, -0.62, 0.78],
    [1.92, 0.008, 1.12, 0.2],
  ].forEach(([radius, tube, x, z], index) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 10, 220),
      ringMaterials[index],
    );
    ring.rotation.x = x;
    ring.rotation.z = z;
    ringGroup.add(ring);
  });

  const nodeGroup = new THREE.Group();
  world.add(nodeGroup);
  const nodeData = [
    { color: 0x81d8ff, radius: 1.82, latitude: 0.18, longitude: 0.15, speed: 0.24 },
    { color: 0x1769ff, radius: 1.93, latitude: 0.38, longitude: 1.65, speed: 0.18 },
    { color: 0xeaa53b, radius: 1.84, latitude: 0.55, longitude: 3.18, speed: 0.2 },
    { color: 0x60d9b1, radius: 2.02, latitude: -0.18, longitude: 2.25, speed: 0.15 },
    { color: 0xffffff, radius: 1.9, latitude: 0.08, longitude: 4.15, speed: 0.21 },
    { color: 0x85bbff, radius: 1.99, latitude: -0.45, longitude: 0.92, speed: 0.17 },
    { color: 0x1769ff, radius: 1.83, latitude: 0.7, longitude: 5.1, speed: 0.16 },
    { color: 0x8be6c9, radius: 2.08, latitude: -0.22, longitude: 3.62, speed: 0.13 },
  ];

  const nodes = nodeData.map((data) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 18, 18),
      new THREE.MeshBasicMaterial({
        color: data.color,
        transparent: true,
        opacity: 0.95,
      }),
    );
    mesh.userData = data;
    nodeGroup.add(mesh);
    return mesh;
  });

  const connectionGeometry = new THREE.BufferGeometry();
  const connectionPositions = new Float32Array(nodes.length * 6);
  connectionGeometry.setAttribute("position", new THREE.BufferAttribute(connectionPositions, 3));
  const connections = new THREE.LineSegments(
    connectionGeometry,
    new THREE.LineBasicMaterial({
      color: 0x7ecfff,
      transparent: true,
      opacity: 0.13,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  world.add(connections);

  const pointer = { x: 0, y: 0 };
  const targetPointer = { x: 0, y: 0 };
  let visible = true;

  stage.addEventListener("pointermove", (event) => {
    const rect = stage.getBoundingClientRect();
    targetPointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    targetPointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  stage.addEventListener("pointerleave", () => {
    targetPointer.x = 0;
    targetPointer.y = 0;
  });

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 },
  );
  visibilityObserver.observe(stage);

  function resize() {
    const width = Math.max(1, stage.clientWidth);
    const height = Math.max(1, stage.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  const clock = new THREE.Clock();
  const tempPosition = new THREE.Vector3();

  function animate() {
    window.requestAnimationFrame(animate);
    if (!visible) return;

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;

    pointer.x += (targetPointer.x - pointer.x) * 0.045;
    pointer.y += (targetPointer.y - pointer.y) * 0.045;

    if (!reducedMotion.matches) {
      world.rotation.y += delta * 0.085;
      earth.rotation.y += delta * 0.045;
      innerWire.rotation.y -= delta * 0.035;
      ringGroup.rotation.y += delta * 0.04;
      ringGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.06;
    }

    nodeGroup.rotation.y = world.rotation.y * -0.55;
    nodes.forEach((node, index) => {
      const data = node.userData;
      const angle = data.longitude + (reducedMotion.matches ? 0 : elapsed * data.speed);
      const cosLat = Math.cos(data.latitude);
      node.position.set(
        Math.cos(angle) * data.radius * cosLat,
        Math.sin(data.latitude) * data.radius,
        Math.sin(angle) * data.radius * cosLat,
      );
      const pulse = 1 + (reducedMotion.matches ? 0 : Math.sin(elapsed * 2.2 + index) * 0.18);
      node.scale.setScalar(pulse);

      connectionPositions[index * 6] = 0;
      connectionPositions[index * 6 + 1] = 0;
      connectionPositions[index * 6 + 2] = 0;
      connectionPositions[index * 6 + 3] = node.position.x;
      connectionPositions[index * 6 + 4] = node.position.y;
      connectionPositions[index * 6 + 5] = node.position.z;
    });
    connections.geometry.attributes.position.needsUpdate = true;

    camera.position.x += (pointer.x * 0.46 - camera.position.x) * 0.05;
    camera.position.y += (-pointer.y * 0.34 + 0.1 - camera.position.y) * 0.05;
    camera.lookAt(tempPosition.set(0, 0, 0));
    world.rotation.x = pointer.y * 0.08;
    world.rotation.z = -0.08 + pointer.x * 0.035;

    renderer.render(scene, camera);
  }

  animate();
}

if ("requestIdleCallback" in window) {
  window.requestIdleCallback(() => initAgentScene(), { timeout: 900 });
} else {
  window.setTimeout(initAgentScene, 180);
}

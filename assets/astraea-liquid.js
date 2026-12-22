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
  if (mobileMenu) mobileMenu.inert = !open;
}

menuToggle?.addEventListener("click", () => {
  setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu?.querySelectorAll("a, button").forEach((item) => {
  item.addEventListener("click", () => setMenu(false));
});

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 26);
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
      lenis.scrollTo(target, { offset: -88, duration: 1.05 });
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
  const duration = 1300;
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
    { threshold: 0.55 },
  );
  counters.forEach((counter) => counterObserver.observe(counter));
}

const capabilities = {
  memory: {
    kicker: "CAPABILITY / 01",
    title: "上下文留下来，下一次接着继续。",
    description:
      "门店、岗位、任务与历史处理结果持续沉淀。后续协作沿用同一套业务上下文，而不是每次重新解释。",
    points: ["跨会话保留业务语境", "历史来源可追溯", "权限边界同步"],
  },
  action: {
    kicker: "CAPABILITY / 02",
    title: "从一句话，推进到完整动作。",
    description:
      "智能体把目标拆成步骤，按权限调用招聘、运营与业务系统。关键节点保留人工确认，过程与结果自动回写。",
    points: ["任务拆解与连续执行", "异常自动升级", "人工接管不丢上下文"],
  },
  vision: {
    kicker: "CAPABILITY / 03",
    title: "从现场画面，直接生成运营任务。",
    description:
      "门店画面被识别为可处理的事件，异常被整理成可追问、可派发、可复核的任务，处理结果重新回到门店。",
    points: ["现场信号识别", "异常事件汇总", "任务派发与闭环"],
  },
  loop: {
    kicker: "CAPABILITY / 04",
    title: "每天 23:55，把一天收拢。",
    description:
      "当天任务、结果与未完成项自动汇总，异常单独标记，第二天的行动和上下文在当晚准备完成。",
    points: ["任务结果收敛", "异常与未完成项标记", "次日上下文续接"],
  },
};

const capTabs = [...document.querySelectorAll("[data-cap]")];
const capKicker = document.querySelector("#cap-kicker");
const capTitle = document.querySelector("#cap-title");
const capDescription = document.querySelector("#cap-description");
const capPoints = document.querySelector("#cap-points");
const visualPanels = [...document.querySelectorAll("[data-visual]")];
const capScene = document.querySelector(".capability-visual .stage-scene");
const capViews = {
  memory: { az: 0.34, el: 0.46, dist: 18, target: [0, 0.9, 4.2] },
  action: { az: 0.18, el: 0.42, dist: 17, target: [0, 0.9, -3.6] },
  loop: { az: 0.0, el: 0.62, dist: 26, target: [0, 0.9, -0.5] },
};
const CAP_SRC = {
  office: "assets/astraea-office.html?ui=0&nz=1&v=2",
  store: "assets/astraea-store.html?ui=0&nz=1&v=2",
};
let capWant = "memory";
function capApply() {
  const f = capScene && capScene.contentWindow && capScene.contentWindow.factory;
  const v = capViews[capWant];
  if (!f || !f.camTo || !v) return;
  const tgt = f.look.camera.position.clone().set(v.target[0], v.target[1], v.target[2]);
  f.camTo({ az: v.az, el: v.el, dist: v.dist, target: tgt }, 1.5);
}
function setCapScene(id) {
  if (!capScene) return;
  capWant = id;
  const want = id === "vision" ? CAP_SRC.store : CAP_SRC.office;
  if (!capScene.src.endsWith(want)) { capScene.src = want; return; }
  capApply();
}
const capabilityCopy = document.querySelector(".capability-copy");

function setCapability(id) {
  const data = capabilities[id];
  if (!data) return;

  capTabs.forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.cap === id));
  });
  visualPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.visual === id);
  });

  capKicker.textContent = data.kicker;
  capTitle.textContent = data.title;
  capDescription.textContent = data.description;
  capPoints.innerHTML = data.points.map((point) => `<li>${point}</li>`).join("");
  setCapScene(id);

  if (!reducedMotion.matches) {
    capabilityCopy?.animate(
      [
        { opacity: 0.3, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 360, easing: "cubic-bezier(.22,1,.36,1)" },
    );
  }
}

capTabs.forEach((tab) => {
  tab.addEventListener("click", () => setCapability(tab.dataset.cap));
});

if (capScene) {
  capScene.addEventListener("load", () => capApply());
  if (capScene.contentWindow?.factory) capApply();
}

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
  document.body.style.overflow = "hidden";
  window.setTimeout(() => document.querySelector("#company")?.focus(), 50);
}

function closeDialog() {
  if (!dialog) return;
  if (typeof dialog.close === "function") dialog.close();
  else dialog.removeAttribute("open");
  document.body.style.overflow = "";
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
  document.body.style.overflow = "";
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

async function initLiquidGlass() {
  const canvas = document.querySelector("#liquid-canvas");
  const stage = document.querySelector("#liquid-stage");
  const cursor = document.querySelector(".glass-cursor");
  if (!canvas || !stage) return;
  if (stage.querySelector(".stage-scene")) return;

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
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  scene.environment = pmremGenerator.fromScene(room, 0.04).texture;
  room.dispose?.();

  const architectureTexture = new THREE.TextureLoader().load(
    "./assets/site-2026/liquid-architecture.jpg",
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    },
  );

  const backgroundUniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uTexture: { value: architectureTexture },
  };

  const backgroundMaterial = new THREE.ShaderMaterial({
    uniforms: backgroundUniforms,
    depthWrite: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uPointer;
      uniform sampler2D uTexture;

      void main() {
        vec2 uv = vUv;
        vec2 warpedUv = uv;
        warpedUv.x += sin(uv.y * 8.0 + uTime * 0.22) * 0.0025 + uPointer.x * 0.005;
        warpedUv.y += sin(uv.x * 6.0 - uTime * 0.18) * 0.0018 + uPointer.y * 0.004;
        vec3 base = texture2D(uTexture, clamp(warpedUv, 0.001, 0.999)).rgb;

        float luminance = dot(base, vec3(0.2126, 0.7152, 0.0722));
        base = mix(vec3(luminance), base, 1.12);
        base = mix(base, vec3(0.07, 0.25, 0.52), 0.06);

        vec2 gridUv = uv * vec2(14.0, 11.0);
        vec2 grid = abs(fract(gridUv) - 0.5) / fwidth(gridUv);
        float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);
        base = mix(base, vec3(0.92, 0.97, 1.0), gridLine * 0.12);

        float vignette = smoothstep(1.05, 0.24, distance(uv, vec2(0.52, 0.48)));
        base *= 0.82 + vignette * 0.18;
        gl_FragColor = vec4(base, 1.0);
      }
    `,
  });

  const background = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backgroundMaterial);
  background.position.z = -3.2;
  scene.add(background);

  const ambient = new THREE.AmbientLight(0xeaf6ff, 1.75);
  scene.add(ambient);

  const key = new THREE.DirectionalLight(0xffffff, 4.2);
  key.position.set(4, 5, 6);
  scene.add(key);

  const blueLight = new THREE.PointLight(0x207cff, 28, 14, 2);
  blueLight.position.set(-3.5, -1.4, 3.6);
  scene.add(blueLight);

  const warmLight = new THREE.PointLight(0xffb45a, 16, 10, 2);
  warmLight.position.set(3.2, 2.6, 2.8);
  scene.add(warmLight);

  const world = new THREE.Group();
  world.rotation.z = -0.06;
  scene.add(world);

  const glassUniforms = {
    uTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
  };

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf8fdff,
    metalness: 0,
    roughness: 0.022,
    transmission: 1,
    thickness: 0.9,
    ior: 1.45,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    iridescence: 0.28,
    iridescenceIOR: 1.35,
    envMapIntensity: 1.7,
    transparent: true,
    opacity: 0.98,
  });

  glassMaterial.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = glassUniforms.uTime;
    shader.uniforms.uPointer = glassUniforms.uPointer;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `
          #include <common>
          uniform float uTime;
          uniform vec2 uPointer;
        `,
      )
      .replace(
        "#include <begin_vertex>",
        `
          vec3 transformed = vec3(position);
          float waveA = sin(position.y * 3.3 + uTime * 1.1) * 0.038;
          float waveB = sin(position.x * 3.8 - uTime * 0.82) * 0.031;
          float waveC = sin((position.x + position.z) * 2.7 + uTime * 0.48) * 0.022;
          float pointerWave = dot(position.xy, uPointer) * 0.014;
          transformed += normal * (waveA + waveB + waveC + pointerWave);
        `,
      );
  };

  const glass = new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 5), glassMaterial);
  glass.scale.set(1.08, 0.95, 1);
  world.add(glass);

  const glassWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.615, 2),
    new THREE.MeshBasicMaterial({
      color: 0xccefff,
      wireframe: true,
      transparent: true,
      opacity: 0.055,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  glassWire.scale.copy(glass.scale);
  world.add(glassWire);

  const orbitRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.02, 0.008, 8, 220),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  orbitRing.rotation.x = 1.03;
  orbitRing.rotation.z = -0.29;
  world.add(orbitRing);

  const nodeGroup = new THREE.Group();
  world.add(nodeGroup);
  const nodeMaterialColors = [0x1769ff, 0x72d5ff, 0x48c8a3, 0xf0ac45, 0xffffff];
  const nodeData = Array.from({ length: 10 }, (_, index) => ({
    radius: 0.72 + (index % 3) * 0.17,
    latitude: (-0.58 + (index * 0.137) % 1.16),
    longitude: index * 0.71,
    speed: 0.12 + (index % 4) * 0.035,
    color: nodeMaterialColors[index % nodeMaterialColors.length],
  }));

  const nodes = nodeData.map((data) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.038, 16, 16),
      new THREE.MeshBasicMaterial({
        color: data.color,
        transparent: true,
        opacity: 0.96,
      }),
    );
    mesh.userData = data;
    nodeGroup.add(mesh);
    return mesh;
  });

  const connectionPositions = new Float32Array(nodes.length * 6);
  const connectionGeometry = new THREE.BufferGeometry();
  connectionGeometry.setAttribute("position", new THREE.BufferAttribute(connectionPositions, 3));
  const connections = new THREE.LineSegments(
    connectionGeometry,
    new THREE.LineBasicMaterial({
      color: 0x77cfff,
      transparent: true,
      opacity: 0.23,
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
    const localX = (event.clientX - rect.left) / rect.width;
    const localY = (event.clientY - rect.top) / rect.height;
    targetPointer.x = (localX - 0.5) * 2;
    targetPointer.y = (localY - 0.5) * 2;

    if (cursor) {
      cursor.style.left = `${localX * 100}%`;
      cursor.style.top = `${localY * 100}%`;
    }
  });

  stage.addEventListener("pointerenter", () => {
    if (cursor) {
      cursor.style.width = "126px";
      cursor.style.height = "126px";
    }
  });

  stage.addEventListener("pointerleave", () => {
    targetPointer.x = 0;
    targetPointer.y = 0;
    if (cursor) {
      cursor.style.width = "96px";
      cursor.style.height = "96px";
    }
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

    const distance = camera.position.z - background.position.z;
    const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance;
    const viewWidth = viewHeight * camera.aspect;
    const imageAspect = 2400 / 3062;
    let planeWidth = viewWidth * 1.08;
    let planeHeight = planeWidth / imageAspect;
    if (planeHeight < viewHeight * 1.08) {
      planeHeight = viewHeight * 1.08;
      planeWidth = planeHeight * imageAspect;
    }
    background.scale.set(planeWidth, planeHeight, 1);
  }

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage);
  resize();

  const clock = new THREE.Clock();
  function animate() {
    window.requestAnimationFrame(animate);
    if (!visible) return;

    const delta = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    pointer.x += (targetPointer.x - pointer.x) * 0.055;
    pointer.y += (targetPointer.y - pointer.y) * 0.055;

    backgroundUniforms.uTime.value = reducedMotion.matches ? 0 : elapsed;
    backgroundUniforms.uPointer.value.set(pointer.x, pointer.y);
    glassUniforms.uTime.value = reducedMotion.matches ? 0 : elapsed;
    glassUniforms.uPointer.value.set(pointer.x, pointer.y);

    if (!reducedMotion.matches) {
      glass.rotation.y += delta * 0.07;
      glass.rotation.x = pointer.y * 0.055;
      glassWire.rotation.copy(glass.rotation);
      orbitRing.rotation.z += delta * 0.045;
      world.rotation.y += delta * 0.028;
    }

    nodeGroup.rotation.y = -glass.rotation.y * 0.65;
    nodes.forEach((node, index) => {
      const data = node.userData;
      const angle = data.longitude + (reducedMotion.matches ? 0 : elapsed * data.speed);
      const cosLatitude = Math.cos(data.latitude);
      node.position.set(
        Math.cos(angle) * data.radius * cosLatitude,
        Math.sin(data.latitude) * data.radius,
        Math.sin(angle) * data.radius * cosLatitude,
      );
      const pulse = 1 + (reducedMotion.matches ? 0 : Math.sin(elapsed * 2 + index) * 0.13);
      node.scale.setScalar(pulse);

      connectionPositions[index * 6] = 0;
      connectionPositions[index * 6 + 1] = 0;
      connectionPositions[index * 6 + 2] = 0;
      connectionPositions[index * 6 + 3] = node.position.x;
      connectionPositions[index * 6 + 4] = node.position.y;
      connectionPositions[index * 6 + 5] = node.position.z;
    });
    connections.geometry.attributes.position.needsUpdate = true;

    camera.position.x += (pointer.x * 0.34 - camera.position.x) * 0.045;
    camera.position.y += (-pointer.y * 0.22 - camera.position.y) * 0.045;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  animate();
}

if ("requestIdleCallback" in window) {
  window.requestIdleCallback(() => initLiquidGlass(), { timeout: 900 });
} else {
  window.setTimeout(initLiquidGlass, 180);
}

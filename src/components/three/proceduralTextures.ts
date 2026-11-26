import * as THREE from "three";

export interface HardwareTextureBundle {
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface SoftwareTextureBundle {
  emissiveMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

/**
 * Generates physically styled PCB traces, milled housing seams, via arrays,
 * and subtle amber telemetry pads for the Hardware sphere.
 */
export function createHardwareTextures(): HardwareTextureBundle {
  const W = 1024;
  const H = 512;

  const bump = createCanvas(W, H);
  const rough = createCanvas(W, H);
  const emissive = createCanvas(W, H);

  // Base metallic dark graphite
  bump.ctx.fillStyle = "#5a5a5a";
  bump.ctx.fillRect(0, 0, W, H);

  rough.ctx.fillStyle = "#686868";
  rough.ctx.fillRect(0, 0, W, H);

  emissive.ctx.fillStyle = "#000000";
  emissive.ctx.fillRect(0, 0, W, H);

  // Milled longitude & latitude chassis seams
  bump.ctx.strokeStyle = "#202020";
  bump.ctx.lineWidth = 3;
  rough.ctx.strokeStyle = "#a5a5a5";
  rough.ctx.lineWidth = 3;

  for (let y = 64; y < H; y += 64) {
    bump.ctx.beginPath();
    bump.ctx.moveTo(0, y);
    bump.ctx.lineTo(W, y);
    bump.ctx.stroke();

    rough.ctx.beginPath();
    rough.ctx.moveTo(0, y);
    rough.ctx.lineTo(W, y);
    rough.ctx.stroke();
  }

  for (let x = 0; x < W; x += 128) {
    bump.ctx.beginPath();
    bump.ctx.moveTo(x, 0);
    bump.ctx.lineTo(x, H);
    bump.ctx.stroke();
  }

  // Deterministic PCB orthogonal + 45-degree bus traces
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 140; i++) {
    const startX = Math.floor(rand() * 64) * 16;
    const startY = Math.floor(rand() * 28 + 2) * 16;
    const segLen = Math.floor(rand() * 5 + 2) * 18;
    const diag = rand() > 0.5 ? 16 : -16;

    bump.ctx.strokeStyle = "#d4d4d4";
    bump.ctx.lineWidth = rand() > 0.7 ? 2.5 : 1.5;
    bump.ctx.beginPath();
    bump.ctx.moveTo(startX, startY);
    bump.ctx.lineTo(startX + segLen, startY);
    bump.ctx.lineTo(startX + segLen + 16, startY + diag);
    bump.ctx.lineTo(startX + segLen + 42, startY + diag);
    bump.ctx.stroke();

    rough.ctx.strokeStyle = "#2b2b2b";
    rough.ctx.lineWidth = 2;
    rough.ctx.beginPath();
    rough.ctx.moveTo(startX, startY);
    rough.ctx.lineTo(startX + segLen, startY);
    rough.ctx.lineTo(startX + segLen + 16, startY + diag);
    rough.ctx.stroke();

    // Via pads
    bump.ctx.fillStyle = "#ffffff";
    bump.ctx.beginPath();
    bump.ctx.arc(startX, startY, 3, 0, Math.PI * 2);
    bump.ctx.arc(startX + segLen + 42, startY + diag, 3, 0, Math.PI * 2);
    bump.ctx.fill();

    // Restrained warm amber or cool industrial white micro-nodes
    if (rand() > 0.76) {
      emissive.ctx.fillStyle = rand() > 0.3 ? "#f59e0b" : "#e4e4e7";
      emissive.ctx.beginPath();
      emissive.ctx.arc(startX + segLen + 42, startY + diag, 2.2, 0, Math.PI * 2);
      emissive.ctx.fill();
    }
  }

  // IC / Microcontroller footprint blocks
  for (let b = 0; b < 18; b++) {
    const bx = Math.floor(rand() * 28 + 1) * 32;
    const by = Math.floor(rand() * 12 + 2) * 32;
    const bw = 28;
    const bh = 22;

    bump.ctx.fillStyle = "#989898";
    bump.ctx.fillRect(bx, by, bw, bh);
    bump.ctx.strokeStyle = "#ffffff";
    bump.ctx.lineWidth = 1;
    bump.ctx.strokeRect(bx, by, bw, bh);

    rough.ctx.fillStyle = "#404040";
    rough.ctx.fillRect(bx, by, bw, bh);

    // Pin rows
    bump.ctx.fillStyle = "#e5e5e5";
    for (let p = 3; p < bw - 2; p += 5) {
      bump.ctx.fillRect(bx + p, by - 3, 2, 3);
      bump.ctx.fillRect(bx + p, by + bh, 2, 3);
    }

    if (b % 3 === 0) {
      emissive.ctx.fillStyle = "#f59e0b";
      emissive.ctx.fillRect(bx + 4, by + 4, 4, 2);
    }
  }

  const bumpMap = new THREE.CanvasTexture(bump.canvas);
  const roughnessMap = new THREE.CanvasTexture(rough.canvas);
  const emissiveMap = new THREE.CanvasTexture(emissive.canvas);

  [bumpMap, roughnessMap, emissiveMap].forEach((tex) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
  });

  return {
    bumpMap,
    roughnessMap,
    emissiveMap,
    dispose: () => {
      bumpMap.dispose();
      roughnessMap.dispose();
      emissiveMap.dispose();
    },
  };
}

/**
 * Generates computational neural lattices, data coordinate grids,
 * and deep blue / violet synaptic nodes for the Software sphere.
 */
export function createSoftwareTextures(): SoftwareTextureBundle {
  const W = 1024;
  const H = 512;

  const emissive = createCanvas(W, H);
  const rough = createCanvas(W, H);

  emissive.ctx.fillStyle = "#040711";
  emissive.ctx.fillRect(0, 0, W, H);

  rough.ctx.fillStyle = "#262626";
  rough.ctx.fillRect(0, 0, W, H);

  // Subtle computational coordinate grid
  emissive.ctx.strokeStyle = "rgba(59, 130, 246, 0.16)";
  emissive.ctx.lineWidth = 1;
  for (let x = 0; x < W; x += 32) {
    emissive.ctx.beginPath();
    emissive.ctx.moveTo(x, 0);
    emissive.ctx.lineTo(x, H);
    emissive.ctx.stroke();
  }
  for (let y = 0; y < H; y += 32) {
    emissive.ctx.beginPath();
    emissive.ctx.moveTo(0, y);
    emissive.ctx.lineTo(W, y);
    emissive.ctx.stroke();
  }

  // Deterministic neural network graph nodes and edges
  let seed = 4242;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const nodes: Array<{ x: number; y: number; tone: string }> = [];
  for (let i = 0; i < 95; i++) {
    nodes.push({
      x: rand() * W,
      y: 44 + rand() * (H - 88),
      tone: rand() > 0.72 ? "#8b5cf6" : rand() > 0.25 ? "#3b82f6" : "#e2e8f0",
    });
  }

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]!;
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j]!;
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const d = Math.hypot(dx, dy);
      if (d < 105) {
        emissive.ctx.strokeStyle =
          a.tone === "#8b5cf6"
            ? "rgba(139, 92, 246, 0.34)"
            : "rgba(59, 130, 246, 0.38)";
        emissive.ctx.lineWidth = 1.2;
        emissive.ctx.beginPath();
        emissive.ctx.moveTo(a.x, a.y);
        emissive.ctx.lineTo(b.x, b.y);
        emissive.ctx.stroke();
      }
    }
  }

  nodes.forEach((node) => {
    emissive.ctx.fillStyle = node.tone;
    emissive.ctx.beginPath();
    emissive.ctx.arc(node.x, node.y, 2.4, 0, Math.PI * 2);
    emissive.ctx.fill();

    rough.ctx.fillStyle = "#101010";
    rough.ctx.beginPath();
    rough.ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
    rough.ctx.fill();
  });

  // Subtle algorithmic token dashes (abstracted computational telemetry)
  emissive.ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  for (let k = 0; k < 60; k++) {
    const x = rand() * W;
    const y = 32 + rand() * (H - 64);
    emissive.ctx.fillRect(x, y, 6 + rand() * 14, 1.5);
  }

  const emissiveMap = new THREE.CanvasTexture(emissive.canvas);
  const roughnessMap = new THREE.CanvasTexture(rough.canvas);

  [emissiveMap, roughnessMap].forEach((tex) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
  });

  return {
    emissiveMap,
    roughnessMap,
    dispose: () => {
      emissiveMap.dispose();
      roughnessMap.dispose();
    },
  };
}

'use strict';
function initializeBackground() {
  const canvas = ELEMENTS.canvas;
  const palettes = [
    [
      ['rgba(155,134,168,.88)', 'rgba(232,220,242,.95)', '#fff'],
      ['rgba(176,132,158,.86)', 'rgba(244,212,228,.95)', '#fff8fb'],
      ['rgba(146,136,176,.86)', 'rgba(222,214,244,.95)', '#fcfaff'],
      ['rgba(166,142,158,.86)', 'rgba(238,220,232,.95)', '#fff']
    ],
    [
      ['rgba(38,30,58,.92)', 'rgba(84,68,118,.95)', '#b8a8dc'],
      ['rgba(48,28,54,.92)', 'rgba(106,66,104,.95)', '#dfb0cf'],
      ['rgba(34,32,64,.92)', 'rgba(76,72,128,.95)', '#b4b0e6'],
      ['rgba(44,32,56,.92)', 'rgba(96,72,114,.95)', '#ceb4d8']
    ]
  ];

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  const TWO_PI = Math.PI * 2;
  const HALF_PI = Math.PI * 0.5;

  let width = 0;
  let height = 0;
  let hairCount = 0;

  let hairX;
  let hairY;
  let hairAngle;
  let hairVelocity;
  let hairBaseAngle;
  let hairScale;
  let hairPalette;
  let hairCos;
  let hairSin;
  let hairIsMoving;

  const CELL_SIZE = 64;
  let gridCols = 0;
  let gridRows = 0;
  let gridHeads;
  let gridNext;

  let pointerX = -999;
  let pointerY = -999;
  let pointerVelocityX = 0;
  let pointerVelocityY = 0;
  let pointerDown = false;
  let frameId = 0;
  let dirty = true;

  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false });
  let useWebGL = false;
  let glProgram = null;
  let instExt = null;
  let instanceData = null;
  let instanceBuffer = null;
  let atlasTexture = null;
  let uResLoc = null;
  let uSpriteSizeLoc = null;

  let context2d = null;
  let sprites2d = [];
  let spriteOffsetX = 0;
  let spriteOffsetY = 0;

  function buildAtlasCanvas(isDark) {
    const spriteW = 32;
    const spriteH = 80;
    const scale = pixelRatio;
    const atlas = document.createElement('canvas');
    atlas.width = spriteW * 4 * scale;
    atlas.height = spriteH * scale;
    const ctx = atlas.getContext('2d');
    ctx.scale(scale, scale);

    const strands = [
      [-4.2, 68, -3.5, 14, 1.9],
      [-1.4, 73, -1.2, 4, 2.1],
      [1.6, 71, 2.2, 8, 1.9],
      [4.1, 66, 4.5, 17, 1.7]
    ];

    const shadowColor = isDark ? 'rgba(10,7,18,.34)' : 'rgba(92,72,110,.16)';

    palettes[Number(isDark)].forEach((palette, pIdx) => {
      const baseX = pIdx * spriteW + 16;

      for (let s = 0; s < strands.length; s++) {
        const [offsetX, bottomY, bend, topY, strandWidth] = strands[s];
        const bottomX = baseX + offsetX;
        const topX = bottomX + bend;
        const middleY = (bottomY + topY) * 0.5;
        const middleX = bottomX + bend * 0.48;

        const gradient = ctx.createLinearGradient(0, bottomY, 0, topY);
        for (let i = 0; i < palette.length; i++) {
          gradient.addColorStop(Math.min(i * 0.48, 1), palette[i]);
        }

        ctx.fillStyle = shadowColor;
        ctx.beginPath();
        ctx.moveTo(bottomX - strandWidth * 0.5 + 1.2, bottomY);
        ctx.quadraticCurveTo(middleX - strandWidth * 0.28 + 1.2, middleY, topX + 1.2 * 0.7, topY + 2);
        ctx.quadraticCurveTo(middleX + strandWidth * 0.28 + 1.2, middleY, bottomX + strandWidth * 0.5 + 1.2, bottomY);
        ctx.fill();

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(bottomX - strandWidth * 0.5, bottomY);
        ctx.quadraticCurveTo(middleX - strandWidth * 0.28, middleY, topX, topY);
        ctx.quadraticCurveTo(middleX + strandWidth * 0.28, middleY, bottomX + strandWidth * 0.5, bottomY);
        ctx.fill();
      }
    });

    return atlas;
  }

  function initWebGL() {
    if (!gl) return false;
    instExt = gl.getExtension('ANGLE_instanced_arrays');
    if (!instExt) return false;

    const vsSource = `
      attribute vec2 aQuad;
      attribute vec4 aPosScalePal;
      attribute vec2 aCosSin;
      uniform vec2 uResolution;
      uniform vec2 uSpriteSize;
      varying vec2 vUv;

      void main() {
        vec2 pos = aPosScalePal.xy;
        float scale = aPosScalePal.z;
        float pal = aPosScalePal.w;

        vec2 local = vec2(
          (aQuad.x - 0.5) * uSpriteSize.x,
          (aQuad.y - (73.0 / 80.0)) * uSpriteSize.y
        ) * scale;

        vec2 rotated = vec2(
          local.x * aCosSin.x - local.y * aCosSin.y,
          local.x * aCosSin.y + local.y * aCosSin.x
        );

        vec2 world = pos + rotated;
        vec2 clip = (world / uResolution) * 2.0 - 1.0;
        gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);

        vUv = vec2((pal + aQuad.x) * 0.25, aQuad.y);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform sampler2D uAtlas;
      varying vec2 vUv;

      void main() {
        gl_FragColor = texture2D(uAtlas, vUv);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return false;

    glProgram = gl.createProgram();
    gl.attachShader(glProgram, vs);
    gl.attachShader(glProgram, fs);
    gl.linkProgram(glProgram);
    if (!gl.getProgramParameter(glProgram, gl.LINK_STATUS)) return false;

    gl.useProgram(glProgram);

    const quadVerts = new Float32Array([
      0, 0,
      1, 0,
      0, 1,
      0, 1,
      1, 0,
      1, 1
    ]);

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, quadVerts, gl.STATIC_DRAW);

    const aQuadLoc = gl.getAttribLocation(glProgram, 'aQuad');
    gl.enableVertexAttribArray(aQuadLoc);
    gl.vertexAttribPointer(aQuadLoc, 2, gl.FLOAT, false, 0, 0);

    instanceBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);

    const aPosScalePalLoc = gl.getAttribLocation(glProgram, 'aPosScalePal');
    const aCosSinLoc = gl.getAttribLocation(glProgram, 'aCosSin');

    gl.enableVertexAttribArray(aPosScalePalLoc);
    gl.vertexAttribPointer(aPosScalePalLoc, 4, gl.FLOAT, false, 24, 0);
    instExt.vertexAttribDivisorANGLE(aPosScalePalLoc, 1);

    gl.enableVertexAttribArray(aCosSinLoc);
    gl.vertexAttribPointer(aCosSinLoc, 2, gl.FLOAT, false, 24, 16);
    instExt.vertexAttribDivisorANGLE(aCosSinLoc, 1);

    uResLoc = gl.getUniformLocation(glProgram, 'uResolution');
    uSpriteSizeLoc = gl.getUniformLocation(glProgram, 'uSpriteSize');
    gl.uniform2f(uSpriteSizeLoc, 32.0, 80.0);

    atlasTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    return true;
  }

  useWebGL = initWebGL();
  if (!useWebGL) {
    context2d = canvas.getContext('2d', { alpha: true });
  }

  function createSprites(isDark) {
    if (useWebGL) {
      const atlas = buildAtlasCanvas(isDark);
      gl.bindTexture(gl.TEXTURE_2D, atlasTexture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    } else {
      const spriteW = Math.ceil(26 * pixelRatio);
      const spriteH = Math.ceil(76 * pixelRatio);
      spriteOffsetX = -13 * pixelRatio;
      spriteOffsetY = -73 * pixelRatio;

      sprites2d = palettes[Number(isDark)].map((palette) => {
        const sprite = document.createElement('canvas');
        sprite.width = spriteW;
        sprite.height = spriteH;
        const spriteContext = sprite.getContext('2d');
        spriteContext.scale(pixelRatio, pixelRatio);

        const strands = [
          [-4.2, 68, -3.5, 14, 1.9],
          [-1.4, 73, -1.2, 4, 2.1],
          [1.6, 71, 2.2, 8, 1.9],
          [4.1, 66, 4.5, 17, 1.7]
        ];

        const shadowColor = isDark ? 'rgba(10,7,18,.34)' : 'rgba(92,72,110,.16)';

        for (let s = 0; s < strands.length; s++) {
          const [offsetX, bottomY, bend, topY, strandWidth] = strands[s];
          const bottomX = 13 + offsetX;
          const topX = bottomX + bend;
          const middleY = (bottomY + topY) * 0.5;
          const middleX = bottomX + bend * 0.48;

          const gradient = spriteContext.createLinearGradient(0, bottomY, 0, topY);
          for (let i = 0; i < palette.length; i++) {
            gradient.addColorStop(Math.min(i * 0.48, 1), palette[i]);
          }

          spriteContext.fillStyle = shadowColor;
          spriteContext.beginPath();
          spriteContext.moveTo(bottomX - strandWidth * 0.5 + 1.2, bottomY);
          spriteContext.quadraticCurveTo(middleX - strandWidth * 0.28 + 1.2, middleY, topX + 1.2 * 0.7, topY + 2);
          spriteContext.quadraticCurveTo(middleX + strandWidth * 0.28 + 1.2, middleY, bottomX + strandWidth * 0.5 + 1.2, bottomY);
          spriteContext.fill();

          spriteContext.fillStyle = gradient;
          spriteContext.beginPath();
          spriteContext.moveTo(bottomX - strandWidth * 0.5, bottomY);
          spriteContext.quadraticCurveTo(middleX - strandWidth * 0.28, middleY, topX, topY);
          spriteContext.quadraticCurveTo(middleX + strandWidth * 0.28, middleY, bottomX + strandWidth * 0.5, bottomY);
          spriteContext.fill();
        }

        return sprite;
      });
    }

    dirty = true;
    scheduleRender();
  }

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    const scaledW = Math.round(width * pixelRatio);
    const scaledH = Math.round(height * pixelRatio);

    canvas.width = scaledW;
    canvas.height = scaledH;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    if (useWebGL) {
      gl.viewport(0, 0, scaledW, scaledH);
      gl.useProgram(glProgram);
      gl.uniform2f(uResLoc, width, height);
    }

    const spacing = width < 520 ? 11 : 12;
    const columns = Math.ceil((width + 40) / spacing);
    const rows = Math.ceil((height + 60) / spacing);
    hairCount = columns * rows;

    hairX = new Float32Array(hairCount);
    hairY = new Float32Array(hairCount);
    hairAngle = new Float32Array(hairCount);
    hairVelocity = new Float32Array(hairCount);
    hairBaseAngle = new Float32Array(hairCount);
    hairScale = new Float32Array(hairCount);
    hairPalette = new Uint8Array(hairCount);
    hairCos = new Float32Array(hairCount);
    hairSin = new Float32Array(hairCount);
    hairIsMoving = new Uint8Array(hairCount);

    if (useWebGL) {
      instanceData = new Float32Array(hairCount * 6);
    }

    gridCols = Math.ceil((width + 100) / CELL_SIZE);
    gridRows = Math.ceil((height + 120) / CELL_SIZE);
    gridHeads = new Int32Array(gridCols * gridRows).fill(-1);
    gridNext = new Int32Array(hairCount).fill(-1);

    for (let row = 0, index = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1, index += 1) {
        const x = column * spacing + (Math.random() - 0.5) * spacing * 0.85;
        const y = row * spacing + (Math.random() - 0.5) * spacing * 0.75;
        const angle = 0.42
          + Math.sin(x * 0.0045 + y * 0.003) * 0.16
          + (Math.random() - 0.5) * 0.14;
        const scale = 0.86 + Math.random() * 0.32;
        const pal = (Math.random() * 4) | 0;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        hairX[index] = x;
        hairY[index] = y;
        hairAngle[index] = angle;
        hairBaseAngle[index] = angle;
        hairScale[index] = scale;
        hairPalette[index] = pal;

        if (useWebGL) {
          hairCos[index] = cos;
          hairSin[index] = sin;
          const base = index * 6;
          instanceData[base] = x;
          instanceData[base + 1] = y;
          instanceData[base + 2] = scale;
          instanceData[base + 3] = pal;
          instanceData[base + 4] = cos;
          instanceData[base + 5] = sin;
        } else {
          hairCos[index] = cos * scale;
          hairSin[index] = sin * scale;
        }

        const gx = Math.max(0, Math.min(gridCols - 1, ((x + 40) / CELL_SIZE) | 0));
        const gy = Math.max(0, Math.min(gridRows - 1, ((y + 40) / CELL_SIZE) | 0));
        const cellIndex = gy * gridCols + gx;
        gridNext[index] = gridHeads[cellIndex];
        gridHeads[cellIndex] = index;
      }
    }

    if (useWebGL) {
      gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, instanceData, gl.DYNAMIC_DRAW);
    }

    dirty = true;
    scheduleRender();
  }

  function scheduleRender() {
    if (frameId) return;
    frameId = window.requestAnimationFrame(render);
  }

  function render() {
    frameId = 0;
    if (!dirty) return;

    const radius = pointerDown ? 165 : 130;
    const radiusSquared = radius * radius;
    const pointerSpeed = Math.hypot(pointerVelocityX, pointerVelocityY);
    const hasPointerMovement = pointerSpeed > 0.7;
    const pointerAngle = hasPointerMovement ? Math.atan2(pointerVelocityY, pointerVelocityX) : 0;
    const strengthMultiplier = pointerDown ? 1.1 : 1.6;
    const speedFactor = pointerDown ? 1 : Math.min(1, pointerSpeed * 0.08);
    const invRadius = 1 / radius;
    let hasMotion = false;

    if (pointerX > -500 && pointerY > -500 && (hasPointerMovement || pointerDown)) {
      const minCol = Math.max(0, ((pointerX - radius + 40) / CELL_SIZE) | 0);
      const maxCol = Math.min(gridCols - 1, ((pointerX + radius + 40) / CELL_SIZE) | 0);
      const minRow = Math.max(0, ((pointerY - radius + 40) / CELL_SIZE) | 0);
      const maxRow = Math.min(gridRows - 1, ((pointerY + radius + 40) / CELL_SIZE) | 0);

      for (let r = minRow; r <= maxRow; r++) {
        const rowOffset = r * gridCols;
        for (let c = minCol; c <= maxCol; c++) {
          let index = gridHeads[rowOffset + c];
          while (index !== -1) {
            const deltaX = hairX[index] - pointerX;
            const deltaY = hairY[index] - pointerY;
            const distanceSquared = deltaX * deltaX + deltaY * deltaY;

            if (distanceSquared < radiusSquared) {
              const strength = (1 - Math.sqrt(distanceSquared) * invRadius) * strengthMultiplier * speedFactor;
              const targetAngle = (hasPointerMovement ? pointerAngle : Math.atan2(deltaY, deltaX)) + HALF_PI;
              let difference = targetAngle - hairAngle[index];

              if (difference > Math.PI) difference -= TWO_PI;
              else if (difference < -Math.PI) difference += TWO_PI;

              hairVelocity[index] += difference * 0.28 * strength;
              hairIsMoving[index] = 1;
            }
            index = gridNext[index];
          }
        }
      }
    }

    if (useWebGL) {
      let minDirtyIdx = hairCount;
      let maxDirtyIdx = -1;

      for (let index = 0; index < hairCount; index++) {
        if (hairIsMoving[index] === 0) continue;

        let angle = hairAngle[index];
        let velocity = hairVelocity[index];
        const baseAngle = hairBaseAngle[index];
        const diffBase = baseAngle - angle;

        if (Math.abs(diffBase) > 0.0015 || Math.abs(velocity) > 0.0015) {
          velocity = (velocity + diffBase * 0.15) * 0.74;
          angle += velocity;
          hairAngle[index] = angle;
          hairVelocity[index] = velocity;

          const cos = Math.cos(angle);
          const sin = Math.sin(angle);
          const base = index * 6;
          instanceData[base + 4] = cos;
          instanceData[base + 5] = sin;

          if (index < minDirtyIdx) minDirtyIdx = index;
          if (index > maxDirtyIdx) maxDirtyIdx = index;
          hasMotion = true;
        } else {
          hairAngle[index] = baseAngle;
          hairVelocity[index] = 0;
          hairIsMoving[index] = 0;

          const base = index * 6;
          instanceData[base + 4] = Math.cos(baseAngle);
          instanceData[base + 5] = Math.sin(baseAngle);

          if (index < minDirtyIdx) minDirtyIdx = index;
          if (index > maxDirtyIdx) maxDirtyIdx = index;
        }
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (maxDirtyIdx >= minDirtyIdx) {
        gl.bindBuffer(gl.ARRAY_BUFFER, instanceBuffer);
        gl.bufferSubData(
          gl.ARRAY_BUFFER,
          minDirtyIdx * 24,
          instanceData.subarray(minDirtyIdx * 6, (maxDirtyIdx + 1) * 6)
        );
      }

      instExt.drawArraysInstancedANGLE(gl.TRIANGLES, 0, 6, hairCount);
    } else {
      context2d.setTransform(1, 0, 0, 1, 0, 0);
      context2d.clearRect(0, 0, canvas.width, canvas.height);

      for (let index = 0; index < hairCount; index++) {
        let cos = hairCos[index];
        let sin = hairSin[index];

        if (hairIsMoving[index] === 1) {
          let angle = hairAngle[index];
          let velocity = hairVelocity[index];
          const baseAngle = hairBaseAngle[index];
          const diffBase = baseAngle - angle;

          if (Math.abs(diffBase) > 0.0015 || Math.abs(velocity) > 0.0015) {
            velocity = (velocity + diffBase * 0.15) * 0.74;
            angle += velocity;
            hairAngle[index] = angle;
            hairVelocity[index] = velocity;

            const scale = hairScale[index];
            cos = Math.cos(angle) * scale;
            sin = Math.sin(angle) * scale;
            hairCos[index] = cos;
            hairSin[index] = sin;
            hasMotion = true;
          } else {
            hairAngle[index] = baseAngle;
            hairVelocity[index] = 0;
            hairIsMoving[index] = 0;

            const scale = hairScale[index];
            cos = Math.cos(baseAngle) * scale;
            sin = Math.sin(baseAngle) * scale;
            hairCos[index] = cos;
            hairSin[index] = sin;
          }
        }

        context2d.setTransform(
          cos, sin, -sin, cos,
          hairX[index] * pixelRatio,
          hairY[index] * pixelRatio
        );
        context2d.drawImage(sprites2d[hairPalette[index]], spriteOffsetX, spriteOffsetY);
      }
    }

    dirty = !reducedMotion && (hasMotion || pointerDown);
    pointerVelocityX *= 0.75;
    pointerVelocityY *= 0.75;

    if (dirty) scheduleRender();
  }

  function handlePointerMove(event) {
    if (pointerX > -500) {
      pointerVelocityX = (event.clientX - pointerX) * 0.75;
      pointerVelocityY = (event.clientY - pointerY) * 0.75;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    dirty = true;
    scheduleRender();
  }

  function handlePointerDown(event) {
    pointerDown = true;
    handlePointerMove(event);
  }

  function handlePointerUp() {
    pointerDown = false;
    pointerVelocityX = 0;
    pointerVelocityY = 0;
    dirty = true;
    scheduleRender();
  }

  window.addEventListener('pointermove', handlePointerMove, { passive: true });
  window.addEventListener('pointerdown', handlePointerDown, { passive: true });
  window.addEventListener('pointerup', handlePointerUp, { passive: true });
  window.addEventListener('pointercancel', handlePointerUp, { passive: true });
  window.addEventListener('blur', handlePointerUp);
  window.addEventListener('resize', resizeCanvas, { passive: true });

  rebuildFur = createSprites;
  resizeCanvas();
  createSprites(state.darkMode);
}



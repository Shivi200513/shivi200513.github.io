{
  const $ = (i) => document.getElementById(i),
    still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const el = (t, s) => {
    const e = document.createElement(t);
    e.textContent = s;
    return e;
  };
  const tape = [
    "Java",
    "C++",
    "Python",
    "JavaScript",
    "HTML",
    "Flask",
    "pytest",
    "GitHub",
    "Valgrind",
    "Jupyter",
    "Google Colab",
  ];
  for (let i = 0; i < 2; i++) {
    const u = el("ul", "");
    u.append(...tape.map((t) => el("li", t)));
    if (i) u.setAttribute("aria-hidden", "true");
    $("tape").firstChild.append(u);
  }

  /* ---------- Color looks ---------- */
  const P = {
      bg: "#fbd3e0",
      card: "#fff1f6",
      edge: "#eba6bd",
      ink: "#3b1424",
      soft: "#7a4458",
      hot: "#ffb59a",
      sun: "#9c2a47",
      mid: "#f7bccf",
      deep: "#ee8fab",
      leaf: "#b5d8ae",
      crest: "#fff0c8",
      paper: "#fff6f9",
      side: "#e4587a",
      floor: "#f29db8",
    },
    paints = [];
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
    mix = (a, b, t) => {
      a = rgb(a);
      b = rgb(b);
      return a.map((v, i) => v + (b[i] - v) * t);
    };
  const css = (c, a = 1) => `rgba(${c.map(Math.round)},${a})`;
  const tint = (m, k) => {
    const f = () => {
      m.color.set(typeof k === "string" ? P[k] : k());
      m.color.convertSRGBToLinear();
    };
    paints.push(f);
    f();
    return m;
  }; // true color under the lights
  const vec = (k, t, j) => {
    const u = { value: new window.THREE.Vector3() },
      f = () => u.value.fromArray((t ? mix(P[k], P[j], t) : rgb(P[k])).map((v) => v / 255));
    paints.push(f);
    f();
    return u;
  };

  document.documentElement.classList.add("js");
  const seen = new IntersectionObserver(
    (es) => {
      for (const e of es) e.target.classList.toggle("in", e.isIntersecting);
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".slide").forEach((s) => seen.observe(s));
  const mid = new IntersectionObserver(
    (es) => {
      for (const e of es)
        if (e.isIntersecting)
          document
            .querySelectorAll("#dots a")
            .forEach((a) => a.classList.toggle("now", a.hash === "#" + e.target.id));
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  document.querySelectorAll(".slide").forEach((s) => mid.observe(s));
  // Drawing for the Processing4 tile
  $("art").innerHTML = Array.from(
    { length: 44 },
    (_, i) =>
      `<ellipse cx="150" cy="75" rx="${112 - i * 0.6}" ry="${20 + i * 0.5}" transform="rotate(${(i * 180) / 44} 150 75)" stroke="var(--${["hot", "sun", "ink", "deep"][i % 4]})" stroke-width="1.1"/>`,
  ).join("");
  // Project pages
  const order = [...document.querySelectorAll(".tile")].map((t) => t.dataset.open),
    names = order.map((o) => $("d-" + o).querySelector("h2").textContent);
  const show = (o) => {
    const d = $("d-" + o);
    d.showModal();
    d.scrollTop = 0;
  };
  order.forEach((o, i) => {
    const d = $("d-" + o),
      box = el("div", ""),
      bar = el("div", ""),
      b = el("button", "Back to projects"),
      n = el("div", ""),
      j = (i + 1) % order.length,
      nb = el("button", "Next: " + names[j]);
    box.className = "in-d";
    box.append(...d.childNodes);
    bar.className = "bar";
    bar.append(b);
    n.className = "next";
    nb.className = "btn main";
    n.append(nb);
    box.append(n);
    d.append(bar, box);
    b.onclick = () => d.close();
    nb.onclick = () => {
      d.close();
      show(order[j]);
    };
  });
  for (const t of document.querySelectorAll(".tile")) {
    t.onclick = () => show(t.dataset.open);
    t.addEventListener("pointermove", (e) => {
      if (still || e.pointerType !== "mouse") return;
      const r = t.getBoundingClientRect();
      t.style.transform = `perspective(900px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 16}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 16}deg)`;
    });
    t.addEventListener("pointerleave", () => (t.style.transform = ""));
  }
  /* ---------- 3D set-up ---------- */
  const glyphs = {
    S: {
      w: 0.788,
      d: [
        ["M", 0.0, 0.246],
        ["L", 0.236, 0.246],
        ["Q", 0.24, 0.22, 0.2615, 0.2005],
        ["Q", 0.283, 0.181, 0.32, 0.1705],
        ["Q", 0.357, 0.16, 0.407, 0.16],
        ["Q", 0.476, 0.16, 0.5145, 0.176],
        ["Q", 0.553, 0.192, 0.553, 0.225],
        ["Q", 0.553, 0.248, 0.531, 0.2625],
        ["Q", 0.509, 0.277, 0.444, 0.282],
        ["L", 0.312, 0.293],
        ["Q", 0.15, 0.305, 0.0775, 0.3635],
        ["Q", 0.005, 0.422, 0.005, 0.521],
        ["Q", 0.005, 0.602, 0.052, 0.6565],
        ["Q", 0.099, 0.711, 0.183, 0.739],
        ["Q", 0.267, 0.767, 0.381, 0.767],
        ["Q", 0.491, 0.767, 0.5765, 0.736],
        ["Q", 0.662, 0.705, 0.7125, 0.6485],
        ["Q", 0.763, 0.592, 0.768, 0.517],
        ["L", 0.532, 0.517],
        ["Q", 0.528, 0.539, 0.5095, 0.5555],
        ["Q", 0.491, 0.572, 0.457, 0.581],
        ["Q", 0.423, 0.59, 0.376, 0.59],
        ["Q", 0.314, 0.59, 0.2775, 0.575],
        ["Q", 0.241, 0.56, 0.241, 0.53],
        ["Q", 0.241, 0.508, 0.2625, 0.494],
        ["Q", 0.284, 0.48, 0.342, 0.475],
        ["L", 0.487, 0.463],
        ["Q", 0.595, 0.455, 0.6615, 0.4295],
        ["Q", 0.728, 0.404, 0.758, 0.3605],
        ["Q", 0.788, 0.317, 0.788, 0.251],
        ["Q", 0.788, 0.171, 0.74, 0.1105],
        ["Q", 0.692, 0.05, 0.6055, 0.0165],
        ["Q", 0.519, -0.017, 0.403, -0.017],
        ["Q", 0.284, -0.017, 0.194, 0.016],
        ["Q", 0.104, 0.049, 0.053, 0.1085],
        ["Q", 0.002, 0.168, 0.0, 0.246],
      ],
    },
    H: {
      w: 0.817,
      d: [
        ["M", 0.0, 0.75],
        ["L", 0.233, 0.75],
        ["L", 0.233, 0.485],
        ["L", 0.584, 0.485],
        ["L", 0.584, 0.75],
        ["L", 0.817, 0.75],
        ["L", 0.817, 0.0],
        ["L", 0.584, 0.0],
        ["L", 0.584, 0.279],
        ["L", 0.233, 0.279],
        ["L", 0.233, 0.0],
        ["L", 0.0, 0.0],
      ],
    },
    cap: 0.75,
    I: {
      w: 0.233,
      d: [
        ["M", 0.0, 0.75],
        ["L", 0.233, 0.75],
        ["L", 0.233, 0.0],
        ["L", 0.0, 0.0],
      ],
    },
    V: {
      w: 0.953,
      d: [
        ["M", 0.479, 0.218],
        ["L", 0.709, 0.75],
        ["L", 0.953, 0.75],
        ["L", 0.609, 0.0],
        ["L", 0.344, 0.0],
        ["L", 0.0, 0.75],
        ["L", 0.249, 0.75],
      ],
    },
    A: {
      w: 0.979,
      d: [
        ["M", 0.643, 0.75],
        ["L", 0.979, 0.0],
        ["L", 0.73, 0.0],
        ["L", 0.673, 0.135],
        ["L", 0.305, 0.135],
        ["L", 0.248, 0.0],
        ["L", 0.0, 0.0],
        ["L", 0.335, 0.75],
        ["M", 0.595, 0.321],
        ["L", 0.489, 0.574],
        ["L", 0.383, 0.321],
      ],
    },
    N: {
      w: 0.854,
      d: [
        ["M", 0.628, 0.265],
        ["L", 0.628, 0.75],
        ["L", 0.854, 0.75],
        ["L", 0.854, 0.0],
        ["L", 0.562, 0.0],
        ["L", 0.225, 0.5],
        ["L", 0.225, 0.0],
        ["L", 0.0, 0.0],
        ["L", 0.0, 0.75],
        ["L", 0.301, 0.75],
      ],
    },
    G: {
      w: 0.884,
      d: [
        ["M", 0.48, 0.233],
        ["L", 0.48, 0.395],
        ["L", 0.884, 0.395],
        ["L", 0.884, 0.0],
        ["L", 0.721, 0.0],
        ["L", 0.71, 0.09],
        ["Q", 0.709, 0.088, 0.707, 0.087],
        ["Q", 0.661, 0.038, 0.591, 0.0105],
        ["Q", 0.521, -0.017, 0.427, -0.017],
        ["Q", 0.339, -0.017, 0.262, 0.0085],
        ["Q", 0.185, 0.034, 0.126, 0.0835],
        ["Q", 0.067, 0.133, 0.0335, 0.206],
        ["Q", 0.0, 0.279, 0.0, 0.375],
        ["Q", 0.0, 0.471, 0.0335, 0.544],
        ["Q", 0.067, 0.617, 0.1275, 0.6665],
        ["Q", 0.188, 0.716, 0.2675, 0.7415],
        ["Q", 0.347, 0.767, 0.439, 0.767],
        ["Q", 0.566, 0.767, 0.6575, 0.729],
        ["Q", 0.749, 0.691, 0.805, 0.624],
        ["Q", 0.861, 0.557, 0.877, 0.47],
        ["L", 0.643, 0.47],
        ["Q", 0.634, 0.503, 0.6055, 0.5265],
        ["Q", 0.577, 0.55, 0.535, 0.5625],
        ["Q", 0.493, 0.575, 0.441, 0.575],
        ["Q", 0.377, 0.575, 0.3305, 0.553],
        ["Q", 0.284, 0.531, 0.259, 0.487],
        ["Q", 0.234, 0.443, 0.234, 0.375],
        ["Q", 0.234, 0.307, 0.2615, 0.261],
        ["Q", 0.289, 0.215, 0.3405, 0.192],
        ["Q", 0.392, 0.169, 0.462, 0.169],
        ["Q", 0.53, 0.169, 0.583, 0.187],
        ["Q", 0.63, 0.203, 0.66, 0.233],
      ],
    },
    M: {
      w: 1.126,
      d: [
        ["M", 1.126, 0.75],
        ["L", 1.126, 0.0],
        ["L", 0.904, 0.0],
        ["L", 0.904, 0.547],
        ["L", 0.679, 0.0],
        ["L", 0.447, 0.0],
        ["L", 0.221, 0.546],
        ["L", 0.221, 0.0],
        ["L", 0.0, 0.0],
        ["L", 0.0, 0.75],
        ["L", 0.359, 0.75],
        ["L", 0.563, 0.231],
        ["L", 0.766, 0.75],
      ],
    },
    T: {
      w: 0.789,
      d: [
        ["M", 0.0, 0.75],
        ["L", 0.789, 0.75],
        ["L", 0.789, 0.543],
        ["L", 0.511, 0.543],
        ["L", 0.511, 0.0],
        ["L", 0.278, 0.0],
        ["L", 0.278, 0.543],
        ["L", 0.0, 0.543],
      ],
    },
    L: {
      w: 0.687,
      d: [
        ["M", 0.233, 0.75],
        ["L", 0.233, 0.207],
        ["L", 0.687, 0.207],
        ["L", 0.687, 0.0],
        ["L", 0.0, 0.0],
        ["L", 0.0, 0.75],
      ],
    },
  };
  const ok3d = (() => {
    try {
      return !!window.THREE && !!document.createElement("canvas").getContext("webgl");
    } catch {
      return false;
    }
  })();
  if (!ok3d) document.body.classList.add("flat");
  const T3 = window.THREE,
    scenes = [];
  let S0;
  function scene3(id, fov, tick) {
    // one renderer per canvas, drawn only while it is on screen
    const cv = $(id),
      r = new T3.WebGLRenderer({
        canvas: cv,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    r.setPixelRatio(Math.min(innerWidth < 800 ? 1.6 : 1.75, devicePixelRatio || 1));
    r.outputEncoding = T3.sRGBEncoding;
    const s = {
      cv,
      r,
      scene: new T3.Scene(),
      cam: new T3.PerspectiveCamera(fov, 1, 1, 900),
      on: false,
      W: 1,
      H: 1,
      tick,
      fit() {},
    };
    const size = () => {
      const w = cv.clientWidth,
        h = cv.clientHeight;
      if (!w || !h || (w === s.W && h === s.H)) return;
      s.W = w;
      s.H = h;
      r.setSize(w, h, false);
      s.cam.aspect = w / h;
      s.cam.updateProjectionMatrix();
      s.fit();
    };
    s.size = size;
    new ResizeObserver(size).observe(cv);
    new IntersectionObserver((e) => {
      s.on = e[e.length - 1].isIntersecting;
    }).observe(cv);
    scenes.push(s);
    return s;
  }
  function shine(s) {
    // soft studio reflections for the glossy materials
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 128;
    const g = c.getContext("2d"),
      p = new T3.PMREMGenerator(s.r);
    const f = () => {
      const f = g.createLinearGradient(0, 0, 0, 128);
      f.addColorStop(0, css(mix(P.ink, P.soft, 0.2)));
      f.addColorStop(0.35, P.deep);
      f.addColorStop(0.6, P.mid);
      f.addColorStop(1, P.bg);
      g.fillStyle = f;
      g.fillRect(0, 0, 256, 128);
      g.fillStyle = "#fff";
      g.fillRect(30, 14, 60, 12);
      g.fillStyle = P.sun;
      g.fillRect(150, 26, 70, 10);
      const t = new T3.CanvasTexture(c);
      t.mapping = T3.EquirectangularReflectionMapping;
      t.encoding = T3.sRGBEncoding;
      s.scene.environment?.dispose();
      s.scene.environment = p.fromEquirectangular(t).texture;
      t.dispose();
    };
    paints.push(f);
    f();
  }
  const boxes = (n, attrs) => {
    const b = new T3.BoxBufferGeometry(1, 1, 1).translate(0, 0.5, 0),
      g = new T3.InstancedBufferGeometry();
    g.index = b.index;
    g.setAttribute("position", b.attributes.position);
    g.setAttribute("normal", b.attributes.normal);
    for (const k in attrs) g.setAttribute(k, new T3.InstancedBufferAttribute(attrs[k], attrs[k].length / n));
    g.instanceCount = n;
    return g;
  };

  /* ---------- Hero: her name, standing in 3D over a quiet sea of blocks ---------- */
  if (ok3d) {
    const LINES = ["SHIVANGI", "MITTAL"],
      GAP = 2.6,
      LEAD = 5,
      BASE = 7,
      C = 1.5,
      nx = 130,
      nz = 100;
    const em = Math.min(
        ...LINES.map((l) => (100 - GAP * (l.length - 1)) / [...l].reduce((a, c) => a + glyphs[c].w, 0)),
      ),
      cap = glyphs.cap * em,
      mid = BASE + cap + LEAD / 2;
    const S = (S0 = scene3("maze", 32, tick)),
      { scene, cam } = S;
    shine(S);
    scene.add(new T3.HemisphereLight(0xffffff, 0x777777, 0.6));
    const key = new T3.DirectionalLight(0xffffff, 0.6);
    key.position.set(-30, 50, 70);
    scene.add(key);
    const rim = tint(new T3.PointLight(0xffffff, 1.3, 120, 1.4), "sun");
    rim.position.set(60, 30, 20);
    scene.add(rim);
    const face = tint(
        new T3.MeshStandardMaterial({ roughness: 0.38, metalness: 0.05, envMapIntensity: 0.25 }),
        "ink",
      ),
      side = tint(
        new T3.MeshStandardMaterial({ roughness: 0.25, metalness: 0.3, envMapIntensity: 0.4 }),
        "side",
      );
    const letters = [];
    LINES.forEach((l, i) => {
      const wide = [...l].reduce((a, c) => a + glyphs[c].w * em + GAP, -GAP);
      let x = -wide / 2;
      for (const c of l) {
        const sp = new T3.ShapePath(),
          w = glyphs[c].w * em;
        for (const [k, ...a] of glyphs[c].d) {
          const v = a.map((n) => n * em);
          k === "M"
            ? sp.moveTo(...v)
            : k === "L"
              ? sp.lineTo(...v)
              : k === "Q"
                ? sp.quadraticCurveTo(...v)
                : k === "C" && sp.bezierCurveTo(...v);
        }
        const g = new T3.ExtrudeGeometry(sp.toShapes(), {
          depth: 6,
          bevelEnabled: true,
          bevelThickness: 0.5,
          bevelSize: 0.25,
          bevelSegments: 4,
          curveSegments: 10,
        });
        g.translate(-w / 2, -cap / 2, -6);
        const o = new T3.Mesh(g, [face, side]);
        o.home = [x + w / 2, BASE + cap / 2 + (1 - i) * (cap + LEAD)];
        o.near = 0;
        scene.add(o);
        letters.push(o);
        x += w + GAP;
      }
    });
    // Soft light behind the name
    const gc = document.createElement("canvas");
    gc.width = gc.height = 128;
    const gt = new T3.CanvasTexture(gc);
    {
      const f = () => {
        const g = gc.getContext("2d"),
          f = g.createRadialGradient(64, 64, 0, 64, 64, 64),
          c = rgb(P.card);
        g.clearRect(0, 0, 128, 128);
        f.addColorStop(0, css(c, 0.8));
        f.addColorStop(0.5, css(c, 0.3));
        f.addColorStop(1, css(c, 0));
        g.fillStyle = f;
        g.fillRect(0, 0, 128, 128);
        gt.needsUpdate = true;
      };
      paints.push(f);
      f();
    }
    const glow = new T3.Sprite(new T3.SpriteMaterial({ map: gt, transparent: true, depthWrite: false }));
    glow.position.set(0, mid, -40);
    glow.scale.set(230, 130, 1);
    scene.add(glow);
    // The floor rolls slowly; a click sends out one ring
    const off = new Float32Array(nx * nz * 2);
    for (let i = 0; i < nx * nz; i++) {
      off[i * 2] = ((i % nx) - nx / 2 + 0.5) * C;
      off[i * 2 + 1] = (((i / nx) | 0) - nz * 0.62 + 0.5) * C;
    }
    const U = {
      t: { value: 0 },
      ring: { value: 999 },
      src: { value: new T3.Vector2() },
      c: { value: C },
      kA: vec("floor"),
      kB: vec("floor", 0.75, "bg"),
      kC: vec("floor", 0.75, "card"),
      kD: vec("bg"),
    };
    const floor = new T3.Mesh(
      boxes(nx * nz, { off }),
      new T3.ShaderMaterial({
        uniforms: U,
        vertexShader: `
attribute vec2 off;uniform vec3 kA,kB,kC,kD;uniform float t,ring,c;uniform vec2 src;varying vec3 col;
void main(){float w=sin(off.x*.07+t*.5)*sin(off.y*.09-t*.4)+.5*sin((off.x+off.y)*.05-t*.35);
 float r=exp(-abs(distance(off,src)-ring)*.14)*exp(-ring*.012);float h=2.2+w*1.3+r*5.;
 float d=length(off/vec2(90.,58.));vec3 k=mix(kA,kB,clamp(d*1.1,0.,1.));
 k=mix(k,kC,clamp(w*.22+r*.8,0.,1.));k*=normal.y>.5?1.:(normal.z>.5?.84:.76);
 col=mix(k,kD,smoothstep(.45,1.,d));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*c*.92+off.x,position.y*h-3.,position.z*c*.92+off.y,1.);}`,
        fragmentShader: "varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}",
      }),
    );
    floor.frustumCulled = false;
    scene.add(floor);
    const t0 = performance.now(),
      ray = new T3.Raycaster(),
      wallP = new T3.Plane(new T3.Vector3(0, 0, 1), 0),
      floorP = new T3.Plane(new T3.Vector3(0, 1, 0), 0),
      hit = new T3.Vector3();
    let px = 0,
      py = 0,
      cx = 0,
      cy = 0,
      aim = null,
      born = -1e6;
    S.fit = () => cam.setViewOffset(S.W, S.H, 0, S.H * (S.W < 820 ? 0.14 : 0.12), S.W, S.H);
    const point = (e) => {
      const r = S.cv.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width) * 2 - 1;
      py = 1 - ((e.clientY - r.top) / r.height) * 2;
      ray.setFromCamera({ x: px, y: py }, cam);
    };
    S.cv.onpointermove = (e) => {
      point(e);
      aim = ray.ray.intersectPlane(wallP, hit) ? [hit.x, hit.y] : null;
    };
    S.cv.onpointerleave = () => {
      aim = null;
      px = py = 0;
    };
    S.cv.onclick = (e) => {
      point(e);
      const h = ray.ray.intersectPlane(floorP, hit);
      U.src.value.set(
        h && Math.abs(h.x) < 90 && h.z > -60 ? h.x : px * 50,
        h && Math.abs(h.x) < 90 && h.z > -60 ? h.z : 0,
      );
      born = performance.now();
    };
    const back = (x) => {
      const c = 1.9;
      return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2;
    };
    function tick(now) {
      const T = still ? 20 : (now - t0) / 1000,
        roll = scrollY / S.H,
        sc = Math.min(1, roll);
      U.t.value = T;
      U.ring.value = still ? 999 : ((now - born) / 1000) * 55;
      letters.forEach((o, i) => {
        const k = Math.min(1, Math.max(0, (T - 0.35 - i * 0.1) / 0.8)),
          away = Math.min(1, Math.max(0, 1.15 - roll * 1.7 - i * 0.02)),
          z = Math.max(0.001, back(k) * away);
        const want =
          aim && !still ? Math.exp(-((o.home[0] - aim[0]) ** 2 + (o.home[1] - aim[1]) ** 2) * 0.006) : 0;
        o.near += (want - o.near) * 0.1; // the letter under the cursor leans out
        o.scale.set(z, z, z);
        o.position.set(o.home[0], o.home[1] - (1 - k) * 14, o.near * 7);
        o.rotation.set((1 - k) * -1.2, (1 - k) * 0.8 + (aim ? (aim[0] - o.home[0]) * 0.012 * o.near : 0), 0);
      });
      glow.material.opacity = Math.min(1, T / 1.5) * (1 - sc);
      if (!still) {
        cx += (px - cx) * 0.05;
        cy += (py - cy) * 0.05;
      }
      S.cv.style.opacity = 1 - Math.min(1, Math.max(0, roll - 0.25) / 0.6) * 0.45;
      const az = cx * 0.22 + (still ? 0 : Math.sin(T * 0.25) * 0.05) + Math.max(0, roll - 1) * 0.5,
        elv = 0.13 + cy * -0.05 + sc * 0.42,
        hf = Math.tan((cam.fov * Math.PI) / 360) * cam.aspect,
        far = ((S.W < 820 ? 54 : 58) / hf) * (1 - sc * 0.35) + 4;
      const y = mid * (1 - sc * 0.8);
      cam.position.set(
        Math.sin(az) * Math.cos(elv) * far,
        y + Math.sin(elv) * far,
        Math.cos(az) * Math.cos(elv) * far,
      );
      cam.lookAt(0, y, 0);
    }
  }

  /* ---------- Pathfinding demo, on its own project page ---------- */
  {
    const cv = $("grid"),
      g = cv.getContext("2d");
    let cols = 0,
      rows = 0,
      C = 1,
      wall,
      start,
      goal,
      W = 0;
    function dijkstra(s, t) {
      const N = cols * rows,
        dist = new Float64Array(N).fill(Infinity),
        prev = new Int32Array(N).fill(-1),
        done = new Uint8Array(N),
        heap = [[0, s]],
        seen = [];
      const push = (v) => {
        let i = heap.push(v) - 1;
        while (i) {
          const p = (i - 1) >> 1;
          if (heap[p][0] <= v[0]) break;
          heap[i] = heap[p];
          i = p;
        }
        heap[i] = v;
      };
      const pop = () => {
        const r = heap[0],
          v = heap.pop();
        if (heap.length) {
          let i = 0;
          for (;;) {
            let k = 2 * i + 1;
            if (k >= heap.length) break;
            if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++;
            if (heap[k][0] >= v[0]) break;
            heap[i] = heap[k];
            i = k;
          }
          heap[i] = v;
        }
        return r;
      };
      dist[s] = 0;
      while (heap.length) {
        const [d, u] = pop();
        if (done[u]) continue;
        done[u] = 1;
        seen.push(u);
        if (u === t) break;
        const x = u % cols,
          y = (u / cols) | 0;
        for (const [a, b] of [
          [x + 1, y],
          [x - 1, y],
          [x, y + 1],
          [x, y - 1],
        ]) {
          if (a < 0 || b < 0 || a >= cols || b >= rows) continue;
          const v = b * cols + a;
          if (wall[v] || d + 1 >= dist[v]) continue;
          dist[v] = d + 1;
          prev[v] = u;
          push([d + 1, v]);
        }
      }
      const path = [];
      if (done[t]) for (let v = t; v >= 0; v = prev[v]) path.push(v);
      return { dist, seen, path };
    }
    function draw() {
      const r = dijkstra(start, goal),
        far = Math.max(1, r.dist[r.seen[r.seen.length - 1]]);
      g.clearRect(0, 0, W, rows * C);
      const box = (u, c, p = 1) => {
        g.fillStyle = c;
        g.fillRect((u % cols) * C + p, ((u / cols) | 0) * C + p, C - 2 * p, C - 2 * p);
      };
      for (let u = 0; u < cols * rows; u++) box(u, wall[u] ? P.soft : P.card);
      for (const u of r.seen) {
        const k = 1 - r.dist[u] / far;
        box(u, css(mix(P.mid, P.deep, k)));
      }
      g.lineWidth = C * 0.28;
      g.lineJoin = g.lineCap = "round";
      g.strokeStyle = P.ink;
      g.beginPath();
      for (const u of r.path) g.lineTo(((u % cols) + 0.5) * C, (((u / cols) | 0) + 0.5) * C);
      g.stroke();
      for (const [u, c] of [
        [start, P.hot],
        [goal, P.sun],
      ]) {
        g.beginPath();
        g.arc(((u % cols) + 0.5) * C, (((u / cols) | 0) + 0.5) * C, C * 0.4, 0, 7);
        g.fillStyle = c;
        g.fill();
        g.lineWidth = 3;
        g.strokeStyle = P.bg;
        g.stroke();
      }
      $("route").textContent = r.path.length
        ? `Shortest route: ${r.path.length - 1} steps, after checking ${r.seen.length} squares.`
        : `No route. It checked all ${r.seen.length} squares it could reach.`;
    }
    function fresh() {
      start = (rows >> 1) * cols + 1;
      goal = (rows >> 1) * cols + cols - 2;
      let n = 0;
      do {
        wall = new Uint8Array(cols * rows).map((_, u) =>
          Math.random() < 0.3 && u !== start && u !== goal ? 1 : 0,
        );
      } while (!dijkstra(start, goal).path.length && n++ < 50);
      draw();
    }
    function size() {
      const w = cv.clientWidth;
      if (!w || w === W) return;
      W = w;
      const c = w < 600 ? 15 : 32,
        d = Math.min(2, devicePixelRatio || 1),
        same = c === cols;
      cols = c;
      rows = w < 600 ? 17 : 14;
      C = w / cols;
      cv.style.height = rows * C + "px";
      cv.width = w * d;
      cv.height = rows * C * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      same ? draw() : fresh();
    }
    new ResizeObserver(size).observe(cv);
    paints.push(() => {
      if (wall) draw();
    });
    const at = (e) => {
      const r = cv.getBoundingClientRect();
      return (
        Math.min(rows - 1, Math.max(0, ((e.clientY - r.top) / C) | 0)) * cols +
        Math.min(cols - 1, Math.max(0, ((e.clientX - r.left) / C) | 0))
      );
    };
    cv.onpointermove = (e) => {
      if (e.pointerType !== "mouse") return;
      const u = at(e);
      if (!wall[u] && u !== goal && u !== start) {
        goal = u;
        draw();
      }
    };
    cv.onclick = (e) => {
      const u = at(e);
      if (u === start) return;
      if (e.pointerType === "touch" && !wall[u]) {
        goal = u;
      } else {
        if (u === goal)
          goal =
            [u - 1, u + 1, u - cols, u + cols].find(
              (v) => v >= 0 && v < cols * rows && !wall[v] && v !== start,
            ) ?? start;
        wall[u] ^= 1;
      }
      draw();
    };
    $("remix").onclick = fresh;
  }

  /* ---------- Huffman: the real tree, in 3D ---------- */
  let tree = null;
  if (ok3d) {
    const s = scene3("tree", 36, (now) => {
      const T = still ? 1 : now / 1000;
      s.g.rotation.y = T * 0.28;
      s.g.rotation.x = 0.12 + Math.sin(T * 0.5) * 0.05;
    });
    shine(s);
    s.g = new T3.Group();
    s.scene.add(s.g);
    s.g.position.y = 1.5;
    s.scene.add(new T3.HemisphereLight(0xffffff, 0x555555, 0.8));
    const l = new T3.DirectionalLight(0xffffff, 1.2);
    l.position.set(-10, 20, 20);
    s.scene.add(l);
    s.fit = () => {
      s.cam.position.set(0, 0, s.W < s.H * 1.15 ? 58 : 47);
    };
    tree = s;
  }
  const label = (c, k) => {
    const v = document.createElement("canvas");
    v.width = 256;
    v.height = 160;
    const g = v.getContext("2d");
    g.textAlign = "center";
    g.fillStyle = P.ink;
    g.font = '800 72px Unbounded,"Arial Black",sans-serif';
    g.fillText(c === " " ? "␣" : c, 128, 72);
    g.fillStyle = P.sun;
    g.font = "700 40px ui-monospace,Menlo,Consolas,monospace";
    g.fillText(k, 128, 130);
    const t = new T3.CanvasTexture(v);
    t.encoding = T3.sRGBEncoding;
    const o = new T3.Sprite(new T3.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
    o.scale.set(6.4, 4, 1);
    return o;
  };
  function grow(root, leaves) {
    if (!tree) return;
    const g = tree.g;
    for (const o of [...g.children]) {
      g.remove(o);
      o.geometry && !o.isSprite && o.geometry.dispose();
      if (o.material) {
        o.material.map?.dispose();
        o.material.dispose();
      }
    }
    if (!root) return;
    let i = 0,
      deep = 1;
    const pos = (t, d) => {
      t.d = d;
      deep = Math.max(deep, d);
      if (t.a) {
        pos(t.a, d + 1);
        pos(t.b, d + 1);
        t.ang = (t.a.ang + t.b.ang) / 2;
      } else t.ang = (i++ / leaves) * Math.PI * 2;
    };
    pos(root, 0);
    const at = (t) => {
        const r = (t.d / deep) * 11.5;
        return new T3.Vector3(Math.cos(t.ang) * r, 10 - (t.d / deep) * 19, Math.sin(t.ang) * r);
      },
      Y = new T3.Vector3(0, 1, 0);
    const add = (t, p) => {
      t.v = at(t);
      const leaf = !t.a,
        o = new T3.Mesh(
          leaf
            ? new T3.SphereBufferGeometry(0.7 + Math.min(1, t.n * 0.16), 24, 16)
            : new T3.IcosahedronBufferGeometry(0.75, 0),
          new T3.MeshStandardMaterial({
            color: leaf ? P.sun : P.deep,
            roughness: 0.2,
            metalness: 0.35,
            flatShading: !leaf,
          }),
        );
      o.position.copy(t.v);
      g.add(o);
      if (p) {
        const q = t.v.clone().sub(p.v),
          e = new T3.Mesh(
            new T3.CylinderBufferGeometry(0.13, 0.13, q.length(), 6),
            new T3.MeshStandardMaterial({ color: t.k.endsWith("0") ? P.soft : P.deep, roughness: 0.4 }),
          );
        e.position.copy(p.v).addScaledVector(q, 0.5);
        e.quaternion.setFromUnitVectors(Y, q.normalize());
        g.add(e);
      }
      if (leaf) {
        const l = label(t.c, t.k || "0");
        l.position.copy(t.v).add(new T3.Vector3(0, -2.9, 0));
        g.add(l);
      } else {
        t.a.k = t.k + "0";
        t.b.k = t.k + "1";
        add(t.a, t);
        add(t.b, t);
      }
    };
    root.k = "";
    add(root, null);
  }
  function huff() {
    const s = [...$("msg").value],
      m = new Map();
    for (const c of s) m.set(c, (m.get(c) || 0) + 1);
    let q = [...m].map(([c, n]) => ({ c, n }));
    const map = new Map();
    while (q.length > 1) {
      q.sort((a, b) => a.n - b.n);
      const a = q.shift(),
        b = q.shift();
      q.push({ n: a.n + b.n, a, b });
    }
    const walk = (t, p) => {
      if (t.a) {
        walk(t.a, p + "0");
        walk(t.b, p + "1");
      } else map.set(t.c, p || "0");
    };
    if (q[0]) walk(q[0], "");
    const bits = s.reduce((t, c) => t + map.get(c).length, 0),
      raw = new TextEncoder().encode($("msg").value).length * 8;
    $("bits").replaceChildren(
      ...s.map((c, i) => {
        const b = el("span", map.get(c));
        b.style.color = [P.sun, P.soft, P.ink][i % 3];
        return b;
      }),
    );
    $("saved").textContent = raw
      ? `${raw} bits down to ${bits}. That's ${Math.round((1 - bits / raw) * 100)}% smaller.`
      : "Type a few letters to see them shrink.";
    grow(q[0], map.size);
  }
  $("msg").oninput = huff;
  huff();
  paints.push(huff);
  document.fonts.load("800 72px Unbounded").then(huff, () => {});

  /* ---------- Tides: sun, moon and a sea of blocks ---------- */
  const phase = () => ($("moon").value / 29.53) * 2 * Math.PI;
  if (ok3d) {
    const nx = 64,
      nz = 26,
      o = new Float32Array(nx * nz * 2);
    for (let i = 0; i < nx * nz; i++) {
      o[i * 2] = (i % nx) - nx / 2 + 0.5;
      o[i * 2 + 1] = ((i / nx) | 0) - nz / 2 + 0.5;
    }
    const u = {
      t: { value: 0 },
      ph: { value: 0 },
      kA: vec("mid"),
      kB: vec("hot"),
      kC: vec("crest"),
      kD: vec("mid"),
    };
    let ph = phase();
    const s = scene3("sea", 34, (now) => {
      const T = still ? 3 : now / 1000,
        p = phase();
      ph += (p - ph) * 0.1;
      u.t.value = T;
      u.ph.value = ph * 2;
      moonB.position.set(Math.cos(ph) * 13, 12 + Math.sin(ph) * 3, -Math.sin(ph) * 12 - 4);
      moonB.rotation.y = T * 0.2;
      s.cam.position.set(Math.sin(T * 0.2) * 5, 17, 52 * Math.max(1, 1.5 / s.cam.aspect));
      s.cam.lookAt(0, 4, 0);
    });
    shine(s);
    const sea = new T3.Mesh(
      boxes(nx * nz, { off: o }),
      new T3.ShaderMaterial({
        uniforms: u,
        vertexShader: `attribute vec2 off;uniform vec3 kA,kB,kC,kD;uniform float t,ph;varying vec3 col;
void main(){float h=off.x*.75+t*2.2;float w=2.4*cos(6.2832*h/12.42-ph)+1.1*cos(6.2832*h/12.)+.35*sin(off.y*.7+t*1.7+off.x*.3);float k=clamp((w+3.6)/7.2,0.,1.);
vec3 c=k<.5?mix(kA,kB,k*2.):mix(kB,kC,k*2.-1.);c*=normal.y>.5?1.:(normal.z>.5?.86:.76);
float e=smoothstep(.7,1.,abs(off.x)/32.);col=mix(c,kD,e*.9);gl_Position=projectionMatrix*modelViewMatrix*vec4(position.x*.92+off.x,position.y*(w+6.)-7.,position.z*.92+off.y,1.);}`,
        fragmentShader: "varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}",
      }),
    );
    sea.frustumCulled = false;
    s.scene.add(sea);
    const sun = new T3.Mesh(
      new T3.SphereBufferGeometry(3.6, 32, 24),
      tint(new T3.MeshBasicMaterial(), "crest"),
    );
    sun.position.set(19, 15, -12);
    s.scene.add(sun);
    const pl = new T3.PointLight(0xffe0b0, 2.4, 0);
    pl.position.copy(sun.position);
    s.scene.add(pl, new T3.AmbientLight(0x888888, 0.5));
    const moonB = new T3.Mesh(
      new T3.IcosahedronBufferGeometry(2.3, 2),
      new T3.MeshStandardMaterial({ color: 0xf4f1ec, roughness: 0.9, flatShading: true }),
    );
    s.scene.add(moonB);
  }
  function moon() {
    const d = +$("moon").value,
      pull = Math.cos(phase() * 2);
    $("day").textContent = d ? `${d} day${d > 1 ? "s" : ""} after new moon` : "new moon";
    $("phase").textContent =
      pull > 0.5
        ? "Sun and moon line up, so the tides swing widest."
        : pull < -0.5
          ? "Sun and moon pull at right angles, so the tides are gentler."
          : "In between: medium tides.";
  }
  $("moon").oninput = moon;
  moon();

  function loop(now) {
    requestAnimationFrame(loop);
    const busy = document.querySelector("dialog[open]");
    for (const s of scenes)
      if (s.on && (s === S0 ? !busy : busy)) {
        s.size();
        s.tick(now);
        s.r.render(s.scene, s.cam);
      }
  }
  if (ok3d) requestAnimationFrame(loop);

  /* ---------- Privacy policy demo ---------- */
  const RULES = [
    ["Contact details", /\b(e-?mail|phone|postal|mailing)\b/i],
    ["Location", /\b(locations?|gps|geolocation)\b/i],
    ["Browsing activity", /\b(browsing|search history|cookies?|pages you visit)\b/i],
    ["Payment details", /\b(payment|credit card|billing)\b/i],
    ["Your contacts", /\b(contacts|address book)\b/i],
    ["Shared with advertisers", /\b(advertisers?|ad partners?|advertising partners?)\b/i],
  ];
  const NOT = /\b(do not|don['’]t|does not|doesn['’]t|never|will not|won['’]t)\b/i;
  function read() {
    const s = $("policy")
        .value.split(/(?<=[.!?])\s+|\n+/)
        .filter(Boolean),
      out = [];
    for (const [n, r] of RULES) {
      const h = s.find((x) => r.test(x) && !NOT.test(x));
      if (h) out.push([n, h.trim()]);
    }
    $("found").replaceChildren(
      ...(out.length
        ? out.map(([n, h]) => {
            const l = el("li", "");
            l.append(el("b", n), `“${h}”`);
            return l;
          })
        : [el("li", "Nothing found in this text.")]),
    );
  }
  $("policy").oninput = read;
  read();
}

/* ตัวละครจากภาพที่ครูสร้าง (ตัดเป็นชิ้นส่วนใน img/hero/) — ประกอบเป็น SVG ให้ขยับแยกส่วนได้
   พิกัดทุกตัวอยู่ใน viewBox 0 0 400 520 · พื้นอยู่ที่ y=510 · ตัวละครหันขวา
   p: [ชื่อไฟล์ชิ้นส่วน, x, y, กว้าง, สูง, กลับซ้ายขวา] · o: จุดหมุน [x, y] */
window.HERO_ART = (() => {
  const A = {
    knight: {
      legB: ["leg1", 116, 353, 103, 157], legF: ["leg2", 196, 353, 100, 157],
      torso: ["torso", 125, 241, 145, 154],
      armB: [["arm", 108, 271, 72, 138]],
      head: ["head", 35, 30, 245, 246],
      armF: [["swordarm", 218, 96, 125, 265]],
      backArmFront: true,
      o: { legB: [156, 358], legF: [236, 358], armB: [153, 283], armF: [243, 286], head: [200, 258], bob: [200, 510] },
    },
    lady: {
      legB: ["leg1", 122, 360, 113, 150], legF: ["leg2", 186, 361, 118, 149],
      armB: [["arm", 62, 222, 103, 133]],
      torso: ["torso", 130, 212, 132, 168],
      head: ["head", 70, 20, 246, 217],
      armF: [["arm", 226, 222, 103, 133, true], ["swordhand", 250, 158, 113, 242]],
      o: { legB: [180, 368], legF: [245, 368], armB: [145, 235], armF: [250, 235], head: [196, 225], bob: [200, 510] },
    },
    ninja: {
      legB: ["leg1", 118, 349, 124, 161], legF: ["leg2", 190, 351, 109, 159],
      armB: [["arm", 38, 207, 127, 148]],
      torso: ["torso", 118, 198, 152, 178],
      head: ["head", 60, 18, 264, 198],
      armF: [["arm", 226, 207, 127, 148, true], ["swordhand", 282, 135, 93, 245]],
      o: { legB: [180, 358], legF: [245, 358], armB: [140, 222], armF: [252, 222], head: [195, 212], bob: [200, 510] },
    },
  };
  const img = (id, [n, x, y, w, h, flip]) =>
    `<image href="img/hero/${id}_${n}.png?v=2" x="${x}" y="${y}" width="${w}" height="${h}"${flip ? ` transform="matrix(-1 0 0 1 ${2 * x + w} 0)"` : ""}/>`;
  const org = ([x, y]) => ` style="transform-origin:${x}px ${y}px"`;
  /* ตัวละครแบบรูปท่าทางทั้งตัว (สลับรูปตามจังหวะเกม) · ทุกท่าจัดเท้าและลำตัวตรงกันแล้ว */
  const POSES = { knight: { w: 240, h: 252, ax: 125, v: 1 } };
  const POSE_NAMES = ["idle", "walk1", "walk2", "windup", "slash", "hurt"];
  function posedSVG(id) {
    const P = POSES[id];
    return `<svg class="hero-svg posed" viewBox="0 0 ${P.w} ${P.h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
<ellipse cx="${P.ax}" cy="${P.h - 4}" rx="${P.w * .26}" ry="6" fill="rgba(0,0,0,.22)"/>
<g class="bob" style="transform-origin:${P.ax}px ${P.h}px">${POSE_NAMES.map((n) => `<image class="pose p-${n}" href="img/hero/${id}_p_${n}.png?v=${P.v}" width="${P.w}" height="${P.h}"${n === "idle" ? "" : ' style="display:none"'}/>`).join("")}</g></svg>`;
  }
  function svg(id) {
    if (POSES[id]) return posedSVG(id);
    const a = A[id];
    if (!a) return null;
    const armB = `<g class="arm-b"${org(a.o.armB)}>${a.armB.map((p) => img(id, p)).join("")}</g>`;
    return `<svg class="hero-svg art" viewBox="0 0 400 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
<ellipse cx="200" cy="510" rx="95" ry="12" fill="rgba(0,0,0,.22)"/>
<g class="bob"${org(a.o.bob)}>
 <g class="leg leg-b"${org(a.o.legB)}>${img(id, a.legB)}</g>
 ${a.backArmFront ? "" : armB}
 <g class="leg leg-f"${org(a.o.legF)}>${img(id, a.legF)}</g>
 <g class="torso">${img(id, a.torso)}</g>
 ${a.backArmFront ? armB : ""}
 <g class="head"${org(a.o.head)}>${img(id, a.head)}</g>
 <g class="arm"${org(a.o.armF)}>${a.armF.map((p) => img(id, p)).join("")}</g>
</g></svg>`;
  }
  return { svg, ids: Object.keys(A), A };
})();

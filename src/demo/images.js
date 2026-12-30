// 展示模式用的假圖片：全部在瀏覽器內用 SVG 產生，不需要任何外部圖片或後端。
// 回傳 base64 data URL，結尾加上 "#"：畫面有些地方會在網址後面接 "?m=亂數"，
// 放在 # 後面就只是片段，不會弄壞圖片。

export function svgUrl(svg) {
  const bytes = new TextEncoder().encode(svg);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return `data:image/svg+xml;base64,${btoa(bin)}#`;
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const FONT = "'Noto Sans TC','PingFang TC','Microsoft JhengHei',sans-serif";

// 活動 / 消息的封面
export function coverImage(title, sub, [c1, c2], { w = 800, h = 450 } = {}) {
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
<rect width="${w}" height="${h}" fill="url(#g)"/>
<circle cx="${w * 0.82}" cy="${h * 0.2}" r="${h * 0.32}" fill="#fff" opacity=".14"/>
<circle cx="${w * 0.12}" cy="${h * 0.95}" r="${h * 0.4}" fill="#fff" opacity=".1"/>
<text x="${w * 0.07}" y="${h * 0.5}" font-family="${FONT}" font-size="${h * 0.13}" font-weight="700" fill="#fff">${esc(title)}</text>
<text x="${w * 0.07}" y="${h * 0.66}" font-family="${FONT}" font-size="${h * 0.065}" fill="#fff" opacity=".9">${esc(sub)}</text>
</svg>`);
}

// 品牌 Logo：圓形 + 名稱第一個字
export function logoImage(name, color) {
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
<rect width="240" height="240" fill="#fff"/>
<circle cx="120" cy="120" r="104" fill="${color}"/>
<text x="120" y="150" text-anchor="middle" font-family="${FONT}" font-size="92" font-weight="700" fill="#fff">${esc(name.slice(0, 1))}</text>
</svg>`);
}

// 樓層平面圖。regions：道路 / 品牌商家 / 主題餐廳 / 禁止行走 / 其他
const REGION_KEY = { road: "道路", merchant: "品牌商家", restaurant: "主題餐廳", forbidden: "禁止行走", other: "其他" };

function floorLayout(floor) {
  // 依樓層做一點變化，讓每層長得不一樣
  const seed = floor.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  const cells = [];
  const cols = 6;
  const rows = 3;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const k = (seed + r * 7 + c * 3) % 10;
      const type = k < 5 ? "品牌商家" : k < 7 ? "主題餐廳" : k < 8 ? "禁止行走" : "其他";
      cells.push({ x: 60 + c * 150, y: 70 + r * 170, w: 130, h: 120, type });
    }
  }
  return cells;
}

export function floorMap(floor, colors, highlight) {
  const fill = (type) => {
    if (!highlight) return colors[type] || "#ddd";
    return type === highlight ? colors[type] || "#e74c3c" : "#e9ecef";
  };
  const stroke = (type) => (highlight && type === highlight ? "#e74c3c" : "#9aa5a6");
  const cells = floorLayout(floor)
    .map(
      (c, i) =>
        `<rect x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}" rx="8" fill="${fill(c.type)}" stroke="${stroke(c.type)}" stroke-width="${highlight && c.type === highlight ? 4 : 2}"/>` +
        `<text x="${c.x + c.w / 2}" y="${c.y + c.h / 2 + 8}" text-anchor="middle" font-family="${FONT}" font-size="20" fill="#3d4a4b">${c.type === "禁止行走" ? "×" : `${floor}-${String(i + 1).padStart(2, "0")}`}</text>`
    )
    .join("");
  const roadFill = highlight ? (highlight === "道路" ? colors["道路"] || "#e74c3c" : "#f8f9fa") : colors["道路"] || "#fff";
  return svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="620" viewBox="0 0 1024 620">
<rect width="1024" height="620" fill="#f4f6f6"/>
<rect x="30" y="40" width="964" height="560" rx="18" fill="${roadFill}" stroke="${highlight === "道路" ? "#e74c3c" : "#c9d2d3"}" stroke-width="3"/>
${cells}
<text x="44" y="30" font-family="${FONT}" font-size="22" font-weight="700" fill="#3d4a4b">${esc(floor)} 平面圖（展示用）</text>
</svg>`);
}

export const regionNameOf = (reg) => REGION_KEY[reg] || "";

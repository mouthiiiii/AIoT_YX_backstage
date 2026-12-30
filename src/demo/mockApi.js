// 展示模式（VITE_DEMO=true）專用：攔截所有 axios 請求，改用瀏覽器 localStorage 模擬後端，
// 讓後台可以在 GitHub Pages 上獨立操作，不會連到任何真實後端。
// 所有品牌、消息、統計數字都是虛構的假資料，僅供展示介面與流程。
// 一般開發與正式建置不會啟用，原本的行為完全不變。
import axios from "axios";
import { coverImage, logoImage, floorMap, regionNameOf } from "./images";

const DEMO = import.meta.env.VITE_DEMO === "true";
const KEY = "backstage-demo-db-v1";

// ---------- 小工具 ----------
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
const dayOffset = (n, h = 0) => {
  const d = new Date();
  d.setHours(h, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return iso(d);
};
const FOREVER = "2099-12-31T23:59:59";
// 後端收到的日期可能是 "2026-12-23 10:00:00"、"2026-12-23T10:00:00" 或 "2026-12-23"
const normDate = (v) => {
  if (!v) return "";
  const s = String(v).trim().replace(" ", "T");
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? `${s}T00:00:00` : s.slice(0, 19);
};
const dot = (s) => s.slice(0, 10).replace(/-/g, ".");
const clone = (v) => JSON.parse(JSON.stringify(v));

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
// 可重現的亂數：同樣的查詢條件得到同樣的數字
function rng(seedStr) {
  let s = hash(seedStr) || 1;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ---------- 假資料 ----------
const PALETTE = [
  ["#71AFB6", "#3E7C83"], ["#F9C357", "#E6873C"], ["#FF8B8B", "#C9577A"], ["#8FB8E8", "#5263B8"],
  ["#9ED7A8", "#3F8F6B"], ["#C7A4E8", "#7C5BB5"], ["#F6A97A", "#D0614B"], ["#7FD1C7", "#2F8C9A"],
];

const BRANDS = [
  ["森野咖啡", "美食餐飲", "甜品/飲品", "1F", "A棟", ["咖啡", "甜點", "早午餐"]],
  ["暖暖鍋物", "美食餐飲", "主題餐廳", "4F", "A棟", ["火鍋", "聚餐"]],
  ["麵の職人", "美食餐飲", "美味小吃", "B1", "B棟", ["日式料理", "小吃"]],
  ["甜點實驗室", "美食餐飲", "甜品/飲品", "B1", "A棟", ["甜點", "下午茶"]],
  ["綠意輕食", "美食餐飲", "輕食/速食", "B1", "C棟", ["輕食", "素食友善"]],
  ["日光選物", "女性商品", "", "1F", "B棟", ["保養", "飾品"]],
  ["花語香氛", "女性商品", "", "1F", "C棟", ["香氛", "禮品"]],
  ["紳士工坊", "男性商品", "", "2F", "A棟", ["西服", "皮件"]],
  ["晴天眼鏡", "服飾配件", "", "2F", "B棟", ["眼鏡", "配件"]],
  ["步行者鞋坊", "服飾配件", "", "2F", "C棟", ["鞋款", "配件"]],
  ["藍潮運動", "運動/戶外", "", "3F", "A棟", ["運動服", "球鞋"]],
  ["山海戶外", "運動/戶外", "", "3F", "D棟", ["露營", "登山"]],
  ["小熊玩具屋", "童裝/玩具", "", "3F", "B棟", ["玩具", "親子"]],
  ["星河影城", "休閒育樂", "", "4F", "D棟", ["電影", "約會"]],
  ["極速電玩", "休閒育樂", "", "4F", "C棟", ["電玩", "親子"]],
  ["城市書房", "居家生活", "", "2F", "D棟", ["書店", "文具"]],
  ["木與光傢俱", "設計傢俱", "", "3F", "C棟", ["傢俱", "燈具"]],
  ["便利小站", "生活便利", "", "B1", "D棟", ["便利商店", "繳費"]],
];

const TAGS = {
  gender: ["男性", "女性"],
  age: ["18歲以下", "18-24歲", "25-34歲", "35-44歲", "45歲以上"],
  byCategory: {
    女性商品: ["保養", "彩妝", "飾品", "香氛", "禮品"],
    男性商品: ["西服", "皮件", "理容", "手錶"],
    美食餐飲: ["咖啡", "甜點", "早午餐", "火鍋", "日式料理", "小吃", "輕食", "素食友善", "下午茶", "聚餐"],
    服飾配件: ["眼鏡", "鞋款", "配件", "包包"],
    "運動/戶外": ["運動服", "球鞋", "露營", "登山"],
    "童裝/玩具": ["玩具", "童裝", "親子"],
    休閒育樂: ["電影", "電玩", "約會", "親子"],
    居家生活: ["書店", "文具", "廚具", "寢具"],
    生活便利: ["便利商店", "繳費", "藥妝"],
    設計傢俱: ["傢俱", "燈具", "收納"],
  },
};
const ALL_BRAND_TAGS = [...new Set(Object.values(TAGS.byCategory).flat())];

function seedBrands() {
  return BRANDS.map(([brand_name, category, sub_category, floor, building, tags], i) => ({
    brand_name,
    category,
    sub_category,
    floor,
    building,
    logo: { name: `${brand_name}-logo.svg`, url: logoImage(brand_name, PALETTE[i % PALETTE.length][1]) },
    photos: {
      name: [`${brand_name}-1.svg`],
      url: [coverImage(brand_name, `${floor}・${category}`, PALETTE[i % PALETTE.length])],
    },
    web: "",
    book: "",
    tel: `02-2${String(700 + i * 37).padStart(3, "0")}-${String(1000 + i * 271).slice(-4)}`,
    detail: `${brand_name}位於 ${building} ${floor}，提供${tags.join("、")}等服務。（展示用的虛構品牌）`,
    tag: { gender: i % 3 === 0 ? ["女性"] : ["男性", "女性"], age: ["25-34歲"], necessary: [], brands: tags },
  }));
}

function info(name, tab_type, startDay, endDay, note, detail, play, colorIdx, extra = {}) {
  const start = dayOffset(startDay);
  const end = endDay === null ? FOREVER : dayOffset(endDay, 23);
  return {
    info_name: name,
    tab_type,
    category: "",
    brand_name: "",
    info_start: start,
    info_end: end,
    campaign_start: start,
    campaign_end: end,
    detail,
    note,
    small_image: { name: `${name}.svg`, url: coverImage(name, note, PALETTE[colorIdx % PALETTE.length]) },
    large_image: { name: `${name}-內頁.svg`, url: coverImage(name, note, PALETTE[colorIdx % PALETTE.length], { w: 720, h: 960 }) },
    play,
    play_times: 5,
    play_times_standby: 8,
    ...extra,
  };
}

function seedInfos() {
  const list = [
    info("冬季聖誕市集", "全館活動", -5, 10, "12/18 起每週末限定", "手作攤位、熱紅酒與聖誕樹點燈，每週末在一樓中庭登場。", true, 0),
    info("跨年倒數派對", "全館活動", 2, 9, "一起迎接新年", "樂團演出與倒數煙火，現場還有限量紀念品。", true, 3),
    info("秋季音樂節", "全館活動", -60, -40, "感謝大家參與", "已結束的活動，保留作為紀錄。", false, 5),
    info("森野咖啡新品上市", "品牌訊息", -3, 20, "冬季限定拿鐵", "冬季限定肉桂拿鐵，第二杯半價。", true, 1, { category: "美食餐飲", brand_name: "森野咖啡" }),
    info("藍潮運動會員日", "品牌訊息", 5, 12, "會員獨享 85 折", "出示會員條碼即享全品項 85 折。", false, 4, { category: "運動/戶外", brand_name: "藍潮運動" }),
    info("年終感恩特賣", "特賣活動", -2, 14, "全館最低 5 折起", "年終感恩回饋，指定品牌最低 5 折起。", true, 2),
    info("週年慶暖身", "特賣活動", -40, -20, "已結束", "週年慶暖身活動已結束。", false, 6),
    info("集點換好禮", "會員好康", -10, null, "長期活動", "消費每滿 500 元集 1 點，點數可兌換停車券與禮品。", true, 7),
    info("停車場維護公告", "公告專區", 1, 3, "B2 部分車位暫停使用", "停車場 B2 將進行地坪維護，施工期間部分車位暫停使用。", false, 3),
    info("營業時間調整", "公告專區", -7, null, "週五六延長營業", "即日起週五、週六延長營業至 22:30。", false, 0),
  ];
  return list.map((e, i) => ({ ...e, play_type: "info", original_rank: i, rank: i, standby_rank: i }));
}

function seedMembers() {
  const list = [
    info("新會員註冊禮", "會員專區", -30, null, "加入就送 100 點", "首次註冊會員即贈 100 點，可折抵消費。", true, 4),
    info("生日當月禮遇", "會員專區", -30, null, "壽星專屬優惠", "生日當月至服務台出示會員卡，可領取生日禮。", false, 2),
    info("點數加倍週", "會員專區", 3, 10, "指定日期點數 2 倍", "活動期間消費，會員點數加倍累積。", true, 6),
    info("會員停車優惠", "會員專區", -15, 30, "免費停車 2 小時", "當日消費滿 1,000 元，會員享 2 小時免費停車。", false, 1),
    info("夏日會員抽獎", "會員專區", -90, -60, "已開獎", "活動已結束，感謝參與。", false, 5),
  ];
  return list.map((e, i) => ({ ...e, play_type: "members", original_rank: i, rank: 20 + i, standby_rank: 20 + i }));
}

const blankImg = () => ({ name: "", url: "" });
const block = (title, content, rank, extra = {}) => ({
  title,
  content,
  content_image: { buttonText: "", name: "", url: "", ...(extra.content_image || {}) },
  image: extra.image || blankImg(),
  rank,
});

function seedTraffic() {
  return {
    "停車資訊|汽車": [
      block("汽車停車場", "B2–B4 共 800 個車位，入口位於園區東側。", 0),
      block("收費方式", "平日每小時 30 元，假日每小時 40 元；當日消費可折抵。", 1, {
        content_image: { buttonText: "查看收費表", name: "收費表.svg", url: coverImage("停車收費表", "平日 30 元／小時・假日 40 元／小時", PALETTE[3]) },
      }),
    ],
    "停車資訊|機車": [block("機車停車場", "B1 西側，共 600 個車位，每次 20 元。", 0)],
    "停車資訊|注意事項": [block("注意事項", "車高限制 2.1 公尺，請勿在車道停留。", 0)],
    "自行開車|": [block("開車路線", "下交流道後直行約 5 分鐘，依指標進入停車場。", 0)],
    "搭乘公車|": [block("公車路線", "可搭乘 12、36、紅 5 路公車，於「園區站」下車。", 0)],
    "搭乘火車|": [block("火車轉乘", "火車站後站出口有免費接駁車，每 20 分鐘一班。", 0)],
  };
}

function seedService() {
  return [
    block("服務台", "位於 1F 中庭，提供失物招領、輪椅與嬰兒車借用。", 0),
    block("營業時間", "週日至週四 11:00–21:30，週五、週六 11:00–22:30。", 1),
    block("聯絡我們", "客服專線 02-0000-0000（展示用號碼）。", 2),
  ];
}

const FLOORS = ["B1", "1F", "2F", "3F", "4F"];
const DEFAULT_COLORS = { 道路: "#FFFFFF", 品牌商家: "#9FD3D8", 主題餐廳: "#F7C873", 禁止行走: "#8C8C8C", 其他: "#D9C2E8" };

function seed() {
  return {
    infos: seedInfos(),
    members: seedMembers(),
    videos: [],
    brands: seedBrands(),
    traffic: seedTraffic(),
    service: seedService(),
    colors: { ...DEFAULT_COLORS },
    maps: {}, // 使用者上傳並確認過的地圖（沒有就用產生的）
    tempMaps: {}, // 上傳但還沒確認的地圖
    processUntil: 0,
  };
}

// ---------- 儲存 ----------
let db;
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && saved.infos) {
      // 影片只存在這次開啟的頁面（blob 網址），重新整理後就移除
      saved.videos = (saved.videos || []).filter((v) => !String(v.small_image?.url || "").startsWith("blob:"));
      return saved;
    }
  } catch (e) {
    console.warn("[demo] 讀取假資料失敗，重新建立", e);
  }
  return seed();
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch (e) {
    // 圖片太大超過 localStorage 上限時，只保留在這次的頁面裡
    console.warn("[demo] 假資料太大，這次修改只會保留到重新整理前", e);
  }
}

// ---------- 業務邏輯 ----------
const nowIso = () => iso(new Date());
function markOf(e) {
  const now = nowIso();
  if (now < e.info_start) return "待上架";
  if (now > e.info_end) return "已過期";
  return "上架中";
}
const withMeta = (e) => ({
  ...e,
  info_mark: markOf(e),
  info_time: e.info_end === FOREVER ? `${dot(e.campaign_start || e.info_start)} 起` : `${dot(e.campaign_start || e.info_start)} - ${dot(e.campaign_end || e.info_end)}`,
});
const matchSearch = (name, search) => !search || search === "all" || String(name).includes(search);

function upsertInfo(listName, body, playType) {
  const list = db[listName];
  const item = {
    ...body,
    info_start: normDate(body.info_start) || nowIso(),
    info_end: normDate(body.info_end) || FOREVER,
    campaign_start: normDate(body.campaign_start) || normDate(body.info_start) || nowIso(),
    campaign_end: normDate(body.campaign_end) || normDate(body.info_end) || FOREVER,
    small_image: body.small_image || blankImg(),
    large_image: body.large_image || blankImg(),
    play: !!body.play,
    play_type: playType,
  };
  const old = list.find((e) => e.info_name === item.info_name);
  const top = list.reduce((m, e) => Math.max(m, e.original_rank ?? 0, e.rank ?? 0), -1) + 1;
  const merged = {
    play_times: 5,
    play_times_standby: 8,
    original_rank: top,
    rank: top,
    standby_rank: top,
    ...(old || {}),
    ...item,
  };
  db[listName] = [...list.filter((e) => e.info_name !== item.info_name), merged];
}

const playing = () => [...db.infos, ...db.members].filter((e) => e.play && markOf(e) !== "已過期");
const findPlayItem = (name) => [...db.infos, ...db.members, ...db.videos].find((e) => e.info_name === name);

// ---------- 統計資料（依日期與機台產生可重現的假數字） ----------
function dateRange(first, last) {
  const end = last ? new Date(normDate(last)) : new Date();
  const start = first ? new Date(normDate(first)) : new Date(end.getTime() - 6 * 864e5);
  if (isNaN(start) || isNaN(end) || end < start) return dateRange("", "");
  const days = [];
  const d = new Date(start);
  d.setHours(0, 0, 0, 0);
  while (d <= end && days.length < 93) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}
const machineFactor = (m) => (m === "A" ? 0.58 : m === "B" ? 0.42 : 1);
const weekendBoost = (d) => ([0, 6].includes(d.getDay()) ? 1.45 : 1);

function statsSeed(p, name) {
  return `${name}|${p.first_date || ""}|${p.last_date || ""}|${p.machine || "all"}|${p.tab || ""}`;
}

function top10(labels, p, name, base) {
  const r = rng(statsSeed(p, name));
  const days = dateRange(p.first_date, p.last_date).length;
  const rows = labels.slice(0, 10).map((label, i) => ({ label, count: Math.round((base / (1 + i * 0.35)) * days * (0.75 + r() * 0.5)) }));
  rows.sort((a, b) => b.count - a.count);
  return { labels: rows.map((x) => x.label), counts: rows.map((x) => x.count) };
}

const stats = {
  Top10_label_data(p) {
    const tab = p.tab || "首頁";
    const labels =
      tab === "輪播Banner" ? playing().map((e) => e.info_name)
      : tab === "最新消息" ? db.infos.map((e) => e.info_name)
      : tab === "樓層導覽" ? [...FLOORS, "電梯", "手扶梯", "哺乳室", "提款機", "廁所"]
      : tab === "品牌導覽" ? db.brands.map((e) => e.brand_name)
      : ["最新消息", "樓層導覽", "品牌導覽", "交通資訊", "顧客服務", "會員專區", "輪播Banner", "拍貼機", "活動報名", "語言切換"];
    return { Data: top10(labels, p, "label", 42) };
  },
  Top10_brands(p) {
    return { Data: top10(db.brands.map((e) => e.brand_name), p, "brands", 18) };
  },
  time_heat_map(p) {
    const r = rng(statsSeed(p, "heat"));
    const days = dateRange(p.first_date, p.last_date).length;
    const weekday = [];
    const hour = [];
    const count = [];
    for (let w = 1; w <= 7; w++) {
      for (let h = 11; h <= 22; h++) {
        const peak = Math.exp(-((h - 15) ** 2) / 8) + 0.8 * Math.exp(-((h - 19.5) ** 2) / 3);
        weekday.push(w);
        hour.push(`${h}:00`);
        count.push(Math.round(peak * (w >= 6 ? 1.6 : 1) * (days / 7) * (20 + r() * 25)));
      }
    }
    return { Data: { weekday, hour, count } };
  },
  age_gender_layer_data(p) {
    const r = rng(statsSeed(p, "age"));
    const days = dateRange(p.first_date, p.last_date);
    const f = machineFactor(p.machine) * days.reduce((s, d) => s + weekendBoost(d), 0);
    const male = [38, 52, 31, 17].map((x) => Math.round(x * f * (0.8 + r() * 0.4)));
    const female = [45, 61, 36, 20].map((x) => Math.round(x * f * (0.8 + r() * 0.4)));
    const sum = (a) => a.reduce((s, x) => s + x, 0);
    return { Data: { counts: [...male, ...female], total_male: sum(male), total_female: sum(female) } };
  },
  detect_data(p) {
    const r = rng(statsSeed(p, "detect"));
    const days = dateRange(p.first_date, p.last_date);
    const f = machineFactor(p.machine) * days.reduce((s, d) => s + weekendBoost(d), 0);
    const rate = () => Math.round((r() * 30 - 12) * 10) / 10;
    const people = Math.round(300 * f * (0.85 + r() * 0.3));
    return {
      Data: {
        機台閱覽人數: { value: people, rate: rate() },
        機台閱覽人群數: { value: Math.round(people / 2.4), rate: rate() },
        平均機台停留時間: { value: Math.round(28 + r() * 20), rate: rate() },
        總點擊次數: { value: Math.round(people * (3.2 + r())), rate: rate() },
      },
    };
  },
  timeline_data(p) {
    const r = rng(statsSeed(p, "timeline"));
    const out = {};
    const groups = { 男: 0.22, 女: 0.26, 朋友: 0.2, 情侶: 0.14, 家人: 0.18 };
    dateRange(p.first_date, p.last_date).forEach((d) => {
      const total = Math.round(300 * machineFactor(p.machine) * weekendBoost(d) * (0.8 + r() * 0.4));
      const day = { 全部: { 人數: total, 停留時間: Math.round(30 + r() * 15) } };
      Object.entries(groups).forEach(([g, share]) => {
        day[g] = { 人數: Math.round(total * share * (0.8 + r() * 0.4)), 停留時間: Math.round(20 + r() * 30) };
      });
      out[`${pad(d.getMonth() + 1)}/${pad(d.getDate())}`] = day;
    });
    return { Data: out };
  },
  customer_type_data(p) {
    const r = rng(statsSeed(p, "type"));
    const raw = [22, 26, 20, 14, 18].map((x) => x * (0.8 + r() * 0.4));
    const total = raw.reduce((s, x) => s + x, 0);
    const pct = raw.map((x) => Math.round((x / total) * 1000) / 10);
    pct[4] = Math.round((100 - pct.slice(0, 4).reduce((s, x) => s + x, 0)) * 10) / 10;
    return { Data: { 屬性占比: pct.map(String) } };
  },
  get_email_list(p) {
    const days = dateRange(p.first_date, p.last_date);
    const r = rng(statsSeed(p, "email"));
    const names = ["sunny", "leo", "mia", "kai", "yuki", "ann", "ben", "cathy", "dora", "eric", "fang", "gina"];
    const n = Math.min(400, Math.round(days.length * (4 + r() * 4)));
    return Array.from({ length: n }, (_, i) => `${names[i % names.length]}${100 + Math.floor(r() * 900)}@example.com`);
  },
};

// ---------- 路由表 ----------
const ok = "success";

const routes = {
  "auth/login": ({ body }) => {
    if (!body.username || !body.password) throw httpError(401, { detail: "帳號或密碼錯誤" });
    return { access_token: `demo-token-${Date.now()}`, token_type: "bearer" };
  },
  "auth/verifytoken": ({ headers }) => {
    const token = headers["access-token"] || headers["Access-Token"];
    if (!token) throw httpError(401, { detail: "未登入" });
    return { status: "ok" };
  },

  // 圖片／影片上傳：直接把瀏覽器內的圖片當成網址
  "information/api/upload_camera": ({ form }) => {
    const img = form?.get("base64_img") || "";
    return img ? `${img}#` : "";
  },
  "information/upload_video": ({ form }) => {
    const file = form?.get("file");
    return { url: file instanceof Blob ? URL.createObjectURL(file) : "" };
  },

  // 最新消息
  "information/list_info": ({ params }) =>
    db.infos
      .filter((e) => !params.tab_type || e.tab_type === params.tab_type)
      .filter((e) => matchSearch(e.info_name, params.search))
      .sort((a, b) => a.original_rank - b.original_rank)
      .map(withMeta),
  "information/information_page": ({ params }) => {
    const e = db.infos.find((x) => x.info_name === params.info_name);
    if (!e) throw httpError(404, { detail: "找不到這則消息" });
    return withMeta(e);
  },
  "information/upload_informat": ({ body }) => {
    upsertInfo("infos", body, "info");
    return ok;
  },
  "information/delete_information": ({ params }) => {
    db.infos = db.infos.filter((e) => e.info_name !== params.info_name);
    return ok;
  },
  "information/change_original_rank": ({ body }) => {
    (body || []).forEach((x) => {
      const e = db.infos.find((i) => i.info_name === x.info_name);
      if (e) e.original_rank = x.original_rank;
    });
    return ok;
  },

  // 會員專區
  "information/list_members_info": ({ params }) =>
    db.members
      .filter((e) => matchSearch(e.info_name, params.search))
      .sort((a, b) => a.original_rank - b.original_rank)
      .map(withMeta),
  "information/members_info_page": ({ params }) => {
    const e = db.members.find((x) => x.info_name === params.info_name);
    if (!e) throw httpError(404, { detail: "找不到這則訊息" });
    return withMeta(e);
  },
  "information/upload_members_info": ({ body }) => {
    upsertInfo("members", body, "members");
    return ok;
  },
  "information/delete_members_info": ({ params }) => {
    db.members = db.members.filter((e) => e.info_name !== params.info_name);
    return ok;
  },
  "information/change_member_info_rank": ({ body }) => {
    (body || []).forEach((x) => {
      const e = db.members.find((i) => i.info_name === x.info_name);
      if (e) e.original_rank = x.original_rank;
    });
    return ok;
  },

  // 輪播管理
  "information/list_play_info": () => playing().map((e) => clone(e)),
  "information/list_standby_play_info": () => [...playing(), ...db.videos].map((e) => clone(e)),
  "information/change_play_rank": ({ body }) => {
    (body || []).forEach((x) => {
      const e = findPlayItem(x.info_name);
      if (!e) return;
      ["rank", "standby_rank", "play_times", "play_times_standby"].forEach((k) => {
        if (x[k] !== undefined) e[k] = x[k];
      });
    });
    return ok;
  },
  "information/change_standby_play_rank": (ctx) => routes["information/change_play_rank"](ctx),
  "information/save_video_info2db": ({ body, params }) => {
    if (Number(params.task) === 2) {
      db.videos = db.videos.filter((v) => v.info_name !== body.info_name);
    } else {
      db.videos = [...db.videos.filter((v) => v.info_name !== body.info_name), { ...body, play_type: "video", rank: 0 }];
    }
    return ok;
  },

  // 品牌資料
  "information/list_brands": ({ params }) =>
    db.brands
      .filter((e) => !params.floor || e.floor === params.floor)
      .filter((e) => !params.building || e.building === params.building)
      .filter((e) => !params.category || params.category === "所有品牌" || e.category === params.category)
      .filter((e) => matchSearch(e.brand_name, params.search))
      .map(({ brand_name, floor, building, category }) => ({ brand_name, floor, building, category })),
  "information/api/brand_information": ({ params }) => {
    const e = db.brands.find((b) => b.brand_name === params.brand_name);
    if (!e) throw httpError(404, { detail: "找不到這個品牌" });
    const { tag, ...rest } = clone(e);
    return rest;
  },
  "information/get_brand_tags": ({ params }) => {
    const e = db.brands.find((b) => b.brand_name === params.brand_name);
    return { gender: [], age: [], necessary: [], brands: [], ...(e?.tag || {}) };
  },
  "information/get_all_tags": ({ params }) => {
    const pool = TAGS.byCategory[params.category] || ALL_BRAND_TAGS;
    const s = params.search || "";
    return { gender: TAGS.gender, age: TAGS.age, brands: pool.filter((t) => t.includes(s)) };
  },
  "information/upload_brand": ({ body }) => {
    db.brands = [...db.brands.filter((b) => b.brand_name !== body.brand_name), body];
    return ok;
  },
  "information/delete_brand": ({ params }) => {
    db.brands = db.brands.filter((b) => b.brand_name !== params.brand_name);
    return ok;
  },

  // 交通資訊、顧客服務
  "information/traffic_info": ({ params }) => clone(db.traffic[`${params.traffic_type}|${params.transportation || ""}`] || []),
  "information/add_traffic_info": ({ body }) => {
    const list = body || [];
    if (list.length) db.traffic[`${list[0].traffic_type}|${list[0].transportation || ""}`] = list;
    return ok;
  },
  "information/customer_service": () => clone(db.service),
  "information/add_customer_service": ({ body }) => {
    db.service = body || [];
    return ok;
  },

  // 地圖指引
  "information/get_maps": () => FLOORS.map((floor) => ({ floor, image: db.maps[floor] || floorMap(floor, db.colors) })),
  "information/upload_map": ({ form, params }) => {
    db.tempMaps[params.floor] = `${form?.get("base64_img") || ""}#`;
    return ok;
  },
  "information/get_temp_map": ({ params }) => db.tempMaps[params.floor] || db.maps[params.floor] || floorMap(params.floor, db.colors),
  "information/delete_temp_map": ({ params }) => {
    delete db.tempMaps[params.floor];
    return ok;
  },
  "information/test_color_region": ({ params }) => {
    const region = regionNameOf(params.reg_name);
    if (!region) return "error";
    return floorMap(params.floor, { ...db.colors, [region]: params.color_code || db.colors[region] }, region);
  },
  "information/uploadNtest_icon": () => ok,
  "information/delete_temp_icon": () => ok,
  "information/get_region_parameter": () => ({ ...db.colors }),
  "information/confirm_upload": ({ body, params }) => {
    Object.assign(db.maps, db.tempMaps);
    db.tempMaps = {};
    if (String(params.only_map) !== "true" && body && Object.keys(body).length) {
      db.colors = { ...db.colors, ...body };
    }
    db.processUntil = Date.now() + 2500; // 假裝路線正在生成
    return ok;
  },
  "information/process_maps": () => ok,
  "information/process_state": () => Date.now() >= (db.processUntil || 0),

  // 數據
  "data/Top10_label_data": ({ params }) => stats.Top10_label_data(params),
  "data/Top10_brands": ({ params }) => stats.Top10_brands(params),
  "data/time_heat_map": ({ params }) => stats.time_heat_map(params),
  "data/age_gender_layer_data": ({ params }) => stats.age_gender_layer_data(params),
  "data/detect_data": ({ params }) => stats.detect_data(params),
  "data/timeline_data": ({ params }) => stats.timeline_data(params),
  "data/customer_type_data": ({ params }) => stats.customer_type_data(params),
  "data/get_email_list": ({ params }) => stats.get_email_list(params),
};

// ---------- axios adapter ----------
function httpError(status, data) {
  const err = new Error(`Request failed with status code ${status}`);
  err.status = status;
  err.data = data;
  return err;
}

function parseBody(data) {
  if (data == null || data === "") return {};
  if (typeof FormData !== "undefined" && data instanceof FormData) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
}

function pathOf(config) {
  let url = config.url || "";
  if (/^https?:\/\//.test(url)) url = new URL(url).pathname;
  url = url.split("?")[0].replace(/^\/+/, "");
  // 只取最後的 information/... 或 data/... 或 auth/...
  const m = url.match(/(auth|information|data)\/.*$/);
  return m ? m[0] : url;
}

const mockAdapter = (config) =>
  new Promise((resolve, reject) => {
    const path = pathOf(config);
    const handler = routes[path];
    const headers = typeof config.headers?.toJSON === "function" ? config.headers.toJSON() : config.headers || {};
    const form = typeof FormData !== "undefined" && config.data instanceof FormData ? config.data : null;
    const ctx = { params: config.params || {}, body: parseBody(config.data), form, headers };
    const respond = (status, data) => {
      const res = { data, status, statusText: status === 200 ? "OK" : "Error", headers: {}, config, request: {} };
      if (status >= 200 && status < 300) resolve(res);
      else {
        const err = new axios.AxiosError(`Request failed with status code ${status}`, "ERR_BAD_RESPONSE", config, {}, res);
        reject(err);
      }
    };
    setTimeout(() => {
      if (!handler) {
        console.warn("[demo] 沒有對應的假資料：", path);
        return respond(404, { detail: "展示模式沒有這個功能" });
      }
      try {
        const data = handler(ctx);
        save();
        console.info("[demo] 假資料回應", path, data);
        respond(200, data);
      } catch (e) {
        if (e && e.status) respond(e.status, e.data);
        else {
          console.error("[demo] 假資料發生錯誤", path, e);
          respond(500, { detail: String(e) });
        }
      }
    }, 120 + Math.random() * 180);
  });

// 嵌在別的網站的 iframe 裡時，瀏覽器可能封鎖第三方儲存空間，
// 一讀 localStorage / sessionStorage 就丟錯，登入會失敗。這時改用記憶體版本（重新整理後清空）。
function ensureStorage(name) {
  try {
    const s = window[name];
    const k = "__demo_test__";
    s.setItem(k, "1");
    s.removeItem(k);
  } catch {
    const data = new Map();
    const mem = {
      getItem: (k) => (data.has(String(k)) ? data.get(String(k)) : null),
      setItem: (k, v) => data.set(String(k), String(v)),
      removeItem: (k) => data.delete(String(k)),
      clear: () => data.clear(),
      key: (i) => [...data.keys()][i] ?? null,
      get length() {
        return data.size;
      },
    };
    try {
      Object.defineProperty(window, name, { value: mem, configurable: true });
      console.warn(`[demo] 瀏覽器封鎖了 ${name}，改用暫存在記憶體的版本`);
    } catch (e) {
      console.error(`[demo] 無法替換 ${name}`, e);
    }
  }
}

if (DEMO) {
  ensureStorage("localStorage");
  ensureStorage("sessionStorage");
  db = load();
  axios.defaults.adapter = mockAdapter;
  console.info("[demo] 展示模式：所有 API 都改用瀏覽器內的假資料，不會連到任何後端。");
}

export const isDemo = DEMO;
export function resetDemoData() {
  db = seed();
  save();
}

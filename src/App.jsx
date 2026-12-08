import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bath,
  Bell,
  CalendarDays,
  CarFront,
  Caravan,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  CircleHelp,
  ClipboardList,
  Clock3,
  CloudSun,
  Copy,
  Download,
  Droplets,
  Edit3,
  Eye,
  FileText,
  Gauge,
  Info,
  LayoutGrid,
  LifeBuoy,
  ListFilter,
  LocateFixed,
  Map,
  MapPin,
  Maximize2,
  Menu,
  MessageSquare,
  MoreHorizontal,
  Navigation,
  ParkingCircle,
  Pencil,
  Phone,
  Plus,
  PlugZap,
  Printer,
  Route,
  Search,
  Send,
  Settings2,
  Share2,
  ShowerHead,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  TreePine,
  Truck,
  UserRound,
  UsersRound,
  UtensilsCrossed,
  Volume2,
  Waves,
  Wind,
  X,
  Zap,
} from "lucide-react";

const BASE_DATE = "2026-12-08";

const statusMeta = {
  vacant: { label: "可预约", tone: "green" },
  occupied: { label: "已入住", tone: "ink" },
  arriving: { label: "待到店", tone: "amber" },
  reserved: { label: "已预约", tone: "blue" },
  maintenance: { label: "维护中", tone: "gray" },
};

const initialSites = [
  {
    id: "A01",
    name: "湖畔营位",
    status: "occupied",
    x: 25,
    y: 18,
    width: 8.6,
    length: 4.2,
    power: "16A",
    water: "独立水口",
    trailer: "可停 8m 拖挂",
    restroom: "约 60m",
    guest: "陆骁",
    plate: "苏A·7E21Q",
    pax: 3,
    checkout: "今日 11:30 离场",
    surface: "碎石 + 草地",
    note: "靠近湖岸，建议使用低亮度露营灯。",
  },
  {
    id: "A02",
    name: "林间营位",
    status: "vacant",
    x: 50,
    y: 15,
    width: 9.2,
    length: 4.5,
    power: "16A",
    water: "共享水口",
    trailer: "可停 9m 拖挂",
    restroom: "约 90m",
    surface: "碎石",
    note: "树荫覆盖率高，午后较凉爽。",
  },
  {
    id: "A03",
    name: "湖景营位",
    status: "arriving",
    x: 75,
    y: 18,
    width: 8.5,
    length: 4.2,
    power: "32A",
    water: "独立水口",
    trailer: "可停 8m 拖挂",
    restroom: "约 120m",
    guest: "贺知夏",
    plate: "浙B·3F6L8",
    pax: 2,
    eta: "12:30",
    surface: "碎石 + 草地",
    note: "最佳落日视野，车位左前方有黑水箱倾倒点。",
  },
  {
    id: "B01",
    name: "山径营位",
    status: "occupied",
    x: 25,
    y: 42,
    width: 7.8,
    length: 4,
    power: "16A",
    water: "独立水口",
    trailer: "仅限自行式",
    restroom: "约 150m",
    guest: "周予安",
    plate: "沪C·8M20Q",
    pax: 2,
    checkout: "明日 11:00 离场",
    surface: "碎石",
    note: "靠近林道，清晨可能有轻型接驳车经过。",
  },
  {
    id: "B02",
    name: "松风营位",
    status: "maintenance",
    x: 50,
    y: 43,
    width: 9.6,
    length: 4.6,
    power: "32A",
    water: "独立水口",
    trailer: "可停 10m 拖挂",
    restroom: "约 110m",
    surface: "碎石 + 木平台",
    note: "电力检修中，预计 15:00 恢复。",
  },
  {
    id: "B03",
    name: "杉影营位",
    status: "vacant",
    x: 75,
    y: 42,
    width: 10.2,
    length: 4.8,
    power: "32A",
    water: "独立水口",
    trailer: "可停 10m 拖挂",
    restroom: "约 80m",
    surface: "碎石",
    note: "进出动线宽敞，适合大型拖挂与新手倒车。",
  },
  {
    id: "C01",
    name: "篝火营位",
    status: "occupied",
    x: 25,
    y: 69,
    width: 8,
    length: 4,
    power: "16A",
    water: "共享水口",
    trailer: "仅限自行式",
    restroom: "约 40m",
    guest: "何清和",
    plate: "皖A·2K77S",
    pax: 4,
    checkout: "明日 12:00 离场",
    surface: "碎石 + 草地",
    note: "营位外侧设有共享篝火圈，离卫生间最近。",
  },
  {
    id: "C02",
    name: "星野营位",
    status: "vacant",
    x: 50,
    y: 69,
    width: 8.8,
    length: 4.4,
    power: "16A",
    water: "独立水口",
    trailer: "可停 9m 拖挂",
    restroom: "约 50m",
    surface: "草地",
    note: "视野开阔，夜间光污染较少。",
  },
  {
    id: "C03",
    name: "溪畔营位",
    status: "reserved",
    x: 75,
    y: 69,
    width: 9.4,
    length: 4.5,
    power: "32A",
    water: "独立水口",
    trailer: "可停 9.5m 拖挂",
    restroom: "约 100m",
    guest: "林屿",
    plate: "苏E·5R83M",
    pax: 3,
    eta: "11:10",
    surface: "碎石",
    note: "临溪，雨天水位上涨时请提醒客人远离河岸。",
  },
];

const initialArrivals = [
  {
    id: "AR-1208-01",
    guest: "陆骁",
    initial: "陆",
    phone: "138 **** 6521",
    plate: "苏A·7E21Q",
    vehicle: "福特全顺 · 自行式 B 型",
    site: "A01",
    pax: 3,
    eta: "09:40",
    date: BASE_DATE,
    group: "arrived",
    tag: "湖边位",
    request: "需要一条 10m 电源延长线",
  },
  {
    id: "AR-1208-02",
    guest: "周予安",
    initial: "周",
    phone: "139 **** 0836",
    plate: "沪C·8M20Q",
    vehicle: "上汽大通 · 自行式 C 型",
    site: "B01",
    pax: 2,
    eta: "10:10",
    date: BASE_DATE,
    group: "arrived",
    tag: "山径位",
    request: "带一只安静的小型犬",
  },
  {
    id: "AR-1208-03",
    guest: "林屿",
    initial: "林",
    phone: "137 **** 4198",
    plate: "苏E·5R83M",
    vehicle: "奔驰 Sprinter · 自行式 B 型",
    site: "C03",
    pax: 3,
    eta: "11:10",
    date: BASE_DATE,
    group: "upcoming",
    tag: "溪畔位",
    request: "希望预留一个靠近电源侧的位置",
  },
  {
    id: "AR-1208-04",
    guest: "贺知夏",
    initial: "贺",
    phone: "186 **** 9372",
    plate: "浙B·3F6L8",
    vehicle: "依维柯 · 自行式 C 型",
    site: "A03",
    pax: 2,
    eta: "12:30",
    date: BASE_DATE,
    group: "upcoming",
    tag: "湖景位",
    request: "预计携带两辆折叠自行车",
  },
  {
    id: "AR-1208-05",
    guest: "赵临川",
    initial: "赵",
    phone: "135 **** 2801",
    plate: "京N·1P06K",
    vehicle: "长城览众 · 自行式 C 型",
    site: "A02",
    pax: 4,
    eta: "14:00",
    date: BASE_DATE,
    group: "upcoming",
    tag: "林间位",
    request: "老人同行，希望靠近卫生间一侧",
  },
  {
    id: "AR-1208-06",
    guest: "陈青",
    initial: "陈",
    phone: "188 **** 1146",
    plate: "鲁B·6D92W",
    vehicle: "亚特房车 · 拖挂式",
    site: "B03",
    pax: 2,
    eta: "10:20",
    date: BASE_DATE,
    group: "delayed",
    tag: "杉影位",
    request: "拖挂总长约 8.7m，需协助倒车入位",
  },
];

const initialReservations = [
  ...initialArrivals.map((item) => ({
    id: `QS-${item.id.slice(-2)}`,
    guest: item.guest,
    phone: item.phone,
    plate: item.plate,
    vehicle: item.vehicle,
    site: item.site,
    pax: item.pax,
    eta: item.eta,
    date: item.date,
    status: item.group === "arrived" ? "已到店" : item.group === "delayed" ? "延迟" : "待到店",
  })),
  {
    id: "QS-1209-01",
    guest: "秦知远",
    phone: "136 **** 2019",
    plate: "浙A·9N21P",
    vehicle: "宇通房车 · 自行式 C 型",
    site: "B03",
    pax: 3,
    eta: "13:20",
    date: "2026-12-09",
    status: "待到店",
  },
  {
    id: "QS-1210-01",
    guest: "夏禾",
    phone: "151 **** 3207",
    plate: "苏F·2V18L",
    vehicle: "江铃旅居 · 自行式 B 型",
    site: "C02",
    pax: 2,
    eta: "15:40",
    date: "2026-12-10",
    status: "待到店",
  },
];

const partners = [
  {
    id: "willow",
    name: "柳溪湾露营地",
    distance: "3.2 km",
    drive: "约 8 分钟",
    sites: 4,
    price: "¥260 / 晚",
    address: "柳溪路 118 号，沿营地南门出后右转直行",
    highlight: "同级水电桩 · 可停 10m 房车",
  },
  {
    id: "pine",
    name: "松谷野奢营地",
    distance: "6.8 km",
    drive: "约 14 分钟",
    sites: 2,
    price: "¥320 / 晚",
    address: "松谷大道 42 号，经环湖北路向北",
    highlight: "临湖营位 · 独立卫浴",
  },
  {
    id: "stone",
    name: "石桥房车驿站",
    distance: "9.5 km",
    drive: "约 18 分钟",
    sites: 6,
    price: "¥220 / 晚",
    address: "石桥镇溪山路 6 号，沿 204 省道向西",
    highlight: "24h 值守 · 大车友好",
  },
];

const navItems = [
  { id: "map", label: "营位图", icon: LayoutGrid },
  { id: "arrivals", label: "到店管理", icon: UsersRound, badge: 6 },
  { id: "reservations", label: "预约列表", icon: ClipboardList },
  { id: "customers", label: "客户与车队", icon: CarFront },
  { id: "settings", label: "营地设置", icon: Settings2 },
];

function cx(...values) {
  return values.filter(Boolean).join(" ");
}

function loadStoredState(key, fallback) {
  try {
    const stored = window.localStorage.getItem(`qiyecamp:${key}`);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function parseLocalDate(dateString) {
  return new Date(`${dateString}T12:00:00`);
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDate(dateString, delta) {
  const date = parseLocalDate(dateString);
  date.setDate(date.getDate() + delta);
  return toDateInputValue(date);
}

function formatDateLabel(dateString) {
  const date = parseLocalDate(dateString);
  const weekday = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][date.getDay()];
  return `${date.getMonth() + 1}月${date.getDate()}日 ${weekday}`;
}

function effectiveStatus(site, date, overrides) {
  if (overrides[date]?.[site.id]) return overrides[date][site.id];
  if (date === BASE_DATE) return site.status;
  if (site.status === "maintenance") return "maintenance";
  const datePart = Number(date.slice(-2));
  const index = initialSites.findIndex((item) => item.id === site.id);
  const value = (datePart * 3 + index * 4 + site.id.charCodeAt(0)) % 10;
  if (value < 3) return "vacant";
  if (value < 6) return "occupied";
  if (value < 8) return "reserved";
  return "arriving";
}

function StatusPill({ status, dot = true, subtle = false }) {
  const meta = statusMeta[status] || statusMeta.vacant;
  return (
    <span className={cx("status-pill", `status-${meta.tone}`, subtle && "status-subtle")}>
      {dot && <i />}
      {meta.label}
    </span>
  );
}

function Sidebar({ activeView, onChange, onUnavailable }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <TreePine size={21} strokeWidth={1.8} />
        </div>
        <div className="brand-copy">
          <strong>栖野营地</strong>
          <span>QIYE CAMP</span>
        </div>
      </div>

      <div className="property-switcher">
        <span className="property-avatar">柳</span>
        <div>
          <strong>柳溪谷营地</strong>
          <span>湖州 · 安吉</span>
        </div>
        <ChevronDown size={15} />
      </div>

      <nav className="nav">
        <p className="nav-label">工作台</p>
        {navItems.slice(0, 3).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={cx("nav-item", activeView === item.id && "active")}
              onClick={() => onChange(item.id)}
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
              {item.badge && <b>{item.badge}</b>}
            </button>
          );
        })}
        <p className="nav-label nav-label-spaced">管理</p>
        {navItems.slice(3).map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} className="nav-item" onClick={onUnavailable}>
              <Icon size={19} strokeWidth={1.8} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-spacer" />
      <div className="weather-card">
        <div className="weather-top">
          <CloudSun size={25} strokeWidth={1.5} />
          <span className="weather-temp">14°</span>
          <span className="weather-state">多云</span>
        </div>
        <p>安吉 · 东北风 2 级</p>
        <div className="weather-divider" />
        <div className="weather-bottom">
          <span><i className="live-dot" /> 营地开放中</span>
          <span>18:04 日落</span>
        </div>
      </div>

      <div className="owner-card">
        <div className="owner-avatar">朔</div>
        <div>
          <strong>林朔</strong>
          <span>营地主理人</span>
        </div>
        <button title="帮助"><CircleHelp size={17} /></button>
      </div>
    </aside>
  );
}

function Topbar({ onSearch, onNotify }) {
  return (
    <header className="topbar">
      <div className="topbar-breadcrumb">
        <span>柳溪谷营地</span>
        <ChevronRight size={14} />
        <strong>运营工作台</strong>
      </div>
      <div className="topbar-actions">
        <button className="topbar-search" onClick={onSearch}>
          <Search size={16} />
          <span>搜索预约、车牌或客人</span>
          <kbd>⌘ K</kbd>
        </button>
        <button className="icon-button" onClick={onNotify} title="通知">
          <Bell size={18} />
          <i className="notification-dot" />
        </button>
        <span className="topbar-divider" />
        <div className="sync-state">
          <i className="live-dot" />
          数据已同步
        </div>
      </div>
    </header>
  );
}

function DateSwitcher({ date, onChange }) {
  return (
    <div className="date-switcher">
      <button onClick={() => onChange(shiftDate(date, -1))} aria-label="前一天">
        <ChevronLeft size={17} />
      </button>
      <label>
        <CalendarDays size={17} />
        <span>{formatDateLabel(date)}</span>
        <input
          type="date"
          value={date}
          onChange={(event) => onChange(event.target.value)}
          aria-label="选择日期"
        />
      </label>
      <button onClick={() => onChange(shiftDate(date, 1))} aria-label="后一天">
        <ChevronRight size={17} />
      </button>
    </div>
  );
}

function PageHeading({ eyebrow, title, subtitle, children }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="page-actions">{children}</div>
    </div>
  );
}

function MapIllustration() {
  return (
    <svg className="map-art" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a9cec0" />
          <stop offset="100%" stopColor="#83b8ab" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8eed8" />
          <stop offset="100%" stopColor="#dfe9d1" />
        </linearGradient>
        <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#8ea17a" opacity=".22" />
        </pattern>
      </defs>
      <rect width="1000" height="620" fill="#eef1e4" />
      <rect width="1000" height="620" fill="url(#dots)" />
      <path d="M-50 480 C130 405 127 278 263 229 C385 184 469 214 577 175 C708 128 827 85 1040 65 L1040 690 L-50 690Z" fill="url(#grass)" opacity=".85" />
      <path d="M-60 583 C116 534 210 550 318 501 C418 455 480 389 624 380 C769 372 843 405 1056 352 L1056 670 L-60 670Z" fill="#d7e8d9" />
      <path d="M-35 136 C108 70 190 91 280 42" fill="none" stroke="#d6e2cf" strokeWidth="70" strokeLinecap="round" opacity=".7" />
      <path
        d="M-30 550 C140 522 199 515 274 454 C357 386 339 324 454 289 C572 253 633 300 733 254 C816 216 867 171 1030 160"
        fill="none"
        stroke="#d5c4a6"
        strokeWidth="58"
        strokeLinecap="round"
        opacity=".5"
      />
      <path
        d="M-30 550 C140 522 199 515 274 454 C357 386 339 324 454 289 C572 253 633 300 733 254 C816 216 867 171 1030 160"
        fill="none"
        stroke="#f8f1e4"
        strokeWidth="43"
        strokeLinecap="round"
      />
      <path d="M728 252 C752 306 783 338 838 349 C890 359 923 377 1042 379" fill="none" stroke="#d5c4a6" strokeWidth="44" strokeLinecap="round" opacity=".48" />
      <path d="M728 252 C752 306 783 338 838 349 C890 359 923 377 1042 379" fill="none" stroke="#f8f1e4" strokeWidth="31" strokeLinecap="round" />
      <path d="M255 444 C255 390 258 355 310 327" fill="none" stroke="#f8f1e4" strokeWidth="26" strokeLinecap="round" />
      <path d="M-15 498 C72 484 87 477 146 450 C192 429 237 418 274 431" fill="none" stroke="#86bdb2" strokeWidth="36" strokeLinecap="round" opacity=".75" />
      <path d="M-12 499 C76 483 90 477 146 450 C193 428 236 417 276 431" fill="none" stroke="#b6d8cf" strokeWidth="16" strokeLinecap="round" />
      <g opacity=".95">
        <circle cx="68" cy="105" r="22" fill="#b9ccab" />
        <circle cx="94" cy="96" r="14" fill="#a5bc95" />
        <circle cx="43" cy="87" r="13" fill="#a9c19b" />
        <circle cx="355" cy="107" r="14" fill="#b4c9a6" />
        <circle cx="894" cy="96" r="25" fill="#b9ccab" />
        <circle cx="932" cy="116" r="16" fill="#a9c19b" />
        <circle cx="629" cy="123" r="17" fill="#b4c9a6" />
        <circle cx="659" cy="109" r="10" fill="#9fb791" />
        <circle cx="897" cy="462" r="19" fill="#aac19c" />
        <circle cx="925" cy="441" r="11" fill="#b9ccab" />
        <circle cx="120" cy="327" r="17" fill="#b2c7a3" />
        <circle cx="144" cy="309" r="9" fill="#9fb791" />
        <circle cx="858" cy="269" r="12" fill="#aac19c" />
      </g>
      <g fill="#eef1e4" opacity=".65">
        <ellipse cx="177" cy="337" rx="58" ry="25" />
        <ellipse cx="249" cy="294" rx="34" ry="13" />
        <ellipse cx="812" cy="195" rx="43" ry="18" />
      </g>
    </svg>
  );
}

function SiteCard({ site, status, selected, onClick }) {
  const meta = statusMeta[status];
  return (
    <button
      className={cx("site-card", `site-card-${meta.tone}`, selected && "selected")}
      style={{ left: `${site.x}%`, top: `${site.y}%` }}
      onClick={onClick}
    >
      <span className="site-connector" />
      <div className="site-card-head">
        <span className="site-code">{site.id}</span>
        <span className={cx("site-status", `site-status-${meta.tone}`)}>
          <i />
          {meta.label}
        </span>
      </div>
      <div className="site-dimension">
        {site.width} <span>×</span> {site.length} m
      </div>
      <div className="site-facilities">
        <span><Zap size={11} /> {site.power}</span>
        <span><Droplets size={11} /> {site.water === "独立水口" ? "独立水" : "共享水"}</span>
        <span><Bath size={11} /> {site.restroom.replace("约 ", "")}</span>
      </div>
      <div className="site-card-bottom">
        {status === "vacant" ? (
          <>
            <span>点击预约</span>
            <ArrowRight size={13} />
          </>
        ) : status === "maintenance" ? (
          <span>预计 15:00 恢复</span>
        ) : (
          <>
            <span>{site.plate || "待录入车辆"}</span>
            <Caravan size={14} />
          </>
        )}
      </div>
    </button>
  );
}

function MapView({
  sites,
  selectedSiteId,
  onSelectSite,
  selectedDate,
  onDateChange,
  onNewReservation,
  onStandby,
  onEditSite,
  overrides,
  toast,
}) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [mapMode, setMapMode] = useState("map");
  const decoratedSites = sites.map((site) => ({
    ...site,
    currentStatus: effectiveStatus(site, selectedDate, overrides),
  }));
  const selectedSite =
    decoratedSites.find((site) => site.id === selectedSiteId) || decoratedSites[0];
  const availability = decoratedSites.filter((site) => site.currentStatus === "vacant").length;
  const occupied = decoratedSites.filter((site) => site.currentStatus === "occupied").length;
  const arrivals = decoratedSites.filter((site) => site.currentStatus === "arriving").length;
  const visibleSites = decoratedSites.filter(
    (site) => statusFilter === "all" || site.currentStatus === statusFilter
  );

  return (
    <>
      <PageHeading
        eyebrow="今日运营 · 实时"
        title="营位图"
        subtitle="掌握每个营位的规格、设施与当日预订状态"
      >
        <DateSwitcher date={selectedDate} onChange={onDateChange} />
        <button className="button button-secondary" onClick={onStandby}>
          <Share2 size={17} />
          满位候补
        </button>
        <button className="button button-primary" onClick={() => onNewReservation(null)}>
          <Plus size={18} />
          新建预约
        </button>
      </PageHeading>

      <div className="availability-strip">
        <div className="availability-main">
          <span className="availability-icon"><ParkingCircle size={20} /></span>
          <div>
            <strong>{availability}<small> / {decoratedSites.length}</small></strong>
            <span>{formatDateLabel(selectedDate)} 可用营位</span>
          </div>
        </div>
        <div className="availability-stats">
          <span><i className="legend-dot vacant" /> 可预约 <b>{availability}</b></span>
          <span><i className="legend-dot occupied" /> 已入住 <b>{occupied}</b></span>
          <span><i className="legend-dot arriving" /> 待到店 <b>{arrivals}</b></span>
          <span><i className="legend-dot maintenance" /> 维护中 <b>{decoratedSites.filter((site) => site.currentStatus === "maintenance").length}</b></span>
        </div>
        <div className="availability-weather">
          <Wind size={17} />
          <span>适合入营</span>
          <b>14°C</b>
        </div>
      </div>

      <div className="map-layout">
        <section className="panel map-panel">
          <div className="map-toolbar">
            <div className="map-title">
              <span className="live-label"><i className="live-dot" /> 实时平面图</span>
              <span className="muted">最后同步 10:42</span>
            </div>
            <div className="map-toolbar-actions">
              <div className="filter-select">
                <ListFilter size={15} />
                <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                  <option value="all">全部状态</option>
                  <option value="vacant">可预约</option>
                  <option value="occupied">已入住</option>
                  <option value="arriving">待到店</option>
                  <option value="reserved">已预约</option>
                  <option value="maintenance">维护中</option>
                </select>
                <ChevronDown size={13} />
              </div>
              <div className="view-toggle">
                <button className={mapMode === "map" ? "active" : ""} onClick={() => setMapMode("map")} title="平面图">
                  <Map size={15} />
                </button>
                <button className={mapMode === "list" ? "active" : ""} onClick={() => setMapMode("list")} title="列表">
                  <Menu size={15} />
                </button>
              </div>
              <button className="map-icon-button" onClick={() => toast("营位图已适配当前屏幕")} title="全屏查看">
                <Maximize2 size={16} />
              </button>
            </div>
          </div>

          <div className={cx("camp-map", mapMode === "list" && "map-list-mode")}>
            <MapIllustration />
            <div className="map-road-label">营地主环道</div>

            <div className="facility facility-restroom" style={{ left: "6%", top: "12%" }}>
              <span><ShowerHead size={15} /></span>
              <b>洗漱间</b>
            </div>
            <div className="facility facility-water" style={{ left: "60%", top: "55%" }}>
              <span><Droplets size={14} /></span>
              <b>取水点</b>
            </div>
            <div className="facility facility-trash" style={{ left: "91%", top: "56%" }}>
              <span><Trash2 size={14} /></span>
              <b>垃圾站</b>
            </div>
            <div className="map-creek-label"><Waves size={12} /> 柳溪</div>
            <div className="map-entrance" style={{ left: "7%", top: "83%" }}>
              <span className="entrance-pointer"><Navigation size={14} /></span>
              <div><b>营地南门</b><small>访客入口</small></div>
            </div>
            <div className="map-compass"><span>N</span><Navigation size={20} /></div>

            {visibleSites.map((site) => (
              <SiteCard
                key={site.id}
                site={site}
                status={site.currentStatus}
                selected={selectedSite.id === site.id}
                onClick={() => onSelectSite(site.id)}
              />
            ))}

            <div className="map-legend">
              <span><i className="legend-dot vacant" /> 可预约</span>
              <span><i className="legend-dot occupied" /> 已入住</span>
              <span><i className="legend-dot arriving" /> 待到店</span>
              <span><i className="legend-dot reserved" /> 已预约</span>
              <span><i className="legend-dot maintenance" /> 维护中</span>
            </div>

            <div className="map-hint">
              <LocateFixed size={14} />
              点击营位查看规格
            </div>
          </div>
        </section>

        <SiteInspector
          site={selectedSite}
          status={selectedSite.currentStatus}
          date={selectedDate}
          onEdit={() => onEditSite(selectedSite)}
          onReserve={() => onNewReservation(selectedSite.id)}
          onStandby={onStandby}
        />
      </div>
    </>
  );
}

function SiteInspector({ site, status, date, onEdit, onReserve, onStandby }) {
  const occupiedLike = ["occupied", "arriving", "reserved"].includes(status);
  return (
    <aside className="panel site-inspector">
      <div className="inspector-visual">
        <div className="visual-sun" />
        <div className="visual-hill visual-hill-back" />
        <div className="visual-hill visual-hill-front" />
        <div className="visual-water" />
        <div className="visual-cabin">
          <span />
          <i />
        </div>
        <span className="visual-tree visual-tree-one"><TreePine size={28} /></span>
        <span className="visual-tree visual-tree-two"><TreePine size={20} /></span>
        <div className="visual-topline">
          <span>{site.id}</span>
          <button onClick={onEdit} title="编辑营位"><Pencil size={14} /></button>
        </div>
      </div>
      <div className="inspector-head">
        <div>
          <div className="inspector-titleline">
            <h2>{site.id} · {site.name}</h2>
            <StatusPill status={status} />
          </div>
          <p>{site.surface} · 面向湖岸</p>
        </div>
        <button className="more-button" title="更多操作"><MoreHorizontal size={18} /></button>
      </div>

      <div className="inspector-section">
        <div className="section-title">
          <h3>营位规格</h3>
          <button className="text-button" onClick={onEdit}>编辑资料</button>
        </div>
        <div className="spec-grid">
          <div className="spec-item">
            <span><Maximize2 size={16} /></span>
            <div><small>车位尺寸</small><strong>{site.width} × {site.length} m</strong></div>
          </div>
          <div className="spec-item">
            <span><Zap size={16} /></span>
            <div><small>电力</small><strong>{site.power} · 交流电</strong></div>
          </div>
          <div className="spec-item">
            <span><Droplets size={16} /></span>
            <div><small>供水</small><strong>{site.water}</strong></div>
          </div>
          <div className="spec-item">
            <span><Caravan size={16} /></span>
            <div><small>拖挂适配</small><strong>{site.trailer}</strong></div>
          </div>
          <div className="spec-item">
            <span><Bath size={16} /></span>
            <div><small>离卫生间</small><strong>步行 {site.restroom}</strong></div>
          </div>
          <div className="spec-item">
            <span><Gauge size={16} /></span>
            <div><small>地面材质</small><strong>{site.surface}</strong></div>
          </div>
        </div>
      </div>

      <div className="inspector-tip">
        <Info size={15} />
        <p>{site.note}</p>
      </div>

      {occupiedLike ? (
        <div className="inspector-section guest-section">
          <div className="section-title">
            <h3>{status === "arriving" ? "今日到店" : "当前客人"}</h3>
            <button className="text-button">查看详情</button>
          </div>
          <div className="guest-row">
            <div className="guest-avatar">{site.guest?.slice(0, 1) || "客"}</div>
            <div className="guest-info">
              <strong>{site.guest || "待录入"}</strong>
              <span><CarFront size={13} /> {site.plate || "待录入车牌"}</span>
            </div>
            <span className="guest-count"><UserRound size={13} /> {site.pax || 2} 位</span>
          </div>
          <div className="guest-meta">
            <span><Clock3 size={13} /> {site.eta ? `预计 ${site.eta} 到店` : site.checkout}</span>
            <span className="muted"><Phone size={13} /> 已留联系方式</span>
          </div>
        </div>
      ) : (
        <div className="vacant-card">
          <div className="vacant-card-icon"><CheckCircle2 size={20} /></div>
          <div>
            <strong>该营位可预约</strong>
            <p>{formatDateLabel(date)} · 基础价 ¥{site.id.startsWith("B") ? "320" : "280"} / 晚</p>
          </div>
        </div>
      )}

      <div className="inspector-actions">
        {status === "vacant" ? (
          <button className="button button-primary button-full" onClick={onReserve}>
            <Plus size={17} />
            为此营位创建预约
          </button>
        ) : (
          <button className="button button-primary button-full" onClick={() => window.print()}>
            <Printer size={17} />
            打印营位单
          </button>
        )}
        <button className="button button-secondary button-full" onClick={onStandby}>
          <Share2 size={16} />
          附近候补
        </button>
      </div>
    </aside>
  );
}

function ArrivalsView({
  arrivals,
  selectedDate,
  onDateChange,
  onOpenBriefing,
  onCheckIn,
  onNewReservation,
  toast,
}) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const dayArrivals = arrivals
    .filter((item) => item.date === selectedDate)
    .filter((item) =>
      [item.guest, item.plate, item.site].join(" ").toLowerCase().includes(searchTerm.toLowerCase())
    );
  const groups = [
    {
      id: "upcoming",
      title: "未到",
      subtitle: "按预计到达时间排序",
      icon: Clock3,
      items: dayArrivals.filter((item) => item.group === "upcoming").sort((a, b) => a.eta.localeCompare(b.eta)),
    },
    {
      id: "arrived",
      title: "已到",
      subtitle: "已完成入场登记",
      icon: CheckCircle2,
      items: dayArrivals.filter((item) => item.group === "arrived").sort((a, b) => a.eta.localeCompare(b.eta)),
    },
    {
      id: "delayed",
      title: "延迟",
      subtitle: "需再次确认到达时间",
      icon: AlertCircle,
      items: dayArrivals.filter((item) => item.group === "delayed").sort((a, b) => a.eta.localeCompare(b.eta)),
    },
  ];
  const filteredGroups = activeFilter === "all" ? groups : groups.filter((group) => group.id === activeFilter);

  return (
    <>
      <PageHeading
        eyebrow="今日到店 · 按时间排列"
        title="到店管理"
        subtitle="跟进客人抵达状态，一键生成入场说明"
      >
        <DateSwitcher date={selectedDate} onChange={onDateChange} />
        <button className="button button-secondary" onClick={() => toast("到店名单已导出为 CSV")}>
          <Download size={17} />
          导出名单
        </button>
        <button className="button button-primary" onClick={() => onNewReservation(null)}>
          <Plus size={18} />
          登记新到店
        </button>
      </PageHeading>

      <div className="arrival-summary">
        <div className="arrival-summary-lead">
          <span className="summary-date">{parseLocalDate(selectedDate).getDate()}</span>
          <div>
            <strong>{formatDateLabel(selectedDate)}</strong>
            <span>共 {dayArrivals.length} 组客人计划到店</span>
          </div>
        </div>
        <div className="arrival-metrics">
          <div><span className="metric-dot upcoming" /><small>未到</small><b>{groups[0].items.length}</b></div>
          <div><span className="metric-dot arrived" /><small>已到</small><b>{groups[1].items.length}</b></div>
          <div><span className="metric-dot delayed" /><small>延迟</small><b>{groups[2].items.length}</b></div>
          <div><span className="metric-dot total" /><small>预计总人数</small><b>{dayArrivals.reduce((sum, item) => sum + Number(item.pax), 0)}</b></div>
        </div>
        <button className="arrival-help"><CircleHelp size={16} /> 到店流程说明</button>
      </div>

      <div className="arrival-toolbar">
        <div className="segmented-tabs">
          <button className={activeFilter === "all" ? "active" : ""} onClick={() => setActiveFilter("all")}>全部 <b>{dayArrivals.length}</b></button>
          {groups.map((group) => (
            <button key={group.id} className={activeFilter === group.id ? "active" : ""} onClick={() => setActiveFilter(group.id)}>
              {group.title} <b>{group.items.length}</b>
            </button>
          ))}
        </div>
        <label className="inline-search">
          <Search size={15} />
          <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="搜索客人、车牌或营位" />
        </label>
        <button className="icon-text-button"><SlidersHorizontal size={15} /> 筛选</button>
      </div>

      <div className={cx("arrival-board", activeFilter !== "all" && "arrival-board-single")}>
        {filteredGroups.map((group) => {
          const Icon = group.icon;
          return (
            <section className={cx("arrival-column", `arrival-column-${group.id}`)} key={group.id}>
              <header className="arrival-column-head">
                <div className="arrival-column-title">
                  <span><Icon size={17} /></span>
                  <div><h2>{group.title}</h2><p>{group.subtitle}</p></div>
                </div>
                <span className="column-count">{group.items.length}</span>
              </header>
              <div className="arrival-list">
                {group.items.map((arrival) => (
                  <button className={cx("arrival-card", group.id === "delayed" && "delayed")} key={arrival.id} onClick={() => onOpenBriefing(arrival)}>
                    <div className="arrival-time">
                      <strong>{arrival.eta}</strong>
                      <span>{group.id === "arrived" ? "已到店" : group.id === "delayed" ? "预计延迟" : "预计到达"}</span>
                    </div>
                    <div className="arrival-card-top">
                      <div className="arrival-guest">
                        <div className="arrival-avatar">{arrival.initial}</div>
                        <div><strong>{arrival.guest}</strong><span>{arrival.phone}</span></div>
                      </div>
                      <span className="site-chip">{arrival.site} · {arrival.tag}</span>
                    </div>
                    <div className="arrival-vehicle">
                      <span className="mini-vehicle-icon"><Caravan size={16} /></span>
                      <div><strong>{arrival.plate}</strong><span>{arrival.vehicle}</span></div>
                      <span className="pax-chip">{arrival.pax} 人</span>
                    </div>
                    {arrival.request && (
                      <div className="arrival-request">
                        <MessageSquare size={13} />
                        <span>{arrival.request}</span>
                      </div>
                    )}
                    <div className="arrival-card-footer">
                      <span className="briefing-ready"><FileText size={13} /> 入场说明已生成</span>
                      {group.id === "upcoming" ? (
                        <span className="card-arrow"><ChevronRight size={16} /></span>
                      ) : group.id === "arrived" ? (
                        <span className="arrived-check"><Check size={14} /> 已登记</span>
                      ) : (
                        <span className="delay-contact" onClick={(event) => { event.stopPropagation(); toast(`正在拨打 ${arrival.guest} 的电话`); }}><Phone size={13} /> 联系客人</span>
                      )}
                    </div>
                  </button>
                ))}
                {group.items.length === 0 && (
                  <div className="empty-column">
                    <CheckCircle2 size={24} />
                    <strong>{searchTerm ? "没有匹配记录" : "暂无客人"}</strong>
                    <span>{searchTerm ? "换个关键词试试" : "该状态目前没有客人"}</span>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function ReservationsView({
  reservations,
  selectedDate,
  onDateChange,
  onNewReservation,
  onOpenBriefing,
  arrivals,
  toast,
}) {
  const [query, setQuery] = useState("");
  const [dateScope, setDateScope] = useState("all");
  const filtered = reservations.filter((reservation) => {
    const matchQuery = [reservation.guest, reservation.plate, reservation.site, reservation.id]
      .join(" ")
      .toLowerCase()
      .includes(query.toLowerCase());
    const matchDate = dateScope === "all" || reservation.date === selectedDate;
    return matchQuery && matchDate;
  });

  return (
    <>
      <PageHeading
        eyebrow="预订与排期"
        title="预约列表"
        subtitle="统一管理到店时间、车辆信息与营位安排"
      >
        <DateSwitcher date={selectedDate} onChange={onDateChange} />
        <button className="button button-secondary" onClick={() => toast("预约清单已导出")}>
          <Download size={17} />
          导出
        </button>
        <button className="button button-primary" onClick={() => onNewReservation(null)}>
          <Plus size={18} />
          新建预约
        </button>
      </PageHeading>

      <div className="reservation-kpis">
        <div className="kpi-card">
          <span className="kpi-icon tan"><CalendarDays size={19} /></span>
          <div><small>今日预约</small><strong>{reservations.filter((item) => item.date === selectedDate).length}<b> 单</b></strong></div>
          <span className="kpi-trend">较昨日 +2</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-icon green"><CheckCircle2 size={19} /></span>
          <div><small>已确认</small><strong>{reservations.filter((item) => item.date === selectedDate && item.status !== "待确认").length}<b> 单</b></strong></div>
          <span className="kpi-trend">确认率 100%</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-icon blue"><UsersRound size={19} /></span>
          <div><small>预计到店人数</small><strong>{reservations.filter((item) => item.date === selectedDate).reduce((sum, item) => sum + Number(item.pax), 0)}<b> 人</b></strong></div>
          <span className="kpi-neutral">6 组客人</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-icon orange"><Sparkles size={19} /></span>
          <div><small>特殊需求</small><strong>{reservations.filter((item) => item.date === selectedDate).length > 0 ? 3 : 0}<b> 条</b></strong></div>
          <span className="kpi-neutral">均已备注</span>
        </div>
      </div>

      <section className="panel reservation-panel">
        <div className="reservation-toolbar">
          <div className="segmented-tabs compact">
            <button className={dateScope === "all" ? "active" : ""} onClick={() => setDateScope("all")}>全部预约</button>
            <button className={dateScope === "selected" ? "active" : ""} onClick={() => setDateScope("selected")}>当日预约</button>
          </div>
          <div className="reservation-toolbar-right">
            <label className="inline-search wide">
              <Search size={15} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索客人、车牌或预约号" />
            </label>
            <button className="icon-text-button"><ListFilter size={15} /> 状态</button>
            <button className="icon-text-button"><CalendarDays size={15} /> 日期</button>
          </div>
        </div>
        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>预约号</th>
                <th>客人 / 车辆</th>
                <th>营位</th>
                <th>到店日期</th>
                <th>人数</th>
                <th>状态</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filtered.map((reservation) => (
                <tr key={reservation.id}>
                  <td><strong className="order-id">{reservation.id}</strong></td>
                  <td>
                    <div className="table-guest">
                      <div className="table-avatar">{reservation.guest.slice(0, 1)}</div>
                      <div>
                        <strong>{reservation.guest}</strong>
                        <span>{reservation.plate} · {reservation.vehicle}</span>
                      </div>
                    </div>
                  </td>
                  <td><span className="table-site">{reservation.site}</span></td>
                  <td>
                    <div className="table-date"><strong>{formatDateLabel(reservation.date).replace(" ", " · ")}</strong><span>预计 {reservation.eta} 到店</span></div>
                  </td>
                  <td><span className="table-pax"><UserRound size={13} /> {reservation.pax}</span></td>
                  <td>
                    <span className={cx("table-status", reservation.status === "延迟" && "warning", reservation.status === "已到店" && "success")}>
                      <i /> {reservation.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="table-action"
                      onClick={() => {
                        const arrival = arrivals.find((item) => item.guest === reservation.guest);
                        if (arrival) onOpenBriefing(arrival);
                        else toast("该预约尚未到店，入场说明将在到店当日生成");
                      }}
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="table-empty">
              <Search size={23} />
              <strong>没有找到预约</strong>
              <span>尝试更换关键词或日期范围</span>
            </div>
          )}
        </div>
        <div className="table-footer">
          <span>共 {filtered.length} 条预约</span>
          <div className="pagination">
            <button disabled><ChevronLeft size={15} /></button>
            <button className="active">1</button>
            <button disabled><ChevronRight size={15} /></button>
          </div>
        </div>
      </section>
    </>
  );
}

function ModalShell({ children, onClose, className = "" }) {
  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className={cx("modal", className)} role="dialog" aria-modal="true">
        {children}
      </div>
    </div>
  );
}

function BriefingModal({ arrival, site, onClose, onCheckIn, toast, onCopy }) {
  const checkIn = arrival.group === "arrived";
  const briefingLines = [
    "推荐入口：营地南门 · 访客入口（柳溪路进入）",
    "营地限速：全程不超过 10 km/h，请低速慢行",
    "垃圾点：南门入口右转 40m，分类投放",
    "灰水排放：洗漱间北侧，仅限灰水，禁止倾倒黑水",
    "夜间安静时间：22:00 — 次日 07:00",
  ];
  const briefingText = `栖野营地 · 入场说明
客人：${arrival.guest}
营位：${arrival.site}（${arrival.tag}）
预计到达：${arrival.eta}

${briefingLines.join("\n")}

抵达南门后请出示车牌 ${arrival.plate}，工作人员将协助引导入位。`;

  return (
    <ModalShell onClose={onClose} className="briefing-modal">
      <button className="modal-close" onClick={onClose}><X size={19} /></button>
      <div className="briefing-route">
        <div className="briefing-brand"><TreePine size={18} /> 栖野营地</div>
        <div className="route-copy">
          <span>QUICK CHECK-IN</span>
          <h2>欢迎抵达<br />柳溪谷</h2>
          <p>一份清晰、友好的到店指引，让客人从入口开始就感到安心。</p>
        </div>
        <div className="route-illustration">
          <svg viewBox="0 0 280 230" preserveAspectRatio="none">
            <path d="M22 202 C52 176 57 145 100 129 C150 110 167 67 253 40" fill="none" stroke="#d5b77f" strokeWidth="30" strokeLinecap="round" opacity=".22" />
            <path d="M22 202 C52 176 57 145 100 129 C150 110 167 67 253 40" fill="none" stroke="#f1e6d3" strokeWidth="12" strokeLinecap="round" strokeDasharray="4 8" />
            <circle cx="22" cy="202" r="9" fill="#f1e6d3" />
            <circle cx="22" cy="202" r="17" fill="none" stroke="#f1e6d3" opacity=".28" />
            <circle cx="253" cy="40" r="8" fill="#e9a77c" />
            <circle cx="253" cy="40" r="14" fill="none" stroke="#e9a77c" opacity=".3" />
          </svg>
          <span className="route-entrance"><Navigation size={13} /> 南门入口</span>
          <span className="route-site"><MapPin size={13} /> {arrival.site}</span>
        </div>
        <div className="route-meta">
          <span><Gauge size={14} /> 限速 10 km/h</span>
          <span><Volume2 size={14} /> 安静 22:00</span>
        </div>
      </div>
      <div className="briefing-content">
        <div className="briefing-title-row">
          <div>
            <span className="modal-kicker"><FileText size={14} /> 入场说明 · 已生成</span>
            <h2>{arrival.guest}，欢迎入营</h2>
            <p>{formatDateLabel(arrival.date)} · {arrival.site}（{arrival.tag}）· 预计 {arrival.eta} 到达</p>
          </div>
          <span className="briefing-status"><i /> {checkIn ? "已到店" : "待到店"}</span>
        </div>

        <div className="guest-summary-bar">
          <div className="summary-avatar">{arrival.initial}</div>
          <div className="summary-guest"><strong>{arrival.guest}</strong><span>{arrival.phone}</span></div>
          <span className="summary-divider" />
          <div className="summary-item"><Caravan size={16} /><span>{arrival.plate}<small>{arrival.vehicle}</small></span></div>
          <div className="summary-item"><UsersRound size={16} /><span>{arrival.pax} 位客人<small>{site?.power || "16A"} 电力桩</small></span></div>
        </div>

        <div className="briefing-list">
          <BriefingItem icon={Navigation} title="推荐入口" value="南门 · 访客入口" detail="柳溪路进入，沿主环道行驶 260m" tone="green" />
          <BriefingItem icon={Gauge} title="营地限速" value="全程 ≤ 10 km/h" detail="请低速慢行，注意儿童与营地动物" tone="amber" />
          <BriefingItem icon={Trash2} title="垃圾投放" value="南门右转 40m" detail="厨余、可回收与其它垃圾分类投放" tone="blue" />
          <BriefingItem icon={Droplets} title="灰水排放" value="洗漱间北侧" detail="仅限灰水，请勿倾倒黑水或厨余残渣" tone="teal" />
          <BriefingItem icon={Volume2} title="夜间安静" value="22:00 — 次日 07:00" detail="请关闭外放音响，营火于 21:30 前熄灭" tone="ink" />
        </div>

        {arrival.request && (
          <div className="special-request">
            <MessageSquare size={15} />
            <div><strong>客人备注</strong><span>{arrival.request}</span></div>
          </div>
        )}

        <div className="modal-actions briefing-actions">
          <button className="button button-secondary" onClick={() => onCopy(briefingText)}>
            <Copy size={16} /> 复制说明
          </button>
          <button className="button button-secondary" onClick={() => window.print()}>
            <Printer size={16} /> 打印
          </button>
          <button className="button button-primary" onClick={() => checkIn ? toast("入场说明已重新发送给客人") : onCheckIn(arrival)}>
            <Send size={16} /> {checkIn ? "重新发送给客人" : "确认到店并发送"}
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

function BriefingItem({ icon: Icon, title, value, detail, tone }) {
  return (
    <div className="briefing-item">
      <span className={cx("briefing-item-icon", `tone-${tone}`)}><Icon size={18} /></span>
      <div className="briefing-item-copy">
        <small>{title}</small>
        <strong>{value}</strong>
        <p>{detail}</p>
      </div>
    </div>
  );
}

function ReservationModal({ sites, date, preselectedSite, overrides, onClose, onSubmit }) {
  const [form, setForm] = useState({
    date,
    guest: "",
    phone: "",
    plate: "",
    vehicle: "自行式 C 型房车",
    pax: "2",
    eta: "15:00",
    nights: "1",
    request: "",
  });
  const availableSites = sites.map((site) => ({
    ...site,
    currentStatus: effectiveStatus(site, form.date, overrides),
  }));
  const defaultSite =
    availableSites.find((site) => site.id === preselectedSite) ||
    availableSites.find((site) => site.currentStatus === "vacant") ||
    availableSites[0];
  const [siteId, setSiteId] = useState(defaultSite?.id || "");
  const update = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const selectedSite = availableSites.find((site) => site.id === siteId);

  function handleDateChange(nextDate) {
    update("date", nextDate);
    const nextSites = sites.map((site) => ({
      ...site,
      currentStatus: effectiveStatus(site, nextDate, overrides),
    }));
    const currentSite = nextSites.find((site) => site.id === siteId);
    if (!currentSite || !["vacant", "arriving"].includes(currentSite.currentStatus)) {
      const nextSite = nextSites.find((site) => site.currentStatus === "vacant");
      if (nextSite) setSiteId(nextSite.id);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.guest.trim() || !form.plate.trim()) return;
    onSubmit({
      ...form,
      site: siteId,
      siteName: selectedSite?.name || "营位",
      nights: Number(form.nights),
      pax: Number(form.pax),
    });
  }

  return (
    <ModalShell onClose={onClose} className="reservation-modal">
      <form onSubmit={handleSubmit}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker"><CalendarDays size={14} /> 新预订</span>
            <h2>创建预约</h2>
            <p>录入车辆与到店信息，预订成功后同步到营位图。</p>
          </div>
          <button type="button" className="modal-close relative" onClick={onClose}><X size={19} /></button>
        </div>
        <div className="reservation-form-body">
          <div className="form-section-head">
            <span>01</span>
            <div><strong>入住安排</strong><small>选择日期与可用营位</small></div>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>入住日期</span>
              <div className="input-with-icon"><CalendarDays size={15} /><input type="date" value={form.date} onChange={(event) => handleDateChange(event.target.value)} /></div>
            </label>
            <label className="field">
              <span>入住晚数</span>
              <select value={form.nights} onChange={(event) => update("nights", event.target.value)}>
                <option value="1">1 晚</option><option value="2">2 晚</option><option value="3">3 晚</option><option value="4">4 晚</option><option value="5">5 晚</option>
              </select>
            </label>
            <label className="field field-wide">
              <span>选择营位 <b>{availableSites.filter((site) => site.currentStatus === "vacant").length} 个可选</b></span>
              <div className="site-selector">
                <select value={siteId} onChange={(event) => setSiteId(event.target.value)}>
                  {availableSites.map((site) => (
                    <option key={site.id} value={site.id} disabled={!["vacant", "arriving"].includes(site.currentStatus)}>
                      {site.id} · {site.name} · {site.width}×{site.length}m · {statusMeta[site.currentStatus].label}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} />
              </div>
            </label>
          </div>
          {selectedSite && (
            <div className="selected-site-summary">
              <span><Maximize2 size={14} /> {selectedSite.width} × {selectedSite.length}m</span>
              <span><Zap size={14} /> {selectedSite.power}</span>
              <span><Droplets size={14} /> {selectedSite.water}</span>
              <span><Caravan size={14} /> {selectedSite.trailer}</span>
              <StatusPill status={selectedSite.currentStatus} subtle />
            </div>
          )}

          <div className="form-section-head">
            <span>02</span>
            <div><strong>客人与车辆</strong><small>用于到店核对与入场指引</small></div>
          </div>
          <div className="form-grid">
            <label className="field">
              <span>客人姓名 *</span>
              <input required value={form.guest} onChange={(event) => update("guest", event.target.value)} placeholder="例如：林屿" />
            </label>
            <label className="field">
              <span>联系电话</span>
              <input value={form.phone} onChange={(event) => update("phone", event.target.value)} placeholder="手机号码" />
            </label>
            <label className="field">
              <span>车牌号码 *</span>
              <input required value={form.plate} onChange={(event) => update("plate", event.target.value)} placeholder="例如：苏E·5R83M" />
            </label>
            <label className="field">
              <span>车型</span>
              <select value={form.vehicle} onChange={(event) => update("vehicle", event.target.value)}>
                <option>自行式 C 型房车</option>
                <option>自行式 B 型房车</option>
                <option>拖挂式房车</option>
                <option>越野露营车</option>
                <option>轿车 + 帐篷</option>
              </select>
            </label>
            <label className="field">
              <span>入住人数</span>
              <div className="input-with-icon"><UsersRound size={15} /><input min="1" max="8" type="number" value={form.pax} onChange={(event) => update("pax", event.target.value)} /></div>
            </label>
            <label className="field">
              <span>预计到达时间</span>
              <div className="input-with-icon"><Clock3 size={15} /><input type="time" value={form.eta} onChange={(event) => update("eta", event.target.value)} /></div>
            </label>
            <label className="field field-wide">
              <span>特殊需求</span>
              <textarea rows="3" value={form.request} onChange={(event) => update("request", event.target.value)} placeholder="例如：需要靠近电源、带宠物、需要协助倒车等" />
            </label>
          </div>
          <div className="booking-note">
            <Info size={15} />
            <p>提交后将自动锁定营位，并向客人发送入场说明与导航信息。</p>
          </div>
        </div>
        <div className="modal-actions form-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>取消</button>
          <button type="submit" className="button button-primary"><Check size={16} /> 确认创建预约</button>
        </div>
      </form>
    </ModalShell>
  );
}

function SiteEditorModal({ site, status, onClose, onSave }) {
  const [form, setForm] = useState({
    width: site.width,
    length: site.length,
    power: site.power,
    water: site.water,
    trailer: site.trailer,
    restroom: site.restroom.replace("约 ", "").replace("m", ""),
    surface: site.surface,
    status,
    note: site.note,
  });
  const update = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));

  return (
    <ModalShell onClose={onClose} className="site-editor-modal">
      <form onSubmit={(event) => { event.preventDefault(); onSave(form); }}>
        <div className="modal-header">
          <div>
            <span className="modal-kicker"><Edit3 size={14} /> 营位资料</span>
            <h2>{site.id} · {site.name}</h2>
            <p>维护营位规格与当日运营状态。</p>
          </div>
          <button type="button" className="modal-close relative" onClick={onClose}><X size={19} /></button>
        </div>
        <div className="reservation-form-body">
          <div className="form-section-head">
            <span>01</span>
            <div><strong>尺寸与地面</strong><small>车位的物理承载信息</small></div>
          </div>
          <div className="form-grid form-grid-three">
            <label className="field"><span>宽度（m）</span><input type="number" step="0.1" value={form.width} onChange={(event) => update("width", event.target.value)} /></label>
            <label className="field"><span>长度（m）</span><input type="number" step="0.1" value={form.length} onChange={(event) => update("length", event.target.value)} /></label>
            <label className="field"><span>离卫生间</span><div className="input-suffix"><input type="number" value={form.restroom} onChange={(event) => update("restroom", event.target.value)} /><i>m</i></div></label>
            <label className="field field-wide"><span>地面材质</span><input value={form.surface} onChange={(event) => update("surface", event.target.value)} /></label>
          </div>
          <div className="form-section-head">
            <span>02</span>
            <div><strong>设施适配</strong><small>水电与车辆适配能力</small></div>
          </div>
          <div className="form-grid">
            <label className="field"><span>电力</span><select value={form.power} onChange={(event) => update("power", event.target.value)}><option>无外接电</option><option>10A</option><option>16A</option><option>32A</option></select></label>
            <label className="field"><span>供水</span><select value={form.water} onChange={(event) => update("water", event.target.value)}><option>无供水</option><option>共享水口</option><option>独立水口</option></select></label>
            <label className="field field-wide"><span>拖挂适配</span><input value={form.trailer} onChange={(event) => update("trailer", event.target.value)} /></label>
          </div>
          <div className="form-section-head">
            <span>03</span>
            <div><strong>当日状态</strong><small>状态会实时同步至营位图</small></div>
          </div>
          <div className="form-grid">
            <label className="field field-wide">
              <span>营位状态</span>
              <select value={form.status} onChange={(event) => update("status", event.target.value)}>
                <option value="vacant">可预约</option>
                <option value="occupied">已入住</option>
                <option value="arriving">待到店</option>
                <option value="reserved">已预约</option>
                <option value="maintenance">维护中</option>
              </select>
            </label>
            <label className="field field-wide"><span>运营备注</span><textarea rows="3" value={form.note} onChange={(event) => update("note", event.target.value)} /></label>
          </div>
        </div>
        <div className="modal-actions form-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>取消</button>
          <button type="submit" className="button button-primary"><Check size={16} /> 保存营位资料</button>
        </div>
      </form>
    </ModalShell>
  );
}

function StandbyModal({ date, availability, onClose, onConfirm, onCopy }) {
  const [selectedPartner, setSelectedPartner] = useState(partners[0]);
  const [confirmed, setConfirmed] = useState(false);
  const isFull = availability === 0;
  const partnerText = `临时满位候补 · 栖野营地
日期：${formatDateLabel(date)}
合作营地：${selectedPartner.name}
距离：${selectedPartner.distance}（${selectedPartner.drive}）
参考价格：${selectedPartner.price}
导航地址：${selectedPartner.address}

您好，栖野营地当日营位已满，我们已为您预留 ${selectedPartner.name} 的候补名额。请沿南门出营地后按导航前往，如有疑问请随时联系我们。`;

  return (
    <ModalShell onClose={onClose} className="standby-modal">
      <div className="modal-header">
        <div>
          <span className="modal-kicker"><Share2 size={14} /> 临时满位协助</span>
          <h2>{isFull ? "候补到附近合作营地" : "预留附近营地候补"}</h2>
          <p>{formatDateLabel(date)} {isFull ? "已无可订营位" : `仅剩 ${availability} 个营位`}，可提前启动分流，为客人的旅程留一个稳妥选择。</p>
        </div>
        <button type="button" className="modal-close relative" onClick={onClose}><X size={19} /></button>
      </div>
      <div className="standby-body">
        <div className="standby-alert">
          <span><AlertCircle size={18} /></span>
          <div><strong>{isFull ? "本营地临时满位" : "临近满位预警"}</strong><p>选择合作营地后，可标记候补并将导航说明直接发送给客人。</p></div>
        </div>
        <div className="partner-list">
          {partners.map((partner, index) => (
            <button
              key={partner.id}
              className={cx("partner-card", selectedPartner.id === partner.id && "selected")}
              onClick={() => setSelectedPartner(partner)}
            >
              <span className="partner-radio">{selectedPartner.id === partner.id && <Check size={12} />}</span>
              <div className="partner-main">
                <div className="partner-name-line"><strong>{partner.name}</strong>{index === 0 && <span>推荐</span>}</div>
                <p>{partner.highlight}</p>
                <div className="partner-meta"><span><Navigation size={13} /> {partner.distance} · {partner.drive}</span><span><ParkingCircle size={13} /> 余 {partner.sites} 位</span></div>
              </div>
              <div className="partner-price"><strong>{partner.price}</strong><span>含水电</span></div>
            </button>
          ))}
        </div>
        <div className="standby-route">
          <div className="standby-route-map">
            <svg viewBox="0 0 760 115" preserveAspectRatio="none">
              <path d="M22 78 C130 78 126 39 244 39 C350 39 384 78 508 78 C610 78 640 38 738 38" fill="none" stroke="#c8bdab" strokeWidth="4" strokeDasharray="3 7" />
            </svg>
            <span className="route-origin"><i>栖</i><b>栖野营地</b></span>
            <span className="route-drive"><Navigation size={13} /> {selectedPartner.drive}</span>
            <span className="route-destination"><i>柳</i><b>{selectedPartner.name}</b></span>
          </div>
          <p><MapPin size={14} /> {selectedPartner.address}</p>
        </div>
        {confirmed && (
          <div className="standby-success">
            <CheckCircle2 size={18} />
            <div><strong>候补已标记</strong><span>已向 {selectedPartner.name} 发送 1 个候补名额申请。</span></div>
          </div>
        )}
      </div>
      <div className="modal-actions standby-actions">
        <button className="button button-secondary" onClick={() => onCopy(partnerText)}><Copy size={16} /> 复制导航说明</button>
        <button className="button button-primary" disabled={confirmed} onClick={() => { setConfirmed(true); onConfirm(selectedPartner); }}>
          {confirmed ? <Check size={16} /> : <Share2 size={16} />}
          {confirmed ? "已标记候补" : "标记候补"}
        </button>
      </div>
    </ModalShell>
  );
}

function Toast({ message }) {
  return (
    <div className="toast">
      <span><Check size={14} /></span>
      {message}
    </div>
  );
}

export default function App() {
  const initialParams = new URLSearchParams(window.location.search);
  const [activeView, setActiveView] = useState(() => {
    const requestedView = initialParams.get("view");
    return ["map", "arrivals", "reservations"].includes(requestedView) ? requestedView : "map";
  });
  const [selectedDate, setSelectedDate] = useState(BASE_DATE);
  const [sites, setSites] = useState(() => loadStoredState("sites", initialSites));
  const [selectedSiteId, setSelectedSiteId] = useState("A03");
  const [arrivals, setArrivals] = useState(() => loadStoredState("arrivals", initialArrivals));
  const [reservations, setReservations] = useState(() => loadStoredState("reservations", initialReservations));
  const [overrides, setOverrides] = useState(() => loadStoredState("overrides", {}));
  const [siteModal, setSiteModal] = useState(null);
  const [reservationModal, setReservationModal] = useState(
    initialParams.get("modal") === "reservation" ? { siteId: initialParams.get("site") } : null
  );
  const [briefingArrival, setBriefingArrival] = useState(
    initialParams.get("modal") === "briefing" ? initialArrivals.find((item) => item.id === "AR-1208-03") : null
  );
  const [standbyOpen, setStandbyOpen] = useState(initialParams.get("modal") === "standby");
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timeout = window.setTimeout(() => setToastMessage(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toastMessage]);

  useEffect(() => {
    window.localStorage.setItem("qiyecamp:sites", JSON.stringify(sites));
    window.localStorage.setItem("qiyecamp:arrivals", JSON.stringify(arrivals));
    window.localStorage.setItem("qiyecamp:reservations", JSON.stringify(reservations));
    window.localStorage.setItem("qiyecamp:overrides", JSON.stringify(overrides));
  }, [sites, arrivals, reservations, overrides]);

  const selectedSite = sites.find((site) => site.id === selectedSiteId) || sites[0];
  const currentAvailability = useMemo(
    () => sites.filter((site) => effectiveStatus(site, selectedDate, overrides) === "vacant").length,
    [sites, selectedDate, overrides]
  );

  function showToast(message) {
    setToastMessage(message);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    showToast("导航说明已复制到剪贴板");
  }

  function handleNavChange(view) {
    if (["map", "arrivals", "reservations"].includes(view)) setActiveView(view);
  }

  function handleUnavailable() {
    showToast("该模块将在营地运营版中开放");
  }

  function createReservation(form) {
    const arrival = {
      id: `AR-${form.date.replaceAll("-", "").slice(4)}-${String(arrivals.length + 1).padStart(2, "0")}`,
      guest: form.guest,
      initial: form.guest.slice(0, 1),
      phone: form.phone || "未填写",
      plate: form.plate,
      vehicle: form.vehicle,
      site: form.site,
      pax: form.pax,
      eta: form.eta,
      date: form.date,
      group: "upcoming",
      tag: form.siteName,
      request: form.request,
    };
    setArrivals((previous) => [...previous, arrival]);
    setReservations((previous) => [
      {
        id: `QS-${form.date.replaceAll("-", "").slice(4)}-${String(previous.length + 1).padStart(2, "0")}`,
        guest: form.guest,
        phone: form.phone || "未填写",
        plate: form.plate,
        vehicle: form.vehicle,
        site: form.site,
        pax: form.pax,
        eta: form.eta,
        date: form.date,
        status: "待到店",
      },
      ...previous,
    ]);
    setOverrides((previous) => ({
      ...previous,
      [form.date]: { ...(previous[form.date] || {}), [form.site]: "arriving" },
    }));
    setSelectedDate(form.date);
    setSelectedSiteId(form.site);
    setReservationModal(null);
    showToast(`预约已创建 · ${form.site} ${formatDateLabel(form.date)} ${form.eta}`);
  }

  function saveSite(form) {
    setSites((previous) =>
      previous.map((site) =>
        site.id === siteModal.id
          ? {
              ...site,
              width: form.width,
              length: form.length,
              power: form.power,
              water: form.water,
              trailer: form.trailer,
              restroom: `约 ${form.restroom}m`,
              surface: form.surface,
              note: form.note,
            }
          : site
      )
    );
    setOverrides((previous) => ({
      ...previous,
      [selectedDate]: { ...(previous[selectedDate] || {}), [siteModal.id]: form.status },
    }));
    setSiteModal(null);
    showToast(`${siteModal.id} 营位资料与状态已更新`);
  }

  function checkIn(arrival) {
    setArrivals((previous) =>
      previous.map((item) => (item.id === arrival.id ? { ...item, group: "arrived" } : item))
    );
    setReservations((previous) =>
      previous.map((item) => item.guest === arrival.guest && item.site === arrival.site ? { ...item, status: "已到店" } : item)
    );
    const currentSite = sites.find((site) => site.id === arrival.site);
    if (currentSite && !["occupied", "maintenance"].includes(effectiveStatus(currentSite, arrival.date, overrides))) {
      setOverrides((previous) => ({
        ...previous,
        [arrival.date]: { ...(previous[arrival.date] || {}), [arrival.site]: "occupied" },
      }));
    }
    setBriefingArrival({ ...arrival, group: "arrived" });
    showToast(`${arrival.guest} 已完成到店登记，入场说明已发送`);
  }

  return (
    <div className="app-shell">
      <Sidebar activeView={activeView} onChange={handleNavChange} onUnavailable={handleUnavailable} />
      <main className="main-shell">
        <Topbar
          onSearch={() => setActiveView("reservations")}
          onNotify={() => showToast("今日有 2 条待处理提醒")}
        />
        <div className="page-content">
          {activeView === "map" && (
            <MapView
              sites={sites}
              selectedSiteId={selectedSiteId}
              onSelectSite={setSelectedSiteId}
              selectedDate={selectedDate}
              onDateChange={(date) => {
                setSelectedDate(date);
                showToast(`已切换至 ${formatDateLabel(date)}`);
              }}
              onNewReservation={(siteId) => setReservationModal({ siteId })}
              onStandby={() => setStandbyOpen(true)}
              onEditSite={setSiteModal}
              overrides={overrides}
              toast={showToast}
            />
          )}
          {activeView === "arrivals" && (
            <ArrivalsView
              arrivals={arrivals}
              selectedDate={selectedDate}
              onDateChange={(date) => setSelectedDate(date)}
              onOpenBriefing={setBriefingArrival}
              onCheckIn={checkIn}
              onNewReservation={(siteId) => setReservationModal({ siteId })}
              toast={showToast}
            />
          )}
          {activeView === "reservations" && (
            <ReservationsView
              reservations={reservations}
              arrivals={arrivals}
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              onNewReservation={(siteId) => setReservationModal({ siteId })}
              onOpenBriefing={setBriefingArrival}
              toast={showToast}
            />
          )}
        </div>
      </main>

      {reservationModal && (
        <ReservationModal
          sites={sites}
          date={selectedDate}
          preselectedSite={reservationModal.siteId}
          overrides={overrides}
          onClose={() => setReservationModal(null)}
          onSubmit={createReservation}
        />
      )}
      {siteModal && (
        <SiteEditorModal
          site={siteModal}
          status={effectiveStatus(siteModal, selectedDate, overrides)}
          onClose={() => setSiteModal(null)}
          onSave={saveSite}
        />
      )}
      {briefingArrival && (
        <BriefingModal
          arrival={briefingArrival}
          site={sites.find((site) => site.id === briefingArrival.site)}
          onClose={() => setBriefingArrival(null)}
          onCheckIn={checkIn}
          onCopy={copyText}
          toast={showToast}
        />
      )}
      {standbyOpen && (
        <StandbyModal
          date={selectedDate}
          availability={currentAvailability}
          onClose={() => setStandbyOpen(false)}
          onConfirm={(partner) => showToast(`已标记候补 · ${partner.name}`)}
          onCopy={copyText}
        />
      )}
      {toastMessage && <Toast message={toastMessage} />}
    </div>
  );
}

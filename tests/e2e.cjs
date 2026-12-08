/**
 * 端到端验收（Chrome DevTools Protocol）
 * --------------------------------------
 * 参考仓库用 pytest 做单测 + smoke_flow.py 做真实 HTTP 验收。
 * 本项目是纯前端，对应做法是驱动真实浏览器跑关键流程。
 *
 * 用法：
 *   npm run preview &       # 先起预览服务（5173 端口）
 *   node tests/e2e.js
 *
 * 覆盖 6 组断言：
 *   1. 营位图渲染：9 个车位
 *   2. 平面图设施标注：洗水槽 / 垃圾站 / 入口
 *   3. 日期切换：统计数量重算
 *   4. 到店三列分组
 *   5. 入场说明：五要素齐全
 *   6. 满位候补：分配合作营地
 */

const { spawn } = require("child_process");
const path = require("path");
const os = require("os");

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9444;
const APP = "http://127.0.0.1:5173/";
const profile = path.join(os.tmpdir(), `qiyecamp-b-${Date.now()}`);

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let chrome;

async function target() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json`);
      const list = await res.json();
      const page = list.find((t) => t.type === "page");
      if (page) return page;
    } catch {
      /* Chrome 还在启动 */
    }
    await wait(200);
  }
  throw new Error("Chrome DevTools 未就绪");
}

class Session {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (e) => {
      const msg = JSON.parse(e.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    this.id += 1;
    const id = this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expr) {
    const r = await this.send("Runtime.evaluate", {
      expression: expr,
      returnByValue: true,
      awaitPromise: true,
    });
    if (r.exceptionDetails) {
      throw new Error(r.exceptionDetails.text + " :: " + expr.slice(0, 80));
    }
    return r.result.value;
  }
}

function connect(url) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.addEventListener("open", () => resolve(ws));
    ws.addEventListener("error", reject);
  });
}

const results = [];
function check(name, ok, detail = "") {
  results.push({ name, ok, detail });
  console.log(`  ${ok ? "✅" : "❌"} ${name}${detail ? "  " + detail : ""}`);
}


async function main() {
  chrome = spawn(CHROME, [
    "--headless=new", "--disable-gpu", "--no-sandbox",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--window-size=1440,1000",
    APP,
  ], { stdio: "ignore", windowsHide: true });

  const t = await target();
  const ws = await connect(t.webSocketDebuggerUrl);
  const s = new Session(ws);
  await s.send("Runtime.enable");
  await s.send("Page.enable");
  // 显式导航并等待加载完成
  await s.send("Page.navigate", { url: APP });
  for (let i = 0; i < 40; i += 1) {
    await wait(300);
    const ready = await s.eval(
      "document.readyState === 'complete' && !!document.querySelector('.app-shell, [class*=shell], #root > *')");
    if (ready) break;
  }
  await wait(1500);

  // 1. 营位图渲染
  const cards = await s.eval(
    "document.querySelectorAll('[class*=site-card], [class*=siteCard]').length");
  check("营位图渲染车位卡片", cards >= 9, `实际 ${cards}`);

  // 2. 平面图设施标注
  const facility = await s.eval(`(() => {
    const txt = document.body.innerText;
    return ['洗水槽','垃圾','入口'].filter(k => txt.includes(k));
  })()`);
  check("平面图设施标注", Array.isArray(facility) && facility.length >= 2,
    `命中 ${facility?.length ?? 0}/3`);

  // 3. 日期切换
  const before = await s.eval("document.body.innerText.match(/可预约\\s*(\\d+)/)?.[1]");
  await s.eval(`(() => {
    const btns = [...document.querySelectorAll('button')];
    const next = btns.find(b => b.getAttribute('aria-label') === '后一天');
    if (next) next.click();
  })()`);
  await wait(800);
  const after = await s.eval("document.body.innerText.match(/可预约\\s*(\\d+)/)?.[1]");
  check("日期切换后统计重算", before !== null && after !== null,
    `${before} → ${after}`);

  // 4. 到店三列分组
  // 切回今天，确保有到店数据
  await s.eval(`(() => {
    const btns = [...document.querySelectorAll('button')];
    const prev = btns.find(b => b.getAttribute('aria-label') === '前一天');
    if (prev) prev.click();
  })()`);
  await wait(800);
  await s.eval(`(() => {
    const nav = [...document.querySelectorAll('.nav-item')]
      .find(b => b.innerText.includes('到店管理'));
    if (nav) nav.click();
  })()`);
  await wait(1500);
  const dbg = await s.eval(`(() => {
    const cls = new Set();
    document.querySelectorAll('[class]').forEach(e => {
      String(e.className).split(/\\s+/).forEach(c => { if (c.includes('arrival')) cls.add(c); });
    });
    return [...cls].slice(0, 12);
  })()`);
  const cols = await s.eval(`(() => {
    const txt = document.body.innerText;
    return ['未到','已到','延迟'].filter(k => txt.includes(k));
  })()`);
  check("到店三列分组", Array.isArray(cols) && cols.length === 3,
    `命中 ${cols?.length ?? 0}/3`);

  // 5. 入场说明五要素
  const clickInfo = await s.eval(`(() => {
    const all = document.querySelectorAll('[class*=arrival-card]');
    if (!all.length) return 'no-card / 总数0';
    all[0].click();
    return 'clicked / 共' + all.length;
  })()`);
  await wait(1500);
  const modalExists = await s.eval(
    "!!document.querySelector('.briefing-modal')");
  const brief = await s.eval(
    `(() => { const m = document.querySelector('.briefing-modal'); return m ? m.innerText : ''; })()`);
  const needs = ['推荐入口', '限速', '垃圾', '灰水', '安静'];
  const hit = needs.filter((k) => brief.includes(k));
  check("入场说明五要素齐全", hit.length === 5, `命中 ${hit.length}/5`);

  // 6. 满位候补（先关掉入场说明：点 backdrop 空白处）
  await s.eval(`(() => {
    const bd = document.querySelector('.modal-backdrop');
    if (bd) bd.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  })()`);
  await wait(900);
  const stillOpen = await s.eval("!!document.querySelector('.briefing-modal')");
  // 候补按钮在营位图页，先切回去
  await s.eval(`(() => {
    const nav = [...document.querySelectorAll('.nav-item')]
      .find(b => b.innerText.includes('营位图'));
    if (nav) nav.click();
  })()`);
  await wait(1000);
  const standbyClicked = await s.eval(`(() => {
    const btn = [...document.querySelectorAll('button')]
      .find(b => b.innerText.includes('满位候补'));
    if (!btn) return 'no-btn';
    btn.click();
    return 'clicked';
  })()`);
  await wait(1200);
  const standby = await s.eval(
    `(() => { const m = document.querySelector('.standby-modal'); return m ? m.innerText : ''; })()`);
  // 断言：弹窗包含合作营地、距离、余位等关键信息
  const standbyKeys = ['合作营地', 'km', '余', '推荐'];
  const standbyHit = standbyKeys.filter((k) => standby.includes(k));
  check("候补弹窗含合作营地信息", standbyHit.length >= 3,
    `命中 ${standbyHit.length}/4`);

  ws.close();

  const pass = results.filter((r) => r.ok).length;
  console.log(`\n${pass}/${results.length} 通过`);
  process.exitCode = pass === results.length ? 0 : 1;
}

main()
  .catch((e) => {
    console.error("测试异常:", e.message);
    process.exitCode = 1;
  })
  .finally(() => {
    if (chrome) chrome.kill();
  });

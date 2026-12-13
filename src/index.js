const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8"
    }
  });

const FALLBACK_HTML = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Donasi</title>\n<link href=\"https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;700&display=swap\" rel=\"stylesheet\">\n<style>\n  :root { color-scheme: light; --bg: #bfeaff; --card: #fffdf2; --ink: #1d2250; --soft: #4d5280; --line: #1d2250; --grape: #ff4fa3; --coral: #ffd60a; --sun: #ffd60a; --mint: #4cf0a0; }\n  * { box-sizing: border-box; }\n  body { margin: 0; background: var(--bg); color: var(--ink); font: 500 16px/1.6 \"Plus Jakarta Sans\", system-ui, sans-serif; }\n  h1, h2, dialog h2 { font-family: Fredoka, system-ui, sans-serif; line-height: 1.15; margin: 0; }\n  header { background: var(--grape); color: #1d2250; text-align: center; padding: 56px 20px 120px; border-radius: 0 0 50% 50% / 0 0 48px 48px; }\n  header .icon { font-size: 3rem; }\n  h1 { font-size: clamp(2.2rem, 8vw, 3.6rem); margin-bottom: 12px; }\n  header p { max-width: 46ch; margin: auto; opacity: .9; }\n  main { max-width: 960px; margin: -76px auto 0; padding: 0 16px 48px; display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); align-items: start; }\n  section { background: var(--card); border: 3px solid var(--line); border-radius: 28px; padding: 28px 20px; box-shadow: 6px 8px 0 var(--line); }\n  h2 { font-size: 1.5rem; margin-bottom: 20px; text-align: center; }\n  button, input { font: inherit; width: 100%; border-radius: 16px; border: 3px solid var(--line); background: #fff; color: inherit; padding: 14px; }\n  button { cursor: pointer; font-weight: 700; transition: transform .15s; }\n  button:active { transform: scale(.96); }\n  .chips { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-bottom: 14px; }\n  .chips button { grid-column: span 2; padding: 12px 4px; }\n  .chips button:nth-child(n+4) { grid-column: span 3; }\n  .chips i { display: block; font-style: normal; font-size: 1.7rem; }\n  .chips button[aria-pressed=\"true\"] { background: #ff8a1f; box-shadow: 3px 4px 0 var(--line); }\n  input { margin-bottom: 12px; }\n  .primary { background: var(--coral); color: var(--ink); font: 700 1.2rem Fredoka, system-ui, sans-serif; padding: 16px; box-shadow: 0 5px 0 var(--line); }\n  button:disabled { opacity: .6; cursor: wait; }\n  :focus-visible { outline: 3px solid #7b3ff2; outline-offset: 2px; }\n  .note { margin: 0 0 16px; padding: 10px 14px; background: #fff3a8; border: 3px dashed var(--line); border-radius: 16px; font-size: .9rem; }\n  #msg { text-align: center; margin: 14px 0 0; color: var(--soft); overflow-wrap: anywhere; }\n  ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; align-items: end; }\n  ol:not(:has(li)) { display: block; text-align: center; color: var(--soft); }\n  li { grid-column: 1 / -1; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: 3px solid var(--line); border-radius: 16px; background: #fff; }\n  li b { min-width: 24px; font-family: Fredoka, system-ui, sans-serif; }\n  li span { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n  li:nth-child(-n+3) { flex-direction: column; justify-content: center; gap: 4px; grid-row: 1; padding: 14px 6px; text-align: center; }\n  li:nth-child(-n+3) span { flex: none; max-width: 100%; }\n  li:nth-child(-n+3) strong { font-size: .9rem; }\n  li:nth-child(-n+3) b { font-size: 2rem; line-height: 1.2; }\n  li:nth-child(1) { grid-column: 2; min-height: 180px; background: var(--sun); }\n  li:nth-child(2) { grid-column: 1; min-height: 148px; background: var(--mint); }\n  li:nth-child(3) { grid-column: 3; min-height: 128px; background: #ff9f68; }\n  li:nth-child(1)::before { content: \"👑\"; font-size: 1.8rem; }\n  dialog { position: fixed; border: 0; border-radius: 28px; padding: 36px 24px; width: min(92vw, 380px); text-align: center; background: var(--card); color: var(--ink); }\n  dialog::backdrop { background: #170b3acc; }\n  dialog .icon { font-size: 4rem; }\n  dialog p { margin: 10px 0 24px; }\n  .confetti { position: fixed; top: -12px; width: 9px; height: 16px; animation: fall 2.6s ease-in forwards; pointer-events: none; }\n  @keyframes fall { to { transform: translateY(105vh) rotate(720deg); } }\n  @media (prefers-reduced-motion: reduce) { .confetti { display: none; } button { transition: none; } }\n  @media (max-width: 420px) { section { padding: 24px 16px; } .chips { gap: 7px; } .chips button { font-size: .88rem; } }\n</style>\n</head>\n<body>\n<header>\n  <div class=\"icon\" aria-hidden=\"true\">🎉</div>\n  <h1>Yuk, dukung karya kami!</h1>\n  <p>Sekecil apa pun sangat berarti. Donasi mulai Rp2.500 bikin namamu nongol di papan juara.</p>\n</header>\n<main>\n  <section>\n    <h2>Mau kasih berapa?</h2>\n    <form id=\"form\">\n      <div class=\"chips\" id=\"chips\"></div>\n      <input id=\"amount\" type=\"number\" inputmode=\"numeric\" aria-label=\"Nominal lain\" placeholder=\"Atau ketik nominal lain\" min=\"1000\" max=\"10000000\" required>\n      <input id=\"name\" aria-label=\"Nama donatur\" placeholder=\"Nama donatur (permanen)\" maxlength=\"30\" pattern=\".*\\S.*\" title=\"Nama wajib diisi\" autocomplete=\"username\" required>\n      <input id=\"pin\" type=\"password\" inputmode=\"numeric\" aria-label=\"PIN donatur\" placeholder=\"PIN donatur (minimal 6 angka)\" pattern=\"[0-9]{6,12}\" minlength=\"6\" maxlength=\"12\" autocomplete=\"current-password\" required>\n      <p class=\"note\">Nama pertama kali digunakan akan menjadi identitas permanen. Gunakan PIN yang sama setiap kali berdonasi. Jika lupa PIN, nama tidak dapat dipulihkan otomatis.</p>\n      <button class=\"primary\" id=\"btn\">Donasi sekarang</button>\n      <p id=\"msg\" role=\"status\" aria-live=\"polite\"></p>\n    </form>\n  </section>\n  <section>\n    <h2>🏆 Papan juara</h2>\n    <p class=\"note\">📌 Donasi lunas dari nama dan PIN yang sama akan dijumlahkan. Total mulai <strong>Rp2.500</strong> masuk papan juara.</p>\n    <ol id=\"top\"></ol>\n  </section>\n</main>\n\n<dialog id=\"thanks\">\n  <div class=\"icon\" aria-hidden=\"true\">🥳</div>\n  <h2 id=\"thanksTitle\"></h2>\n  <p id=\"thanksText\"></p>\n  <form method=\"dialog\"><button class=\"primary\">Sama-sama!</button></form>\n</dialog>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nconst rupiah = (n) => \"Rp\" + Number(n).toLocaleString(\"id-ID\");\nconst KEY = \"donasiTertunda\";\nconst save = (id) => { try { id ? localStorage.setItem(KEY, id) : localStorage.removeItem(KEY); } catch {} };\nconst saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };\n\nconst chips = [[5000, \"🍬\"], [10000, \"☕\"], [25000, \"🍜\"], [50000, \"🎁\"], [100000, \"🚀\"]].map(([v, emoji]) => {\n  const b = document.createElement(\"button\");\n  b.type = \"button\";\n  const icon = document.createElement(\"i\");\n  icon.textContent = emoji;\n  icon.setAttribute(\"aria-hidden\", \"true\");\n  b.append(icon, rupiah(v));\n  b.dataset.value = v;\n  b.setAttribute(\"aria-pressed\", \"false\");\n  b.onclick = () => { $(\"amount\").value = v; mark(); };\n  $(\"chips\").append(b);\n  return b;\n});\n\nconst mark = () => {\n  chips.forEach((b) => b.setAttribute(\"aria-pressed\", b.dataset.value === $(\"amount\").value));\n  const v = Number($(\"amount\").value);\n  $(\"btn\").textContent = Number.isInteger(v) && v >= 1000 ? `Donasi ${rupiah(v)}` : \"Donasi sekarang\";\n};\n$(\"amount\").oninput = mark;\n$(\"amount\").value = 25000;\nmark();\n\n$(\"form\").onsubmit = async (e) => {\n  e.preventDefault();\n  const amount = Number($(\"amount\").value);\n  const pin = $(\"pin\").value;\n  if (!Number.isInteger(amount) || amount < 1000 || amount > 10000000) {\n    $(\"msg\").textContent = \"Nominal harus Rp1.000 sampai Rp10.000.000.\";\n    return;\n  }\n  if (!/^\\d{6,12}$/.test(pin)) {\n    $(\"msg\").textContent = \"PIN harus 6 sampai 12 angka.\";\n    return;\n  }\n\n  $(\"btn\").disabled = true;\n  $(\"msg\").textContent = \"Memeriksa identitas dan membuka pembayaran...\";\n  try {\n    const res = await fetch(\"/api/donate\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({\n        name: $(\"name\").value,\n        pin,\n        amount\n      })\n    });\n    const data = await res.json().catch(() => ({}));\n    if (!res.ok) throw new Error(data.error || \"Permintaan gagal. Coba lagi.\");\n    if (!data.redirect_url || !data.order_id) throw new Error(\"Tautan pembayaran tidak diterima.\");\n    save(data.order_id);\n    location.href = data.redirect_url;\n  } catch (err) {\n    $(\"msg\").textContent = err.message || \"Terjadi kesalahan. Coba lagi.\";\n    $(\"btn\").disabled = false;\n  }\n};\n\naddEventListener(\"pageshow\", () => {\n  $(\"btn\").disabled = false;\n});\n\nasync function loadTop() {\n  try {\n    const res = await fetch(\"/api/top\", { cache: \"no-store\" });\n    if (!res.ok) return;\n    const rows = await res.json();\n    $(\"top\").replaceChildren(...rows.map((d, i) => {\n      const li = document.createElement(\"li\");\n      for (const [tag, value] of [[\"b\", i + 1], [\"span\", d.name], [\"strong\", rupiah(d.amount)]]) {\n        const el = document.createElement(tag);\n        el.textContent = value;\n        li.append(el);\n      }\n      return li;\n    }));\n    if (!rows.length) $(\"top\").textContent = \"Belum ada donatur. Jadilah yang pertama.\";\n  } catch {}\n}\n\nasync function watch(id, tries = 0) {\n  try {\n    const res = await fetch(\"/api/status?order_id=\" + encodeURIComponent(id), { cache: \"no-store\" });\n    const d = res.ok ? await res.json() : null;\n    if (d?.status === \"paid\") {\n      save(null);\n      history.replaceState(null, \"\", \"/\");\n      $(\"msg\").textContent = \"\";\n      $(\"thanksTitle\").textContent = `Terima kasih, ${d.name}!`;\n      $(\"thanksText\").textContent = `Donasi ${rupiah(d.amount)} sudah kami terima. Terima kasih atas dukunganmu.`;\n      $(\"thanks\").showModal();\n      for (let i = 0; i < 60; i++) {\n        const c = document.createElement(\"span\");\n        c.className = \"confetti\";\n        c.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random()}s;background:${[\"#ffc93c\", \"#ff5c7a\", \"#5fe0b7\", \"#6a35e8\"][i % 4]}`;\n        $(\"thanks\").append(c);\n        setTimeout(() => c.remove(), 4000);\n      }\n      await loadTop();\n      return;\n    }\n    if (d?.status === \"failed\") {\n      save(null);\n      $(\"msg\").textContent = \"Pembayaran tidak berhasil. Silakan coba lagi.\";\n      return;\n    }\n  } catch {}\n\n  if (tries < 100) {\n    $(\"msg\").textContent = \"Menunggu konfirmasi pembayaran...\";\n    setTimeout(watch, 3000, id, tries + 1);\n  } else {\n    $(\"msg\").textContent = \"Belum terkonfirmasi. Muat ulang halaman untuk memeriksa lagi.\";\n  }\n}\n\nconst pending = new URLSearchParams(location.search).get(\"donasi\") || saved();\nif (pending) watch(pending);\nloadTop();\nsetInterval(() => { if (!document.hidden) loadTop(); }, 60000);\n</script>\n</body>\n</html>\n";

const ADMIN_HTML = String.raw\`<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Admin Donasi</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f1f5f9;color:#172033;font:15px system-ui,sans-serif}main{max-width:1100px;margin:28px auto;padding:16px}section{background:white;border:1px solid #dbe2ea;border-radius:14px;padding:18px;margin:14px 0}h1{margin:0 0 6px}input,button{font:inherit;padding:11px;border:1px solid #cbd5e1;border-radius:8px}input{width:100%;margin:7px 0}button{background:#172033;color:white;cursor:pointer}button:disabled{opacity:.5}#login{max-width:420px;margin:12vh auto}#status{white-space:pre-wrap;color:#b42318}.tablewrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:760px}th,td{text-align:left;padding:10px;border-bottom:1px solid #e2e8f0;font-size:13px}th{background:#f8fafc}.muted{color:#64748b;font-size:13px}.row{display:flex;gap:8px;align-items:center}.row input{max-width:260px}.hidden{display:none}
</style></head><body><main>
<section id="login"><h1>Admin Donasi</h1><p class="muted">Masukkan password admin.</p><input id="password" type="password" autocomplete="current-password" placeholder="Password admin"><button id="enter">Masuk</button><p id="status"></p></section>
<section id="panel" class="hidden"><div class="row"><div style="flex:1"><h1>Dashboard Donasi</h1><p class="muted">Data donatur dan seluruh transaksi. PIN tidak ditampilkan.</p></div><button id="logout">Keluar</button></div><p id="msg" class="muted"></p><div class="tablewrap"><table><thead><tr><th>Donatur</th><th>ID Donatur</th><th>Transaksi</th><th>Nominal</th><th>Status</th><th>Waktu transaksi</th><th>Daftar akun</th><th>Reset PIN</th></tr></thead><tbody id="rows"></tbody></table></div></section>
</main><script>
let secret=sessionStorage.getItem("donasi_admin_password")||"";
const $=id=>document.getElementById(id);
function showPanel(on){$("login").classList.toggle("hidden",on);$("panel").classList.toggle("hidden",!on)}
async function api(path,body){return fetch(path,{method:body?"POST":"GET",headers:{"x-admin-password":secret,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,cache:"no-store"})}
async function load(){ $("msg").textContent="Memuat data...";try{const r=await api("/api/admin/data");const d=await r.json();if(!r.ok)throw Error(d.error||"Gagal memuat");$("rows").replaceChildren();for(const x of d.rows){const tr=document.createElement("tr");const vals=[x.name,"#"+x.donor_id,x.order_id||"—",x.amount==null?"—":"Rp"+Number(x.amount).toLocaleString("id-ID"),x.status||"Belum ada transaksi",x.created_at?new Date(x.created_at).toLocaleString("id-ID"):"—",new Date(x.donor_created_at).toLocaleString("id-ID")];for(const v of vals){const td=document.createElement("td");td.textContent=v;tr.append(td)}const td=document.createElement("td");if(x.donor_id){const b=document.createElement("button");b.textContent="Reset PIN";b.onclick=()=>resetPin(x.donor_id,x.name);td.append(b)}tr.append(td);$("rows").append(tr)}$("msg").textContent="Berhasil memuat "+d.rows.length+" baris."}catch(e){$("msg").textContent=e.message; if(e.message.toLowerCase().includes("admin")){sessionStorage.removeItem("donasi_admin_password");showPanel(false)}}}
async function resetPin(id,name){const pin=prompt("Buat PIN baru untuk "+name+" (6–12 angka). Berikan PIN ini secara pribadi kepada donatur:");if(pin===null)return;if(!/^\\d{6,12}$/.test(pin)){alert("PIN harus 6 sampai 12 angka.");return}if(!confirm("Reset PIN akun "+name+" sekarang?"))return;try{const r=await api("/api/admin/reset-pin",{donor_id:id,pin});const d=await r.json();if(!r.ok)throw Error(d.error||"Reset gagal");alert("PIN berhasil direset. Sampaikan PIN baru kepada donatur melalui WhatsApp.");}catch(e){alert(e.message)}}
$("enter").onclick=async()=>{secret=$("password").value;if(!secret){$("status").textContent="Password wajib diisi.";return}const r=await api("/api/admin/data");if(r.ok){sessionStorage.setItem("donasi_admin_password",secret);showPanel(true);load()}else{$("status").textContent="Password salah atau akses ditolak.";secret=""}};
$("password").addEventListener("keydown",e=>{if(e.key==="Enter")$("enter").click()});
$("logout").onclick=()=>{sessionStorage.removeItem("donasi_admin_password");secret="";$("password").value="";showPanel(false)};
if(secret){showPanel(true);load()}
</script></body></html>\`;

const encoder = new TextEncoder();
const PBKDF2_ITERATIONS = 100000;
const PIN_MIN = 6;
const PIN_MAX = 12;
const DONATION_MIN = 1000;
const DONATION_MAX = 10000000;
const LEADERBOARD_MIN = 2500;
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_BLOCK_MS = 15 * 60 * 1000;

const errorMessage = (error) =>
  String(error?.message || error || "Kesalahan tidak diketahui").slice(0, 300);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/admin" && request.method === "GET") {
        return new Response(ADMIN_HTML, {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        });
      }

      if (url.pathname === "/api/admin/data" && request.method === "GET") {
        if (!await isAdmin(request, env)) return json({ error: "Password admin salah atau tidak tersedia." }, 401);
        return await adminData(env);
      }

      if (url.pathname === "/api/admin/reset-pin" && request.method === "POST") {
        if (!await isAdmin(request, env)) return json({ error: "Password admin salah atau tidak tersedia." }, 401);
        return await adminResetPin(request, env);
      }

      if (url.pathname === "/api/donate" && request.method === "POST") {
        return await donate(request, env, url);
      }

      if (url.pathname === "/api/notification" && request.method === "POST") {
        return await notify(request, env);
      }

      if (url.pathname === "/api/status" && request.method === "GET") {
        return await status(url, env);
      }

      if (url.pathname === "/api/top" && request.method === "GET") {
        return await top(env);
      }

      if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
        return new Response(FALLBACK_HTML, {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        });
      }

      return json({ error: "Tidak ditemukan" }, 404);
    } catch (error) {
      const detail = errorMessage(error);

      console.error("WORKER_ERROR", JSON.stringify({
        path: url.pathname,
        error: detail,
        stack: String(error?.stack || "")
      }));

      return json({
        error: "Kesalahan server: " + detail
      }, 500);
    }
  }
};

async function isAdmin(request, env) {
  const supplied = request.headers.get("x-admin-password") || "";
  const expected = String(env.ADMIN_PASSWORD || "");
  if (!expected || !supplied) return false;
  return constantTimeEqual(encoder.encode(supplied), encoder.encode(expected));
}

async function adminData(env) {
  if (!env.DB) return json({ error: "Database belum terhubung." }, 500);
  const result = await env.DB.prepare(
    `SELECT d.id AS donor_id, d.name, d.created_at AS donor_created_at,
            x.order_id, x.amount, x.status, x.created_at
     FROM donors d
     LEFT JOIN donations x ON x.donor_id = d.id
     ORDER BY d.created_at DESC, x.created_at DESC
     LIMIT 1000`
  ).all();
  return json({ rows: result.results || [] });
}

async function adminResetPin(request, env) {
  if (!env.DB) return json({ error: "Database belum terhubung." }, 500);
  const body = await request.json().catch(() => ({}));
  const donorId = Number(body.donor_id);
  const pin = String(body.pin || "");
  if (!Number.isSafeInteger(donorId) || donorId < 1) return json({ error: "ID donatur tidak valid." }, 400);
  if (!new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8"
    }
  });

const FALLBACK_HTML = "<!doctype html>\n<html lang=\"id\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<title>Donasi</title>\n<link href=\"https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;700&display=swap\" rel=\"stylesheet\">\n<style>\n  :root { color-scheme: light; --bg: #bfeaff; --card: #fffdf2; --ink: #1d2250; --soft: #4d5280; --line: #1d2250; --grape: #ff4fa3; --coral: #ffd60a; --sun: #ffd60a; --mint: #4cf0a0; }\n  * { box-sizing: border-box; }\n  body { margin: 0; background: var(--bg); color: var(--ink); font: 500 16px/1.6 \"Plus Jakarta Sans\", system-ui, sans-serif; }\n  h1, h2, dialog h2 { font-family: Fredoka, system-ui, sans-serif; line-height: 1.15; margin: 0; }\n  header { background: var(--grape); color: #1d2250; text-align: center; padding: 56px 20px 120px; border-radius: 0 0 50% 50% / 0 0 48px 48px; }\n  header .icon { font-size: 3rem; }\n  h1 { font-size: clamp(2.2rem, 8vw, 3.6rem); margin-bottom: 12px; }\n  header p { max-width: 46ch; margin: auto; opacity: .9; }\n  main { max-width: 960px; margin: -76px auto 0; padding: 0 16px 48px; display: grid; gap: 24px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); align-items: start; }\n  section { background: var(--card); border: 3px solid var(--line); border-radius: 28px; padding: 28px 20px; box-shadow: 6px 8px 0 var(--line); }\n  h2 { font-size: 1.5rem; margin-bottom: 20px; text-align: center; }\n  button, input { font: inherit; width: 100%; border-radius: 16px; border: 3px solid var(--line); background: #fff; color: inherit; padding: 14px; }\n  button { cursor: pointer; font-weight: 700; transition: transform .15s; }\n  button:active { transform: scale(.96); }\n  .chips { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; margin-bottom: 14px; }\n  .chips button { grid-column: span 2; padding: 12px 4px; }\n  .chips button:nth-child(n+4) { grid-column: span 3; }\n  .chips i { display: block; font-style: normal; font-size: 1.7rem; }\n  .chips button[aria-pressed=\"true\"] { background: #ff8a1f; box-shadow: 3px 4px 0 var(--line); }\n  input { margin-bottom: 12px; }\n  .primary { background: var(--coral); color: var(--ink); font: 700 1.2rem Fredoka, system-ui, sans-serif; padding: 16px; box-shadow: 0 5px 0 var(--line); }\n  button:disabled { opacity: .6; cursor: wait; }\n  :focus-visible { outline: 3px solid #7b3ff2; outline-offset: 2px; }\n  .note { margin: 0 0 16px; padding: 10px 14px; background: #fff3a8; border: 3px dashed var(--line); border-radius: 16px; font-size: .9rem; }\n  #msg { text-align: center; margin: 14px 0 0; color: var(--soft); overflow-wrap: anywhere; }\n  ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; align-items: end; }\n  ol:not(:has(li)) { display: block; text-align: center; color: var(--soft); }\n  li { grid-column: 1 / -1; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: 3px solid var(--line); border-radius: 16px; background: #fff; }\n  li b { min-width: 24px; font-family: Fredoka, system-ui, sans-serif; }\n  li span { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n  li:nth-child(-n+3) { flex-direction: column; justify-content: center; gap: 4px; grid-row: 1; padding: 14px 6px; text-align: center; }\n  li:nth-child(-n+3) span { flex: none; max-width: 100%; }\n  li:nth-child(-n+3) strong { font-size: .9rem; }\n  li:nth-child(-n+3) b { font-size: 2rem; line-height: 1.2; }\n  li:nth-child(1) { grid-column: 2; min-height: 180px; background: var(--sun); }\n  li:nth-child(2) { grid-column: 1; min-height: 148px; background: var(--mint); }\n  li:nth-child(3) { grid-column: 3; min-height: 128px; background: #ff9f68; }\n  li:nth-child(1)::before { content: \"👑\"; font-size: 1.8rem; }\n  dialog { position: fixed; border: 0; border-radius: 28px; padding: 36px 24px; width: min(92vw, 380px); text-align: center; background: var(--card); color: var(--ink); }\n  dialog::backdrop { background: #170b3acc; }\n  dialog .icon { font-size: 4rem; }\n  dialog p { margin: 10px 0 24px; }\n  .confetti { position: fixed; top: -12px; width: 9px; height: 16px; animation: fall 2.6s ease-in forwards; pointer-events: none; }\n  @keyframes fall { to { transform: translateY(105vh) rotate(720deg); } }\n  @media (prefers-reduced-motion: reduce) { .confetti { display: none; } button { transition: none; } }\n  @media (max-width: 420px) { section { padding: 24px 16px; } .chips { gap: 7px; } .chips button { font-size: .88rem; } }\n</style>\n</head>\n<body>\n<header>\n  <div class=\"icon\" aria-hidden=\"true\">🎉</div>\n  <h1>Yuk, dukung karya kami!</h1>\n  <p>Sekecil apa pun sangat berarti. Donasi mulai Rp2.500 bikin namamu nongol di papan juara.</p>\n</header>\n<main>\n  <section>\n    <h2>Mau kasih berapa?</h2>\n    <form id=\"form\">\n      <div class=\"chips\" id=\"chips\"></div>\n      <input id=\"amount\" type=\"number\" inputmode=\"numeric\" aria-label=\"Nominal lain\" placeholder=\"Atau ketik nominal lain\" min=\"1000\" max=\"10000000\" required>\n      <input id=\"name\" aria-label=\"Nama donatur\" placeholder=\"Nama donatur (permanen)\" maxlength=\"30\" pattern=\".*\\S.*\" title=\"Nama wajib diisi\" autocomplete=\"username\" required>\n      <input id=\"pin\" type=\"password\" inputmode=\"numeric\" aria-label=\"PIN donatur\" placeholder=\"PIN donatur (minimal 6 angka)\" pattern=\"[0-9]{6,12}\" minlength=\"6\" maxlength=\"12\" autocomplete=\"current-password\" required>\n      <p class=\"note\">Nama pertama kali digunakan akan menjadi identitas permanen. Gunakan PIN yang sama setiap kali berdonasi. Jika lupa PIN, nama tidak dapat dipulihkan otomatis.</p>\n      <button class=\"primary\" id=\"btn\">Donasi sekarang</button>\n      <p id=\"msg\" role=\"status\" aria-live=\"polite\"></p>\n    </form>\n  </section>\n  <section>\n    <h2>🏆 Papan juara</h2>\n    <p class=\"note\">📌 Donasi lunas dari nama dan PIN yang sama akan dijumlahkan. Total mulai <strong>Rp2.500</strong> masuk papan juara.</p>\n    <ol id=\"top\"></ol>\n  </section>\n</main>\n\n<dialog id=\"thanks\">\n  <div class=\"icon\" aria-hidden=\"true\">🥳</div>\n  <h2 id=\"thanksTitle\"></h2>\n  <p id=\"thanksText\"></p>\n  <form method=\"dialog\"><button class=\"primary\">Sama-sama!</button></form>\n</dialog>\n\n<script>\nconst $ = (id) => document.getElementById(id);\nconst rupiah = (n) => \"Rp\" + Number(n).toLocaleString(\"id-ID\");\nconst KEY = \"donasiTertunda\";\nconst save = (id) => { try { id ? localStorage.setItem(KEY, id) : localStorage.removeItem(KEY); } catch {} };\nconst saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };\n\nconst chips = [[5000, \"🍬\"], [10000, \"☕\"], [25000, \"🍜\"], [50000, \"🎁\"], [100000, \"🚀\"]].map(([v, emoji]) => {\n  const b = document.createElement(\"button\");\n  b.type = \"button\";\n  const icon = document.createElement(\"i\");\n  icon.textContent = emoji;\n  icon.setAttribute(\"aria-hidden\", \"true\");\n  b.append(icon, rupiah(v));\n  b.dataset.value = v;\n  b.setAttribute(\"aria-pressed\", \"false\");\n  b.onclick = () => { $(\"amount\").value = v; mark(); };\n  $(\"chips\").append(b);\n  return b;\n});\n\nconst mark = () => {\n  chips.forEach((b) => b.setAttribute(\"aria-pressed\", b.dataset.value === $(\"amount\").value));\n  const v = Number($(\"amount\").value);\n  $(\"btn\").textContent = Number.isInteger(v) && v >= 1000 ? `Donasi ${rupiah(v)}` : \"Donasi sekarang\";\n};\n$(\"amount\").oninput = mark;\n$(\"amount\").value = 25000;\nmark();\n\n$(\"form\").onsubmit = async (e) => {\n  e.preventDefault();\n  const amount = Number($(\"amount\").value);\n  const pin = $(\"pin\").value;\n  if (!Number.isInteger(amount) || amount < 1000 || amount > 10000000) {\n    $(\"msg\").textContent = \"Nominal harus Rp1.000 sampai Rp10.000.000.\";\n    return;\n  }\n  if (!/^\\d{6,12}$/.test(pin)) {\n    $(\"msg\").textContent = \"PIN harus 6 sampai 12 angka.\";\n    return;\n  }\n\n  $(\"btn\").disabled = true;\n  $(\"msg\").textContent = \"Memeriksa identitas dan membuka pembayaran...\";\n  try {\n    const res = await fetch(\"/api/donate\", {\n      method: \"POST\",\n      headers: { \"Content-Type\": \"application/json\" },\n      body: JSON.stringify({\n        name: $(\"name\").value,\n        pin,\n        amount\n      })\n    });\n    const data = await res.json().catch(() => ({}));\n    if (!res.ok) throw new Error(data.error || \"Permintaan gagal. Coba lagi.\");\n    if (!data.redirect_url || !data.order_id) throw new Error(\"Tautan pembayaran tidak diterima.\");\n    save(data.order_id);\n    location.href = data.redirect_url;\n  } catch (err) {\n    $(\"msg\").textContent = err.message || \"Terjadi kesalahan. Coba lagi.\";\n    $(\"btn\").disabled = false;\n  }\n};\n\naddEventListener(\"pageshow\", () => {\n  $(\"btn\").disabled = false;\n});\n\nasync function loadTop() {\n  try {\n    const res = await fetch(\"/api/top\", { cache: \"no-store\" });\n    if (!res.ok) return;\n    const rows = await res.json();\n    $(\"top\").replaceChildren(...rows.map((d, i) => {\n      const li = document.createElement(\"li\");\n      for (const [tag, value] of [[\"b\", i + 1], [\"span\", d.name], [\"strong\", rupiah(d.amount)]]) {\n        const el = document.createElement(tag);\n        el.textContent = value;\n        li.append(el);\n      }\n      return li;\n    }));\n    if (!rows.length) $(\"top\").textContent = \"Belum ada donatur. Jadilah yang pertama.\";\n  } catch {}\n}\n\nasync function watch(id, tries = 0) {\n  try {\n    const res = await fetch(\"/api/status?order_id=\" + encodeURIComponent(id), { cache: \"no-store\" });\n    const d = res.ok ? await res.json() : null;\n    if (d?.status === \"paid\") {\n      save(null);\n      history.replaceState(null, \"\", \"/\");\n      $(\"msg\").textContent = \"\";\n      $(\"thanksTitle\").textContent = `Terima kasih, ${d.name}!`;\n      $(\"thanksText\").textContent = `Donasi ${rupiah(d.amount)} sudah kami terima. Terima kasih atas dukunganmu.`;\n      $(\"thanks\").showModal();\n      for (let i = 0; i < 60; i++) {\n        const c = document.createElement(\"span\");\n        c.className = \"confetti\";\n        c.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random()}s;background:${[\"#ffc93c\", \"#ff5c7a\", \"#5fe0b7\", \"#6a35e8\"][i % 4]}`;\n        $(\"thanks\").append(c);\n        setTimeout(() => c.remove(), 4000);\n      }\n      await loadTop();\n      return;\n    }\n    if (d?.status === \"failed\") {\n      save(null);\n      $(\"msg\").textContent = \"Pembayaran tidak berhasil. Silakan coba lagi.\";\n      return;\n    }\n  } catch {}\n\n  if (tries < 100) {\n    $(\"msg\").textContent = \"Menunggu konfirmasi pembayaran...\";\n    setTimeout(watch, 3000, id, tries + 1);\n  } else {\n    $(\"msg\").textContent = \"Belum terkonfirmasi. Muat ulang halaman untuk memeriksa lagi.\";\n  }\n}\n\nconst pending = new URLSearchParams(location.search).get(\"donasi\") || saved();\nif (pending) watch(pending);\nloadTop();\nsetInterval(() => { if (!document.hidden) loadTop(); }, 60000);\n</script>\n</body>\n</html>\n";

const ADMIN_HTML = String.raw\`<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Admin Donasi</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f1f5f9;color:#172033;font:15px system-ui,sans-serif}main{max-width:1100px;margin:28px auto;padding:16px}section{background:white;border:1px solid #dbe2ea;border-radius:14px;padding:18px;margin:14px 0}h1{margin:0 0 6px}input,button{font:inherit;padding:11px;border:1px solid #cbd5e1;border-radius:8px}input{width:100%;margin:7px 0}button{background:#172033;color:white;cursor:pointer}button:disabled{opacity:.5}#login{max-width:420px;margin:12vh auto}#status{white-space:pre-wrap;color:#b42318}.tablewrap{overflow:auto}table{width:100%;border-collapse:collapse;min-width:760px}th,td{text-align:left;padding:10px;border-bottom:1px solid #e2e8f0;font-size:13px}th{background:#f8fafc}.muted{color:#64748b;font-size:13px}.row{display:flex;gap:8px;align-items:center}.row input{max-width:260px}.hidden{display:none}
</style></head><body><main>
<section id="login"><h1>Admin Donasi</h1><p class="muted">Masukkan password admin.</p><input id="password" type="password" autocomplete="current-password" placeholder="Password admin"><button id="enter">Masuk</button><p id="status"></p></section>
<section id="panel" class="hidden"><div class="row"><div style="flex:1"><h1>Dashboard Donasi</h1><p class="muted">Data donatur dan seluruh transaksi. PIN tidak ditampilkan.</p></div><button id="logout">Keluar</button></div><p id="msg" class="muted"></p><div class="tablewrap"><table><thead><tr><th>Donatur</th><th>ID Donatur</th><th>Transaksi</th><th>Nominal</th><th>Status</th><th>Waktu transaksi</th><th>Daftar akun</th><th>Reset PIN</th></tr></thead><tbody id="rows"></tbody></table></div></section>
</main><script>
let secret=sessionStorage.getItem("donasi_admin_password")||"";
const $=id=>document.getElementById(id);
function showPanel(on){$("login").classList.toggle("hidden",on);$("panel").classList.toggle("hidden",!on)}
async function api(path,body){return fetch(path,{method:body?"POST":"GET",headers:{"x-admin-password":secret,...(body?{"Content-Type":"application/json"}:{})},body:body?JSON.stringify(body):undefined,cache:"no-store"})}
async function load(){ $("msg").textContent="Memuat data...";try{const r=await api("/api/admin/data");const d=await r.json();if(!r.ok)throw Error(d.error||"Gagal memuat");$("rows").replaceChildren();for(const x of d.rows){const tr=document.createElement("tr");const vals=[x.name,"#"+x.donor_id,x.order_id||"—",x.amount==null?"—":"Rp"+Number(x.amount).toLocaleString("id-ID"),x.status||"Belum ada transaksi",x.created_at?new Date(x.created_at).toLocaleString("id-ID"):"—",new Date(x.donor_created_at).toLocaleString("id-ID")];for(const v of vals){const td=document.createElement("td");td.textContent=v;tr.append(td)}const td=document.createElement("td");if(x.donor_id){const b=document.createElement("button");b.textContent="Reset PIN";b.onclick=()=>resetPin(x.donor_id,x.name);td.append(b)}tr.append(td);$("rows").append(tr)}$("msg").textContent="Berhasil memuat "+d.rows.length+" baris."}catch(e){$("msg").textContent=e.message; if(e.message.toLowerCase().includes("admin")){sessionStorage.removeItem("donasi_admin_password");showPanel(false)}}}
async function resetPin(id,name){const pin=prompt("Buat PIN baru untuk "+name+" (6–12 angka). Berikan PIN ini secara pribadi kepada donatur:");if(pin===null)return;if(!/^\\d{6,12}$/.test(pin)){alert("PIN harus 6 sampai 12 angka.");return}if(!confirm("Reset PIN akun "+name+" sekarang?"))return;try{const r=await api("/api/admin/reset-pin",{donor_id:id,pin});const d=await r.json();if(!r.ok)throw Error(d.error||"Reset gagal");alert("PIN berhasil direset. Sampaikan PIN baru kepada donatur melalui WhatsApp.");}catch(e){alert(e.message)}}
$("enter").onclick=async()=>{secret=$("password").value;if(!secret){$("status").textContent="Password wajib diisi.";return}const r=await api("/api/admin/data");if(r.ok){sessionStorage.setItem("donasi_admin_password",secret);showPanel(true);load()}else{$("status").textContent="Password salah atau akses ditolak.";secret=""}};
$("password").addEventListener("keydown",e=>{if(e.key==="Enter")$("enter").click()});
$("logout").onclick=()=>{sessionStorage.removeItem("donasi_admin_password");secret="";$("password").value="";showPanel(false)};
if(secret){showPanel(true);load()}
</script></body></html>\`;

const encoder = new TextEncoder();
const PBKDF2_ITERATIONS = 100000;
const PIN_MIN = 6;
const PIN_MAX = 12;
const DONATION_MIN = 1000;
const DONATION_MAX = 10000000;
const LEADERBOARD_MIN = 2500;
const RATE_LIMIT_MAX = 8;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_BLOCK_MS = 15 * 60 * 1000;

const errorMessage = (error) =>
  String(error?.message || error || "Kesalahan tidak diketahui").slice(0, 300);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {
      if (url.pathname === "/admin" && request.method === "GET") {
        return new Response(ADMIN_HTML, {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        });
      }

      if (url.pathname === "/api/admin/data" && request.method === "GET") {
        if (!await isAdmin(request, env)) return json({ error: "Password admin salah atau tidak tersedia." }, 401);
        return await adminData(env);
      }

      if (url.pathname === "/api/admin/reset-pin" && request.method === "POST") {
        if (!await isAdmin(request, env)) return json({ error: "Password admin salah atau tidak tersedia." }, 401);
        return await adminResetPin(request, env);
      }

      if (url.pathname === "/api/donate" && request.method === "POST") {
        return await donate(request, env, url);
      }

      if (url.pathname === "/api/notification" && request.method === "POST") {
        return await notify(request, env);
      }

      if (url.pathname === "/api/status" && request.method === "GET") {
        return await status(url, env);
      }

      if (url.pathname === "/api/top" && request.method === "GET") {
        return await top(env);
      }

      if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
        return new Response(FALLBACK_HTML, {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        });
      }

      return json({ error: "Tidak ditemukan" }, 404);
    } catch (error) {
      const detail = errorMessage(error);

      console.error("WORKER_ERROR", JSON.stringify({
        path: url.pathname,
        error: detail,
        stack: String(error?.stack || "")
      }));

      return json({
        error: "Kesalahan server: " + detail
      }, 500);
    }
  }
};

).test(pin)) {
    return json({ error: `PIN harus ${PIN_MIN} sampai ${PIN_MAX} angka.` }, 400);
  }
  const donor = await env.DB.prepare("SELECT id FROM donors WHERE id = ?").bind(donorId).first();
  if (!donor) return json({ error: "Donatur tidak ditemukan." }, 404);
  const credential = await hashPin(pin);
  await env.DB.prepare(
    "UPDATE donors SET pin_salt = ?, pin_hash = ? WHERE id = ?"
  ).bind(credential.salt, credential.hash, donorId).run();
  await env.DB.prepare("DELETE FROM pin_attempts").run();
  return json({ ok: true });
}

function normalizeName(raw) {
  return String(raw ?? "")
    .normalize("NFKC")
    .replace(/\p{Cf}/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 30);
}

function nameKey(name) {
  return name.normalize("NFKC").toLocaleLowerCase("id-ID");
}

function toHex(bytes) {
  return [...new Uint8Array(bytes)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex) {
  if (typeof hex !== "string" || !/^(?:[0-9a-f]{2})+$/i.test(hex)) {
    throw new Error("Data hash tidak valid");
  }

  const out = new Uint8Array(hex.length / 2);

  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }

  return out;
}

function constantTimeEqual(a, b) {
  if (a.length !== b.length) return false;

  let diff = 0;

  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }

  return diff === 0;
}

async function hashPin(pin, saltHex) {
  const salt = saltHex
    ? fromHex(saltHex)
    : crypto.getRandomValues(new Uint8Array(16));

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(pin),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt,
      iterations: PBKDF2_ITERATIONS
    },
    key,
    256
  );

  return {
    salt: toHex(salt),
    hash: toHex(bits)
  };
}

async function verifyPin(pin, saltHex, expectedHex) {
  const result = await hashPin(pin, saltHex);

  return constantTimeEqual(
    fromHex(result.hash),
    fromHex(expectedHex)
  );
}

async function getOrCreateDonor(env, name, pin) {
  const key = nameKey(name);

  let donor = await env.DB.prepare(
    "SELECT id, name, pin_salt, pin_hash FROM donors WHERE name_key = ?"
  ).bind(key).first();

  if (donor) {
    const valid = await verifyPin(
      pin,
      donor.pin_salt,
      donor.pin_hash
    );

    if (!valid) {
      return { error: "PIN salah untuk nama tersebut." };
    }

    return { donor };
  }

  const credential = await hashPin(pin);

  try {
    await env.DB.prepare(
      `INSERT INTO donors
       (name, name_key, pin_salt, pin_hash, created_at)
       VALUES (?, ?, ?, ?, ?)`
    ).bind(
      name,
      key,
      credential.salt,
      credential.hash,
      Date.now()
    ).run();
  } catch (error) {
    const existing = await env.DB.prepare(
      "SELECT id, name, pin_salt, pin_hash FROM donors WHERE name_key = ?"
    ).bind(key).first();

    if (!existing) {
      throw new Error("DONOR_INSERT_FAILED: " + errorMessage(error));
    }

    const valid = await verifyPin(
      pin,
      existing.pin_salt,
      existing.pin_hash
    );

    if (!valid) {
      return {
        error: "Nama sudah terdaftar. Periksa kembali PIN-mu."
      };
    }

    return { donor: existing };
  }

  donor = await env.DB.prepare(
    "SELECT id, name, pin_salt, pin_hash FROM donors WHERE name_key = ?"
  ).bind(key).first();

  if (!donor) {
    throw new Error("Gagal mengambil data donatur yang baru dibuat");
  }

  return { donor, created: true };
}

async function sha256Hex(value) {
  return toHex(
    await crypto.subtle.digest(
      "SHA-256",
      encoder.encode(value)
    )
  );
}

async function checkPinRateLimit(env, request, key) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const attemptKey = await sha256Hex(`${ip}|${key}`);
  const now = Date.now();

  const row = await env.DB.prepare(
    `SELECT window_start, attempts, blocked_until
     FROM pin_attempts WHERE attempt_key = ?`
  ).bind(attemptKey).first();

  if (row?.blocked_until && Number(row.blocked_until) > now) {
    const seconds = Math.ceil(
      (Number(row.blocked_until) - now) / 1000
    );

    return { blocked: true, seconds };
  }

  if (!row || now - Number(row.window_start) >= RATE_LIMIT_WINDOW_MS) {
    await env.DB.prepare(
      `INSERT INTO pin_attempts
       (attempt_key, window_start, attempts, blocked_until)
       VALUES (?, ?, 0, NULL)
       ON CONFLICT(attempt_key) DO UPDATE SET
         window_start = excluded.window_start,
         attempts = 0,
         blocked_until = NULL`
    ).bind(attemptKey, now).run();
  }

  return { blocked: false, attemptKey };
}

async function recordPinFailure(env, attemptKey) {
  const now = Date.now();

  await env.DB.prepare(
    `UPDATE pin_attempts
     SET attempts = attempts + 1,
         blocked_until = CASE
           WHEN attempts + 1 >= ? THEN ?
           ELSE blocked_until
         END
     WHERE attempt_key = ?`
  ).bind(
    RATE_LIMIT_MAX,
    now + RATE_LIMIT_BLOCK_MS,
    attemptKey
  ).run();
}

async function clearPinFailures(env, attemptKey) {
  await env.DB.prepare(
    "DELETE FROM pin_attempts WHERE attempt_key = ?"
  ).bind(attemptKey).run();
}

function midtransApiHost(env) {
  return env.MIDTRANS_PRODUCTION === "true"
    ? "api.midtrans.com"
    : "api.sandbox.midtrans.com";
}

async function getMidtransStatus(env, orderId) {
  const response = await fetch(
    `https://${midtransApiHost(env)}/v2/${encodeURIComponent(orderId)}/status`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: "Basic " + btoa(`${env.MIDTRANS_SERVER_KEY}:`)
      }
    }
  );

  const result = await response.json().catch(() => null);

  if (!response.ok || !result) {
    throw new Error(
      `Midtrans Status API HTTP ${response.status}: ${
        JSON.stringify(result).slice(0, 200)
      }`
    );
  }

  return result;
}

function validMidtransOrder(result, order) {
  return (
    String(result.order_id) === String(order.order_id) &&
    result.currency === "IDR" &&
    Number(result.gross_amount) === Number(order.amount)
  );
}

async function donate(request, env, url) {
  if (!env.DB) {
    return json({ error: "Database belum terhubung." }, 500);
  }

  if (!env.MIDTRANS_SERVER_KEY) {
    return json({ error: "Konfigurasi pembayaran belum lengkap." }, 500);
  }

  const body = await request.json().catch(() => ({}));
  const name = normalizeName(body.name);
  const amount = Number(body.amount);
  const pin = String(body.pin ?? "");

  if (!name || !/\S/.test(name)) {
    return json({ error: "Nama wajib diisi." }, 400);
  }

  if (
    !Number.isInteger(amount) ||
    amount < DONATION_MIN ||
    amount > DONATION_MAX
  ) {
    return json({
      error: "Nominal harus Rp1.000 sampai Rp10.000.000."
    }, 400);
  }

  if (!new RegExp(`^\\d{${PIN_MIN},${PIN_MAX}}$`).test(pin)) {
    return json({
      error: `PIN harus ${PIN_MIN} sampai ${PIN_MAX} angka.`
    }, 400);
  }

  const key = nameKey(name);
  let rate;

  try {
    rate = await checkPinRateLimit(env, request, key);
  } catch (error) {
    return json({
      error: "Gagal memeriksa batas percobaan PIN: " + errorMessage(error)
    }, 500);
  }

  if (rate.blocked) {
    return json({
      error: `Terlalu banyak percobaan PIN. Coba lagi dalam ${rate.seconds} detik.`
    }, 429);
  }

  let account;

  try {
    account = await getOrCreateDonor(env, name, pin);
  } catch (error) {
    console.error("DONATE_STAGE_DONOR", errorMessage(error));

    return json({
      error: "Gagal memproses akun donatur: " + errorMessage(error)
    }, 500);
  }

  if (account.error) {
    try {
      await recordPinFailure(env, rate.attemptKey);
    } catch (error) {
      console.error("RECORD_PIN_ERROR", errorMessage(error));
    }

    return json({ error: account.error }, 401);
  }

  try {
    await clearPinFailures(env, rate.attemptKey);
  } catch (error) {
    return json({
      error: "Gagal memperbarui catatan percobaan PIN: " + errorMessage(error)
    }, 500);
  }

  const donor = account.donor;
  const orderId = "DON-" + crypto.randomUUID();

  try {
    await env.DB.prepare(
      `INSERT INTO donations
       (order_id, donor_id, name, amount, status, created_at)
       VALUES (?, ?, ?, ?, 'pending', ?)`
    ).bind(
      orderId,
      donor.id,
      donor.name,
      amount,
      Date.now()
    ).run();
  } catch (error) {
    return json({
      error: "Gagal menyimpan data donasi: " + errorMessage(error)
    }, 500);
  }

  if (
    env.DEMO_MODE === "true" &&
    env.MIDTRANS_PRODUCTION !== "true"
  ) {
    await env.DB.prepare(
      `UPDATE donations
       SET status = 'paid', paid_at = ?
       WHERE order_id = ?`
    ).bind(Date.now(), orderId).run();

    return json({
      redirect_url: `/?donasi=${encodeURIComponent(orderId)}`,
      order_id: orderId
    });
  }

  const host = env.MIDTRANS_PRODUCTION === "true"
    ? "app.midtrans.com"
    : "app.sandbox.midtrans.com";

  let midtransResponse;

  try {
    midtransResponse = await fetch(
      `https://${host}/snap/v1/transactions`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: "Basic " + btoa(`${env.MIDTRANS_SERVER_KEY}:`)
        },
        body: JSON.stringify({
          transaction_details: {
            order_id: orderId,
            gross_amount: amount
          },
          customer_details: {
            first_name: donor.name
          },
          expiry: {
            unit: "minutes",
            duration: 15
          },
          callbacks: {
            finish: `${url.origin}/?donasi=${encodeURIComponent(orderId)}`
          }
        })
      }
    );
  } catch (error) {
    await env.DB.prepare(
      `UPDATE donations SET status = 'failed'
       WHERE order_id = ? AND status = 'pending'`
    ).bind(orderId).run();

    return json({
      error: "Tidak dapat menghubungi Midtrans: " + errorMessage(error)
    }, 502);
  }

  const data = await midtransResponse.json().catch(() => ({}));

  if (!midtransResponse.ok || !data.redirect_url) {
    await env.DB.prepare(
      `UPDATE donations SET status = 'failed'
       WHERE order_id = ? AND status = 'pending'`
    ).bind(orderId).run();

    return json({
      error: "Gagal membuat pembayaran. Midtrans HTTP " +
        midtransResponse.status + ": " +
        JSON.stringify(data).slice(0, 300)
    }, 502);
  }

  return json({
    redirect_url: data.redirect_url,
    order_id: orderId
  });
}

/*
 * WEBHOOK MIDTRANS
 * Verifikasi signature lokal menggunakan Server Key.
 */
async function notify(request, env) {
  if (!env.DB || !env.MIDTRANS_SERVER_KEY) {
    return json({ error: "Konfigurasi server belum lengkap." }, 500);
  }

  // Baca body mentah agar format gross_amount (misalnya 25000.00)
  // tidak berubah menjadi 25000 ketika JSON diparse.
  const rawBody = await request.text();
  let notification;

  try {
    notification = JSON.parse(rawBody);
  } catch {
    notification = null;
  }

  if (!notification || typeof notification !== "object") {
    return json({ error: "Payload notifikasi tidak valid." }, 400);
  }

  const orderId = String(notification.order_id || "");
  const statusCode = String(notification.status_code || "");
  const grossMatch = rawBody.match(/"gross_amount"\s*:\s*("(?:\\.|[^"\\])*"|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/);
  let rawGrossAmount = String(notification.gross_amount ?? "");

  if (grossMatch) {
    try {
      rawGrossAmount = grossMatch[1].startsWith('"')
        ? JSON.parse(grossMatch[1])
        : grossMatch[1];
    } catch {
      rawGrossAmount = String(notification.gross_amount ?? "");
    }
  }

  const grossAmount = String(notification.gross_amount ?? "");
  const signature = String(notification.signature_key || "");

  if (!/^DON-[0-9a-f-]{36}$/i.test(orderId)) {
    return json({ error: "Format Order ID tidak valid." }, 400);
  }

  if (
    !/^\d{3}$/.test(statusCode) ||
    !/^\d+(?:\.\d{1,2})?$/.test(grossAmount) ||
    notification.currency !== "IDR" ||
    !/^[0-9a-f]{128}$/i.test(signature)
  ) {
    return json({ error: "Data atau signature notifikasi tidak lengkap." }, 400);
  }

  // Midtrans biasanya mengirim gross_amount sebagai string desimal.
  // Beberapa jalur dapat menserialisasikannya sebagai angka; uji representasi
  // mentah dan bentuk numerik yang setara tanpa pernah melewati verifikasi hash.
  // Midtrans sejak 28 Oktober 2026 memakai Signature Secret Key
  // untuk signature notifikasi. Server Key tetap hanya untuk API request.
  // Server Key dipertahankan sebagai fallback untuk notifikasi lama saat rotasi.
  const signatureSecrets = [
    env.MIDTRANS_SIGNATURE_SECRET_KEY,
    env.MIDTRANS_SERVER_KEY
  ].filter((value) => typeof value === "string" && value.length > 0);

  const suppliedBytes = encoder.encode(signature.toLowerCase());
  let signatureValid = false;

  for (const secret of signatureSecrets) {
    const signedData = orderId + statusCode + rawGrossAmount + secret;
    const expectedSignature = toHex(
      await crypto.subtle.digest("SHA-512", encoder.encode(signedData))
    );

    if (constantTimeEqual(
      suppliedBytes,
      encoder.encode(expectedSignature)
    )) {
      signatureValid = true;
      break;
    }
  }

  if (!signatureValid) {
    console.warn("MIDTRANS_WEBHOOK_INVALID_SIGNATURE", JSON.stringify({
      order_id: orderId,
      signature_secret_configured: Boolean(env.MIDTRANS_SIGNATURE_SECRET_KEY),
      server_key_fallback_configured: Boolean(env.MIDTRANS_SERVER_KEY),
      gross_amount: rawGrossAmount,
      status_code: statusCode
    }));
    return json({ error: "Signature notifikasi tidak valid. Periksa MIDTRANS_SIGNATURE_SECRET_KEY." }, 401);
  }

  const order = await env.DB.prepare(
    `SELECT order_id, amount, status
     FROM donations WHERE order_id = ?`
  ).bind(orderId).first();

  if (!order) {
    return json({ error: "Order tidak ditemukan." }, 404);
  }

  if (
    Number(grossAmount) !== Number(order.amount) ||
    notification.currency !== "IDR"
  ) {
    return json({ error: "Nominal transaksi tidak cocok." }, 400);
  }

  const transactionStatus = String(notification.transaction_status || "");
  const fraudStatus = String(notification.fraud_status || "");

  if (
    transactionStatus === "settlement" ||
    (transactionStatus === "capture" && fraudStatus === "accept")
  ) {
    await env.DB.prepare(
      `UPDATE donations
       SET status = 'paid',
           paid_at = COALESCE(paid_at, ?)
       WHERE order_id = ?
         AND status = 'pending'`
    ).bind(Date.now(), orderId).run();

    return json({ ok: true, status: "paid" });
  }

  if (["cancel", "expire", "deny"].includes(transactionStatus)) {
    await env.DB.prepare(
      `UPDATE donations
       SET status = 'failed'
       WHERE order_id = ?
         AND status = 'pending'`
    ).bind(orderId).run();

    return json({ ok: true, status: "failed" });
  }

  return json({
    ok: true,
    status: transactionStatus || "pending"
  });
}

/*
 * STATUS PEMBAYARAN
 * Status lokal diperbarui oleh webhook Midtrans yang sudah diverifikasi.
 */
async function status(url, env) {
  const orderId = url.searchParams.get("order_id") || "";

  if (!/^DON-[0-9a-f-]{36}$/i.test(orderId)) {
    return json({ error: "Order tidak valid." }, 400);
  }

  if (!env.DB) {
    return json({ error: "Database belum terhubung." }, 500);
  }

  const order = await env.DB.prepare(
    `SELECT order_id, name, amount, status
     FROM donations WHERE order_id = ?`
  ).bind(orderId).first();

  if (!order) {
    return json({ error: "Tidak ditemukan." }, 404);
  }

  return json({
    name: order.name,
    amount: order.amount,
    status: order.status
  });
}

async function top(env) {
  const { results } = await env.DB.prepare(
    `SELECT d.name, SUM(x.amount) AS amount
     FROM donations x
     JOIN donors d ON d.id = x.donor_id
     WHERE x.status = 'paid'
     GROUP BY d.id, d.name
     HAVING SUM(x.amount) >= ?
     ORDER BY SUM(x.amount) DESC, MAX(x.paid_at) ASC
     LIMIT 100`
  ).bind(LEADERBOARD_MIN).all();

  return json(results || []);
}

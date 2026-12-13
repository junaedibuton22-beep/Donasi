const json = (data, status = 200) =>
  Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8"
    }
  });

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
  const grossMatch = rawBody.match(/"gross_amount"\\s*:\\s*("(?:\\\\.|[^"\\\\])*"|[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:[eE][+-]?\\d+)?)/);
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
  const serverKey = String(env.MIDTRANS_SERVER_KEY).trim();
  const amountCandidates = [...new Set([
    rawGrossAmount,
    grossAmount,
    Number(grossAmount).toFixed(2)
  ])];

  const suppliedBytes = encoder.encode(signature.toLowerCase());
  let signatureValid = false;

  for (const amountValue of amountCandidates) {
    const signedData = orderId + statusCode + amountValue + serverKey;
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
    console.warn("MIDTRANS_WEBHOOK_INVALID_SIGNATURE", orderId);
    return json({ error: "Signature notifikasi tidak valid." }, 401);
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

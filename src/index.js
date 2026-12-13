const json = (data, status = 200) =>
  Response.json(data, { status });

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

      if (url.pathname === "/api/status") {
        return await status(url, env);
      }

      if (url.pathname === "/api/top") {
        return await top(env);
      }

      return json({ error: "Tidak ditemukan" }, 404);

    } catch (e) {
      console.error(
        JSON.stringify({
          path: url.pathname,
          error: String(e),
        })
      );

      return json({ error: "Terjadi kesalahan server" }, 500);
    }
  },
};

async function donate(request, env, url) {
  const body = await request.json().catch(() => ({}));

  const name = String(body.name ?? "")
    .normalize("NFKC")
    .replace(/\p{Cf}/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 30);

  const amount = Number(body.amount);

  if (!name) {
    return json({ error: "Nama wajib diisi" }, 400);
  }

  if (
    !Number.isInteger(amount) ||
    amount < 1000 ||
    amount > 10000000
  ) {
    return json(
      { error: "Nominal harus Rp1.000 sampai Rp10.000.000" },
      400
    );
  }

  const orderId = "DON-" + crypto.randomUUID();
  const now = Date.now();

  const inserted = await env.DB.prepare(
    `INSERT INTO donations (order_id, name, amount, created_at)
     SELECT ?1, ?2, ?3, ?4
     WHERE NOT EXISTS (
       SELECT 1 FROM donations
       WHERE name = ?2 COLLATE NOCASE
       AND (
         status = 'paid'
         OR (
           status = 'pending'
           AND created_at > ?5
         )
       )
     )`
  )
    .bind(
      orderId,
      name,
      amount,
      now,
      now - 20 * 60 * 1000
    )
    .run();

  if (!inserted.meta.changes) {
    return json(
      { error: "Nama sudah dipakai. Silakan pakai nama lain." },
      409
    );
  }

  const host =
    env.MIDTRANS_PRODUCTION === "true"
      ? "app.midtrans.com"
      : "app.sandbox.midtrans.com";

  const res = await fetch(
    `https://${host}/snap/v1/transactions`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization:
          "Basic " + btoa(env.MIDTRANS_SERVER_KEY + ":"),
      },

      body: JSON.stringify({
        transaction_details: {
          order_id: orderId,
          gross_amount: amount,
        },

        customer_details: {
          first_name: name,
        },

        expiry: {
          unit: "minutes",
          duration: 15,
        },

        callbacks: {
          finish: `${url.origin}/?donasi=${orderId}`,
        },
      }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    console.error(
      JSON.stringify({ midtrans: data })
    );

    await env.DB.prepare(
      "DELETE FROM donations WHERE order_id = ?"
    )
      .bind(orderId)
      .run();

    return json(
      { error: "Gagal membuat pembayaran" },
      502
    );
  }

  return json({
    redirect_url: data.redirect_url,
    order_id: orderId,
  });
}

async function notify(request, env) {
  const n = await request.json().catch(() => null);

  if (!n) {
    return json({ error: "Data tidak valid" }, 400);
  }

  // Verifikasi notifikasi Midtrans
  const enc = new TextEncoder();

  const hash = await crypto.subtle.digest(
    "SHA-512",
    enc.encode(
      `${n.order_id}${n.status_code}${n.gross_amount}${env.MIDTRANS_SERVER_KEY}`
    )
  );

  const expected = enc.encode(
    [...new Uint8Array(hash)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  );

  const given = enc.encode(
    String(n.signature_key ?? "")
  );

  if (
    given.length !== expected.length ||
    !crypto.subtle.timingSafeEqual(given, expected)
  ) {
    return json({ error: "Signature salah" }, 403);
  }

  const s = n.transaction_status;
  let status = null;

  if (
    s === "settlement" ||
    (s === "capture" && n.fraud_status === "accept")
  ) {
    status = "paid";
  } else if (
    ["cancel", "expire", "refund", "chargeback"].includes(s)
  ) {
    status = "failed";
  }

  if (status === "paid") {
    await env.DB.prepare(
      `UPDATE donations
       SET status = 'paid',
           paid_at = COALESCE(paid_at, ?)
       WHERE order_id = ?
       AND amount = ?
       AND status != 'failed'`
    )
      .bind(
        Date.now(),
        n.order_id,
        Number(n.gross_amount)
      )
      .run();

  } else if (status === "failed") {
    await env.DB.prepare(
      "UPDATE donations SET status = 'failed' WHERE order_id = ?"
    )
      .bind(n.order_id)
      .run();
  }

  return json({ ok: true });
}

// Status satu donasi
async function status(url, env) {
  const row = await env.DB.prepare(
    "SELECT name, amount, status FROM donations WHERE order_id = ?"
  )
    .bind(url.searchParams.get("order_id") ?? "")
    .first();

  return row
    ? json(row)
    : json({ error: "Tidak ditemukan" }, 404);
}

// Daftar donatur
async function top(env) {
  const { results } = await env.DB.prepare(
    `SELECT name, amount
     FROM donations
     WHERE status = 'paid'
     AND amount >= 2500
     ORDER BY amount DESC, paid_at ASC, rowid ASC`
  ).all();

  return json(results);
}

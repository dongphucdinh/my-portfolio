/**
 * Cloudflare Worker: Nhận Webhook từ SePay (MB Bank) và tự động cập nhật trạng thái
 * đơn hàng trên Firebase Firestore (project: dinh-store) thành "Đã thanh toán".
 *
 * Biến môi trường (Settings -> Variables and Secrets trên Cloudflare Worker):
 *   1. SEPAY_API_KEY          : Chuỗi bí mật bạn tự đặt và nhập giống hệt trên SePay Webhook (Kiểu xác thực: API Key)
 *   2. FIREBASE_PROJECT_ID    : dinh-store
 *   3. FIREBASE_CLIENT_EMAIL  : client_email trong file JSON Service Account của Firebase
 *   4. FIREBASE_PRIVATE_KEY   : private_key trong file JSON Service Account của Firebase
 */

export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response("DINH STORE SePay Webhook Worker is running.", { status: 200 });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    // 1. Xác thực API Key từ SePay (Header: Authorization: Apikey <SEPAY_API_KEY>)
    if (env.SEPAY_API_KEY) {
      const authHeader = request.headers.get("Authorization") || "";
      const expected = `Apikey ${env.SEPAY_API_KEY}`;
      if (authHeader.trim() !== expected.trim()) {
        return jsonResponse({ success: false, message: "Unauthorized" }, 401);
      }
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse({ success: false, message: "Invalid JSON" }, 400);
    }

    // 2. Chỉ xử lý giao dịch TIỀN VÀO
    if (payload.transferType && payload.transferType !== "in") {
      return jsonResponse({ success: true, ignored: "not incoming transfer" }, 200);
    }

    const amount = Number(payload.transferAmount || 0);
    const content = `${payload.content || ""} ${payload.description || ""}`.toUpperCase();

    // 3. Tách mã đơn dạng DH123456 từ nội dung chuyển khoản
    const match = content.match(/DH\d{6}/);
    if (!match) {
      return jsonResponse({ success: true, ignored: "no order code found in content" }, 200);
    }

    const orderId = match[0];

    try {
      const accessToken = await getFirebaseAccessToken(
        env.FIREBASE_CLIENT_EMAIL,
        env.FIREBASE_PRIVATE_KEY
      );
      const projectId = env.FIREBASE_PROJECT_ID || "dinh-store";
      const docUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/orders/${orderId}`;

      // 4. Đọc đơn hàng hiện tại trên Firestore
      const getRes = await fetch(docUrl, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });

      if (!getRes.ok) {
        return jsonResponse({ success: true, ignored: `order ${orderId} not found` }, 200);
      }

      const docData = await getRes.json();
      const orderTotal = Number(
        docData?.fields?.total?.integerValue ?? docData?.fields?.total?.doubleValue ?? 0
      );

      // 5. So sánh số tiền nhận được với tổng tiền đơn hàng
      const newStatus = amount >= orderTotal ? "Đã thanh toán" : "Chờ xác nhận thanh toán";
      const paidAt = new Date().toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });

      const patchUrl = `${docUrl}?updateMask.fieldPaths=status&updateMask.fieldPaths=paidAmount&updateMask.fieldPaths=paidAt&updateMask.fieldPaths=sepayTxId`;
      const patchRes = await fetch(patchUrl, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: {
            status: { stringValue: newStatus },
            paidAmount: { integerValue: String(Math.round(amount)) },
            paidAt: { stringValue: paidAt },
            sepayTxId: { stringValue: String(payload.id || payload.referenceCode || "") },
          },
        }),
      });

      if (!patchRes.ok) {
        const errText = await patchRes.text();
        return jsonResponse({ success: false, message: errText }, 500);
      }

      return jsonResponse(
        {
          success: true,
          orderId,
          amount,
          orderTotal,
          status: newStatus,
        },
        200
      );
    } catch (err) {
      return jsonResponse({ success: false, message: err.message }, 500);
    }
  },
};

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

// ====== TẠO GOOGLE OAUTH2 ACCESS TOKEN BẰNG SERVICE ACCOUNT (WEB CRYPTO API) ======
async function getFirebaseAccessToken(clientEmail, privateKeyPem) {
  if (!clientEmail || !privateKeyPem) {
    throw new Error("Missing FIREBASE_CLIENT_EMAIL or FIREBASE_PRIVATE_KEY");
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64UrlEncode(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/datastore",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    })
  );

  const unsignedJwt = `${header}.${claim}`;
  const keyData = pemToArrayBuffer(privateKeyPem.replace(/\\n/g, "\n"));
  const cryptoKey = await crypto.subtle.importKey(
    "pkcs8",
    keyData,
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    cryptoKey,
    new TextEncoder().encode(unsignedJwt)
  );

  const jwt = `${unsignedJwt}.${arrayBufferToBase64Url(signature)}`;

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });

  const tokenJson = await tokenRes.json();
  if (!tokenJson.access_token) {
    throw new Error("Failed to get Google OAuth token: " + JSON.stringify(tokenJson));
  }
  return tokenJson.access_token;
}

function base64UrlEncode(str) {
  return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function arrayBufferToBase64Url(buffer) {
  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToArrayBuffer(pem) {
  const cleaned = pem
    .replace(/-----BEGIN PRIVATE KEY-----/g, "")
    .replace(/-----END PRIVATE KEY-----/g, "")
    .replace(/\s+/g, "");
  const binary = atob(cleaned);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

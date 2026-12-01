// Creates (or repairs) the caller's profile server-side so the client never
// writes privileged fields such as parseTokens or role.
import { adminAuth, adminDb, adminFieldValue } from "@/lib/firebaseAdmin";

const FREE_TOKENS = 2;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  const m = (req.headers.authorization || "").match(/^Bearer\s+(.+)$/i);
  if (!m) return res.status(401).json({ ok: false, error: "Missing Bearer token" });

  let uid;
  try {
    ({ uid } = await adminAuth.verifyIdToken(m[1]));
  } catch {
    return res.status(401).json({ ok: false, error: "Invalid token" });
  }

  try {
    const ref = adminDb.collection("profiles").doc(uid);
    await adminDb.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) {
        tx.set(ref, {
          targetRole: "",
          seniority: "",
          industries: [],
          mustHaveKeywords: [],
          niceToHaveKeywords: [],
          locations: [],
          notes: "",
          role: "user",
          parseTokens: FREE_TOKENS,
          createdAt: adminFieldValue.serverTimestamp(),
          updatedAt: adminFieldValue.serverTimestamp(),
        });
        return;
      }
      const data = snap.data() || {};
      const patch = {};
      if (typeof data.parseTokens !== "number" || Number.isNaN(data.parseTokens)) {
        patch.parseTokens = FREE_TOKENS;
      }
      if (typeof data.role !== "string" || !data.role) {
        patch.role = "user";
      }
      if (Object.keys(patch).length) {
        tx.update(ref, { ...patch, updatedAt: adminFieldValue.serverTimestamp() });
      }
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("[/api/profile/init]", err);
    return res.status(500).json({ ok: false, error: "Unable to initialize profile" });
  }
}

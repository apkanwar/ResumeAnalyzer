// Removes resumes from the user's view. Records (and their uploaded files) are
// moved to the server-only `archived/` collection and kept indefinitely, as
// disclosed in the privacy policy.
import { requireUser } from "@/lib/requireUser";
import { adminDb, adminFieldValue } from "@/lib/firebaseAdmin";

const MAX_IDS = 50;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method Not Allowed" });
  }

  try {
    const me = await requireUser(req);
    const raw = Array.isArray(req.body?.ids) ? req.body.ids : [];
    const ids = [...new Set(raw.map((x) => String(x || "").trim()).filter(Boolean))];
    if (!ids.length) return res.status(400).json({ ok: false, error: "Missing ids" });
    if (ids.length > MAX_IDS) {
      return res.status(400).json({ ok: false, error: `At most ${MAX_IDS} ids per request` });
    }

    const refs = ids.map((id) => adminDb.collection("resumes").doc(id));
    const snaps = await adminDb.getAll(...refs);

    const batch = adminDb.batch();
    let archived = 0;
    for (const snap of snaps) {
      if (!snap.exists) continue;
      const data = snap.data() || {};
      if (data.userId !== me.uid) {
        return res.status(403).json({ ok: false, error: "Forbidden" });
      }
      batch.set(adminDb.collection("archived").doc(snap.id), {
        ...data,
        archivedAt: adminFieldValue.serverTimestamp(),
      });
      batch.delete(snap.ref);
      archived += 1;
    }
    if (archived) await batch.commit();

    return res.status(200).json({ ok: true, archived });
  } catch (err) {
    const status = err?.status || 500;
    if (status >= 500) console.error("[/api/resumes/delete]", err);
    return res.status(status).json({ ok: false, error: err?.message || "Delete failed" });
  }
}

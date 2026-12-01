// Daily Vercel cron: permanently deletes archived resumes (Firestore doc and
// uploaded file) once their retention window has passed.
import { adminBucket, adminDb, adminTimestamp } from "@/lib/firebaseAdmin";
import { ARCHIVE_DAYS } from "@/lib/retention";

const PAGE = 200;
const TIME_BUDGET_MS = 50_000;

export default async function handler(req, res) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }

  const started = Date.now();
  // archivedAt exists on every archived doc (including ones created before
  // purgeAfter was introduced), so it is the field we filter on.
  const cutoff = adminTimestamp.fromMillis(Date.now() - ARCHIVE_DAYS * 86400000);
  const bucket = adminBucket();
  let purged = 0;
  let fileErrors = 0;

  try {
    while (Date.now() - started < TIME_BUDGET_MS) {
      const snap = await adminDb
        .collection("archived")
        .where("archivedAt", "<", cutoff)
        .limit(PAGE)
        .get();
      if (snap.empty) break;

      let purgedThisPage = 0;

      for (const doc of snap.docs) {
        const path = doc.get("file.path");
        if (path) {
          try {
            await bucket.file(String(path)).delete({ ignoreNotFound: true });
          } catch (err) {
            fileErrors += 1;
            console.error("[purge-archived] storage delete failed", doc.id, err?.message);
            continue; // keep the doc so the file is retried next run
          }
        }
        await doc.ref.delete();
        purged += 1;
        purgedThisPage += 1;
      }
      // Stop when the page is short, or when nothing could be purged (only
      // storage failures left) so we don't spin on the same docs.
      if (snap.size < PAGE || purgedThisPage === 0) break;
    }
    return res.status(200).json({ ok: true, purged, fileErrors });
  } catch (err) {
    console.error("[purge-archived]", err);
    return res.status(500).json({ ok: false, error: "Purge failed", purged });
  }
}

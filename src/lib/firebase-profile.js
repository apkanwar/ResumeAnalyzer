import { auth, db } from '@/lib/firebaseConfig';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

// Fields the client is allowed to edit. Privileged fields (parseTokens, role)
// are only ever written server-side; Firestore rules enforce the same list.
const EDITABLE_FIELDS = [
    'targetRole',
    'seniority',            // 'junior' | 'mid' | 'senior' | 'lead'
    'industries',           // [string]
    'mustHaveKeywords',     // [string]
    'niceToHaveKeywords',   // [string]
    'locations',            // [string]
    'notes',
];
const ARRAY_FIELDS = new Set(['industries', 'mustHaveKeywords', 'niceToHaveKeywords', 'locations']);

/** Normalize comma-separated strings to arrays; keep arrays as-is */
function toArray(v) {
    if (Array.isArray(v)) return v;
    if (typeof v === 'string') return v.split(',').map(s => s.trim()).filter(Boolean);
    return [];
}

function requireCurrentUser() {
    const user = auth.currentUser;
    if (!user) throw new Error('Not signed in');
    return user;
}

/** Ask the server to create/repair `profiles/{uid}` (grants the free tokens once). */
async function initProfileOnServer(user) {
    const idToken = await user.getIdToken();
    const resp = await fetch('/api/profile/init', {
        method: 'POST',
        headers: { Authorization: `Bearer ${idToken}` },
    });
    if (!resp.ok) {
        let msg = 'Unable to initialize profile';
        try { msg = (await resp.json())?.error || msg; } catch (_) { }
        throw new Error(msg);
    }
}

/** Ensure there is a valid `profiles/{uid}` doc and return it */
export async function ensureUserProfile() {
    const user = requireCurrentUser();
    const ref = doc(db, 'profiles', user.uid);
    const snap = await getDoc(ref);
    const data = snap.exists() ? snap.data() : null;
    if (data && typeof data.parseTokens === 'number' && !Number.isNaN(data.parseTokens)) {
        return data;
    }
    await initProfileOnServer(user);
    const fresh = await getDoc(ref);
    return fresh.exists() ? fresh.data() : null;
}

/** Get current user's profile (or null if missing) */
export async function getUserProfile(options = {}) {
    const user = requireCurrentUser();
    if (options.ensureParseTokens) {
        return ensureUserProfile();
    }
    const snap = await getDoc(doc(db, 'profiles', user.uid));
    return snap.exists() ? snap.data() : null;
}

/** Update the user-editable profile fields from the Job Profile form */
export async function saveUserProfile(profile = {}) {
    const user = requireCurrentUser();
    const ref = doc(db, 'profiles', user.uid);
    const payload = { updatedAt: serverTimestamp() };
    for (const key of EDITABLE_FIELDS) {
        if (!(key in profile)) continue;
        payload[key] = ARRAY_FIELDS.has(key) ? toArray(profile[key]) : String(profile[key] ?? '');
    }

    const existing = await getDoc(ref);
    if (!existing.exists()) {
        await initProfileOnServer(user);
    }
    await updateDoc(ref, payload);
    return true;
}

/** Call right after successful sign-in */
export async function bootstrapProfileAfterSignIn() {
    try { await ensureUserProfile(); } catch (_) { /* ignore */ }
}

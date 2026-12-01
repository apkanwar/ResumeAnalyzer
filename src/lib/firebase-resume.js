import { auth, db } from '@/lib/firebaseConfig';
import {
    getStorage, ref, uploadBytes, getDownloadURL
} from 'firebase/storage';
import {
    collection, query, where, orderBy, getDocs, addDoc, serverTimestamp
} from 'firebase/firestore';


// Add Doc to Firestore and Upload File to Storage
export async function saveToFirebase(file) {
    if (!file) throw new Error('No file provided');
    const user = auth.currentUser;
    if (!user) throw new Error('Not signed in');

    const storage = getStorage();
    const filename = file.name;
    const safeName = String(filename || 'resume').replace(/[^\w.\-]+/g, '_').slice(-120);
    const storagePath = `resumes/${user.uid}/${Date.now()}-${safeName}`;
    const storageRef = ref(storage, storagePath);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);

    const fileObj = {
        name: filename,
        url: downloadURL,
        path: storagePath,
    };

    const docData = {
        userId: user.uid,
        file: fileObj,
        status: 'uploaded',
        createdAt: serverTimestamp(),
    };
    const docRef = await addDoc(collection(db, 'resumes'), docData);
    return { id: docRef.id, file: fileObj };
}

// Fetch user upload data from Firestore
export async function getUserUploads() {
    const user = auth.currentUser;
    if (!user) throw new Error('Not signed in');

    const q = query(
        collection(db, 'resumes'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function archiveResumes(ids = []) {
    const user = auth.currentUser;
    if (!user) throw new Error('Not signed in');
    const clean = ids.filter(Boolean);
    if (!clean.length) return;
    const idToken = await user.getIdToken();
    const resp = await fetch('/api/resumes/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ ids: clean }),
    });
    if (!resp.ok) {
        let msg = 'Delete failed';
        try { msg = (await resp.json())?.error || msg; } catch (_) { }
        throw new Error(msg);
    }
}

// Delete a resume (server archives it, then purges it after the retention window)
export async function deleteResume(id) {
    if (!id) throw new Error('Missing id');
    await archiveResumes([id]);
}

// Delete selected resumes
export async function deleteSelected(items = []) {
    await archiveResumes(items.map((it) => it?.id));
}

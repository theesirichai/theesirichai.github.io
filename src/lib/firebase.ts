import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  type Firestore,
  type Unsubscribe,
} from "firebase/firestore";
import { INITIAL_NOTES, INITIAL_NOW } from "@/data/defaults";
import type { FieldNote, NowState, SavedMessage } from "@/types/lab";

// Existing `thee-portfolio` Firebase project (matches backup-v2).
// Can be overridden via NEXT_PUBLIC_FIREBASE_* env vars.
const FIREBASE_CONFIG = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    "AIzaSyBcWYRPP26NW7iVPtd5A67EX_MWm3mnmoc",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "thee-portfolio.firebaseapp.com",
  projectId:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "thee-portfolio",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "thee-portfolio.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "1043067681423",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    "1:1043067681423:web:036f1e0681ce0f578d4efa",
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-QN5HJV0P93",
};

const ADMIN_EMAILS_RAW =
  process.env.NEXT_PUBLIC_ADMIN_EMAILS || "thee3938@gmail.com,qzxthee@gmail.com";

export const ALLOWED_ADMIN_EMAILS = ADMIN_EMAILS_RAW.split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const COLLECTION_POSTS = "portweb_posts";
export const COLLECTION_MESSAGES = "portweb_messages";
const DOC_NOW = "theelabs_now";
const DOC_NOTES = "theelabs_notes";

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

export function getFirebaseClient(): {
  auth: Auth | null;
  db: Firestore | null;
} {
  if (typeof window === "undefined") {
    return { auth: null, db: null };
  }
  try {
    if (!getApps().length) {
      appInstance = initializeApp(FIREBASE_CONFIG);
    } else {
      appInstance = getApps()[0];
    }
    if (!authInstance) authInstance = getAuth(appInstance);
    if (!dbInstance) dbInstance = getFirestore(appInstance);
    return { auth: authInstance, db: dbInstance };
  } catch (err) {
    console.error("Firebase init error:", err);
    return { auth: null, db: null };
  }
}

export function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  return ALLOWED_ADMIN_EMAILS.includes(email.toLowerCase());
}

export function subscribeAuth(cb: (user: User | null) => void): Unsubscribe {
  const { auth } = getFirebaseClient();
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}

function formatAuthError(err: unknown): string {
  const code =
    err && typeof err === "object" && "code" in err
      ? String((err as { code?: unknown }).code || "")
      : "";
  if (code === "auth/unauthorized-domain") {
    return "โดเมนนี้ยังไม่ได้อนุญาตใน Firebase Auth (Authorized domains)";
  }
  if (code === "auth/popup-closed-by-user") {
    return "ปิดหน้าต่างเลือกบัญชีก่อนเข้าสู่ระบบเสร็จ";
  }
  if (code === "auth/popup-blocked") {
    return "เบราว์เซอร์บล็อก popup กรุณาอนุญาต popup แล้วลองอีกครั้ง";
  }
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
    return "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
  }
  if (err instanceof Error) return err.message;
  return "เข้าสู่ระบบไม่สำเร็จ";
}

export async function loginWithGoogle(): Promise<User> {
  const { auth } = getFirebaseClient();
  if (!auth) throw new Error("Firebase ยังไม่พร้อมใช้งาน");
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await signInWithPopup(auth, provider);
    if (!isAdminEmail(result.user.email)) {
      await signOut(auth);
      throw new Error("บัญชีนี้ไม่มีสิทธิ์ผู้ดูแลระบบ");
    }
    return result.user;
  } catch (err) {
    throw new Error(formatAuthError(err));
  }
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const { auth } = getFirebaseClient();
  if (!auth) throw new Error("Firebase ยังไม่พร้อมใช้งาน");
  try {
    const result = await signInWithEmailAndPassword(auth, email.trim(), password);
    if (!isAdminEmail(result.user.email)) {
      await signOut(auth);
      throw new Error("บัญชีนี้ไม่มีสิทธิ์ผู้ดูแลระบบ");
    }
    return result.user;
  } catch (err) {
    throw new Error(formatAuthError(err));
  }
}

export async function logoutUser(): Promise<void> {
  const { auth } = getFirebaseClient();
  if (!auth) return;
  await signOut(auth);
}

/* ---------- Public Contact Form -> Firestore ---------- */
export async function sendContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("เชื่อมต่อ Firebase ไม่สำเร็จ");
  await setDoc(doc(collection(db, COLLECTION_MESSAGES)), {
    name: payload.name,
    email: payload.email,
    message: payload.message,
    createdAt: new Date().toLocaleString("th-TH"),
    timestamp: Date.now(),
    isRead: false,
  });
}

/* ---------- Admin Inbox Sync ---------- */
export function subscribeMessages(
  onData: (messages: SavedMessage[]) => void
): Unsubscribe {
  const { db } = getFirebaseClient();
  if (!db) {
    onData([]);
    return () => {};
  }
  const q = query(
    collection(db, COLLECTION_MESSAGES),
    orderBy("timestamp", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => {
        const data = d.data() as {
          name?: string;
          email?: string;
          message?: string;
          createdAt?: string;
        };
        return {
          id: d.id,
          name: data.name || "Unknown",
          email: data.email || "no-reply",
          message: data.message || "",
          createdAt: data.createdAt || "",
        };
      });
      onData(list);
    },
    (err) => {
      console.warn("Firestore inbox sync error:", err.message);
      onData([]);
    }
  );
}

export async function removeContactMessage(id: string): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("เชื่อมต่อ Firebase ไม่สำเร็จ");
  await deleteDoc(doc(db, COLLECTION_MESSAGES, id));
}

/* ---------- Live Now Index ---------- */
export function subscribeNowConfig(
  onData: (now: NowState) => void
): Unsubscribe {
  const { db } = getFirebaseClient();
  if (!db) {
    onData(INITIAL_NOW);
    return () => {};
  }
  return onSnapshot(
    doc(db, COLLECTION_POSTS, DOC_NOW),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() as Partial<NowState>;
        if (data.rows && Array.isArray(data.rows)) {
          onData({
            updatedAt: data.updatedAt || INITIAL_NOW.updatedAt,
            status: data.status || INITIAL_NOW.status,
            rows: data.rows,
          });
          return;
        }
      }
      onData(INITIAL_NOW);
    },
    (err) => {
      console.warn("Firestore now sync error:", err.message);
      onData(INITIAL_NOW);
    }
  );
}

export async function saveNowConfig(now: NowState): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("เชื่อมต่อ Firebase ไม่สำเร็จ");
  await setDoc(doc(db, COLLECTION_POSTS, DOC_NOW), now, { merge: true });
}

/* ---------- Live Field Notes ---------- */
export function subscribeNotesConfig(
  onData: (notes: FieldNote[]) => void
): Unsubscribe {
  const { db } = getFirebaseClient();
  if (!db) {
    onData(INITIAL_NOTES);
    return () => {};
  }
  return onSnapshot(
    doc(db, COLLECTION_POSTS, DOC_NOTES),
    (snap) => {
      if (snap.exists()) {
        const data = snap.data() as { items?: FieldNote[] };
        if (Array.isArray(data.items) && data.items.length > 0) {
          onData(data.items);
          return;
        }
      }
      onData(INITIAL_NOTES);
    },
    (err) => {
      console.warn("Firestore notes sync error:", err.message);
      onData(INITIAL_NOTES);
    }
  );
}

export async function saveNotesConfig(items: FieldNote[]): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("เชื่อมต่อ Firebase ไม่สำเร็จ");
  await setDoc(doc(db, COLLECTION_POSTS, DOC_NOTES), { items }, { merge: true });
}

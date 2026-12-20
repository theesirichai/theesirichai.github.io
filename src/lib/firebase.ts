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
import type {
  AboutData,
  ContactMessage,
  HomeData,
  ProjectItem,
} from "@/types/portfolio";
import { DEFAULT_ABOUT, DEFAULT_HOME, DEFAULT_PROJECTS } from "./defaults";

// Uses the existing `thee-portfolio` Firebase project (compatible with legacy/portweb).
// Can be overridden via NEXT_PUBLIC_FIREBASE_* env vars in `.env.local` or Vercel.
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

const ADMIN_EMAILS_RAW = process.env.NEXT_PUBLIC_ADMIN_EMAILS || "";

export const ALLOWED_ADMIN_EMAILS = ADMIN_EMAILS_RAW.split(",")
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const COLLECTION_PROJECTS = "portweb_projects";
export const COLLECTION_POSTS = "portweb_posts";
export const COLLECTION_MESSAGES = "portweb_messages";

let appInstance: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

export function isFirebaseConfigured(): boolean {
  return Boolean(
    FIREBASE_CONFIG.apiKey &&
      FIREBASE_CONFIG.projectId &&
      !FIREBASE_CONFIG.apiKey.includes("YOUR_") &&
      FIREBASE_CONFIG.apiKey !== "your_api_key_here"
  );
}

export function getFirebaseClient(): {
  auth: Auth | null;
  db: Firestore | null;
} {
  if (typeof window === "undefined" || !isFirebaseConfigured()) {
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
  if (ALLOWED_ADMIN_EMAILS.length === 0) return false;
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
    return "โดเมนนี้ยังไม่ได้อนุญาตใน Firebase Auth — ลองเปิดผ่าน http://localhost:3000 หรือเพิ่มโดเมนนี้ใน Firebase Console → Authentication → Settings → Authorized domains";
  }
  if (code === "auth/popup-closed-by-user") {
    return "ปิดหน้าต่างเลือกบัญชี Google ก่อนเข้าสู่ระบบเสร็จ";
  }
  if (code === "auth/popup-blocked") {
    return "เบราว์เซอร์บล็อก popup ล็อกอิน กรุณาอนุญาต popup แล้วลองอีกครั้ง";
  }
  if (code === "auth/operation-not-allowed") {
    return "ยังไม่ได้เปิดใช้งาน Google Sign-In ใน Firebase Console → Authentication → Sign-in method";
  }
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
    return "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
  }
  if (err instanceof Error) return err.message;
  return "เข้าสู่ระบบไม่สำเร็จ";
}

export async function loginWithEmail(email: string, password: string) {
  const { auth } = getFirebaseClient();
  if (!auth) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    if (!isAdminEmail(cred.user.email)) {
      const tried = cred.user.email || "(ไม่ระบุอีเมล)";
      await signOut(auth);
      throw new Error(`บัญชี ${tried} ไม่มีสิทธิ์ผู้ดูแลระบบ`);
    }
    return cred.user;
  } catch (err) {
    throw new Error(formatAuthError(err));
  }
}

export async function loginWithGoogle() {
  const { auth } = getFirebaseClient();
  if (!auth) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const cred = await signInWithPopup(auth, provider);
    if (!isAdminEmail(cred.user.email)) {
      const tried = cred.user.email || "(ไม่ระบุอีเมล)";
      await signOut(auth);
      throw new Error(`บัญชี ${tried} ไม่มีสิทธิ์ผู้ดูแลระบบ`);
    }
    return cred.user;
  } catch (err) {
    throw new Error(formatAuthError(err));
  }
}

export async function logoutAdmin() {
  const { auth } = getFirebaseClient();
  if (auth) await signOut(auth);
}

export function subscribeProjects(
  onData: (projects: ProjectItem[]) => void
): Unsubscribe {
  const { db } = getFirebaseClient();
  if (!db) {
    onData(DEFAULT_PROJECTS);
    return () => {};
  }
  const q = query(collection(db, COLLECTION_PROJECTS), orderBy("order", "asc"));
  return onSnapshot(
    q,
    (snap) => {
      const cloud = snap.docs.map((d) => ({
        ...(d.data() as Omit<ProjectItem, "id">),
        id: d.id,
      }));
      const missingSeeds = DEFAULT_PROJECTS.filter(
        (sp) => !cloud.some((cp) => cp.id === sp.id)
      );
      const merged = [...missingSeeds, ...cloud].sort(
        (a, b) => (a.order ?? 99) - (b.order ?? 99)
      );
      onData(merged);
    },
    (err) => {
      console.warn("Firestore projects sync error:", err.message);
      onData(DEFAULT_PROJECTS);
    }
  );
}

export function subscribeSiteConfigs(onData: {
  onHome: (home: HomeData) => void;
  onAbout: (about: AboutData) => void;
}): Unsubscribe {
  const { db } = getFirebaseClient();
  if (!db) {
    onData.onHome(DEFAULT_HOME);
    onData.onAbout(DEFAULT_ABOUT);
    return () => {};
  }
  // Reads config_home_data and config_about_me from the existing `portweb_posts`
  // collection for full backwards compatibility with `thee-portfolio`.
  const unsubHome = onSnapshot(
    doc(db, COLLECTION_POSTS, "config_home_data"),
    (snap) => {
      onData.onHome(
        snap.exists()
          ? ({
              ...DEFAULT_HOME,
              ...(snap.data() as Partial<HomeData>),
              id: "config_home_data",
            } as HomeData)
          : DEFAULT_HOME
      );
    },
    (err) => {
      console.warn("Firestore home config sync error:", err.message);
      onData.onHome(DEFAULT_HOME);
    }
  );

  const unsubAbout = onSnapshot(
    doc(db, COLLECTION_POSTS, "config_about_me"),
    (snap) => {
      onData.onAbout(
        snap.exists()
          ? ({
              ...DEFAULT_ABOUT,
              ...(snap.data() as Partial<AboutData>),
              id: "config_about_me",
            } as AboutData)
          : DEFAULT_ABOUT
      );
    },
    (err) => {
      console.warn("Firestore about config sync error:", err.message);
      onData.onAbout(DEFAULT_ABOUT);
    }
  );

  return () => {
    unsubHome();
    unsubAbout();
  };
}

export function subscribeMessages(
  onData: (messages: ContactMessage[]) => void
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
      const msgs = snap.docs.map((d) => ({
        ...(d.data() as Omit<ContactMessage, "id">),
        id: d.id,
      }));
      onData(msgs);
    },
    (err) => {
      console.warn("Firestore messages sync error:", err.message);
      onData([]);
    }
  );
}

export async function saveHomeConfig(home: HomeData): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await setDoc(
    doc(db, COLLECTION_POSTS, "config_home_data"),
    { ...home, id: "config_home_data", order: -2 },
    { merge: true }
  );
}

export async function saveAboutConfig(about: AboutData): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await setDoc(
    doc(db, COLLECTION_POSTS, "config_about_me"),
    { ...about, id: "config_about_me", order: -1 },
    { merge: true }
  );
}

export async function saveProject(project: ProjectItem): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await setDoc(doc(db, COLLECTION_PROJECTS, project.id), project, {
    merge: true,
  });
}

export async function updateProjectProgress(
  id: string,
  progress: number
): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await setDoc(doc(db, COLLECTION_PROJECTS, id), { progress }, { merge: true });
}

export async function removeProject(id: string): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await deleteDoc(doc(db, COLLECTION_PROJECTS, id));
}

export async function sendContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await setDoc(doc(collection(db, COLLECTION_MESSAGES)), {
    name: payload.name,
    email: payload.email,
    message: payload.message,
    createdAt: new Date().toLocaleString("th-TH"),
    timestamp: Date.now(),
    isRead: false,
  });
}

export async function removeContactMessage(id: string): Promise<void> {
  const { db } = getFirebaseClient();
  if (!db) throw new Error("Firebase ยังไม่ได้ตั้งค่า");
  await deleteDoc(doc(db, COLLECTION_MESSAGES, id));
}

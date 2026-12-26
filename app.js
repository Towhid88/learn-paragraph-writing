import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDrIzNXvi-aRdqprtxG8MbyfPWTl89YHU0",
  authDomain: "learn-paragraph-writing.firebaseapp.com",
  projectId: "learn-paragraph-writing",
  storageBucket: "learn-paragraph-writing.firebasestorage.app",
  messagingSenderId: "1038873133121",
  appId: "1:1038873133121:web:d0964de3a8eaa2ff97c6c0"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const userInfo = document.getElementById("user-info");
const storageKey = "paragraphAppProgress";
const pendingSyncKey = "paragraphAppProgressPendingSync";
let currentUser = null;
let saveTimer;
let cloudReady = false;
let unsubscribeProgress = null;
let restoringCloudProgress = false;
let latestCloudVersion = 0;
const syncStatus = document.getElementById("sync-status");
let syncStatusTimer;
function showSyncStatus(message){
  if(!syncStatus) return;
  clearTimeout(syncStatusTimer);
  syncStatus.textContent=message;
  if(message==="Synced") syncStatusTimer=setTimeout(()=>{syncStatus.textContent="";},2500);
}

function captureProgress() {
  const fieldIds = [
    "topicSearch", "custom-input", "draft-title", "student-name", "assessment-grade",
    "assessment-marks", "assessment-topic", "assessment-guides", "assessment-word-limit",
    "assessment-word-rule"
  ];
  const fields = {};
  for (const id of fieldIds) {
    const element = document.getElementById(id);
    if (element) fields[id] = element.value;
  }
  const nav = document.querySelector(".nav-btn.active");
  const title = document.getElementById("paraTitle");
  const activeGrade = document.querySelector(".grade-btn.active b");
  let savedTopics = [];
  try { savedTopics = JSON.parse(localStorage.getItem("paragraph-explorer-saved") || "[]"); } catch {}
  return {
    fields,
    view: nav?.id === "navModels" ? "models" : nav?.id === "navLive" ? "live" : "guide",
    modelTitle: title?.textContent || "",
    modelGrade: activeGrade?.textContent || "",
    savedTopics,
    savedOnly: window.ParagraphSavedTopics?.isFiltering?.() || false,
    mapper: window.ParagraphLiveMapper?.get() || [],
    updatedAt: Date.now()
  };
}

export async function saveUserProgress(progressData = captureProgress(), { quiet = false } = {}) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progressData));
    localStorage.setItem(pendingSyncKey, "true");
  } catch (error) {
    console.error("Could not save local progress:", error);
    showSyncStatus("Could not save in this browser");
  }
  if (!currentUser || !cloudReady) {
    if (!quiet) showSyncStatus("Saved in this browser");
    return;
  }
  if (!quiet) showSyncStatus("Syncing…");
  const savingUser = currentUser;
  try {
    await setDoc(doc(db, "users", savingUser.uid), {
      email: savingUser.email,
      displayName: savingUser.displayName,
      progress: progressData,
      studio: window.ParagraphStudioProgress?.get() || null,
      updatedAt: serverTimestamp()
    }, { merge: true });
    if (currentUser?.uid === savingUser.uid) {
      const latestLocal = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (Number(latestLocal?.updatedAt) <= Number(progressData.updatedAt)) {
        localStorage.setItem(pendingSyncKey, "false");
      }
    }
    if (!quiet) showSyncStatus("Synced");
  } catch (error) {
    console.error("Error saving progress:", error);
    showSyncStatus("Sync failed · saved in this browser");
  }
}

function scheduleSave() {
  if (restoringCloudProgress) return;
  clearTimeout(saveTimer);
  if (syncStatus?.textContent === "Synced") showSyncStatus("");
  saveTimer = setTimeout(() => saveUserProgress(captureProgress(), { quiet: true }), 500);
}

function restoreProgress(progress) {
  if (!progress || typeof progress !== "object") return;
  const wasRestoring = restoringCloudProgress;
  restoringCloudProgress = true;
  try {
  for (const [id, value] of Object.entries(progress.fields || {})) {
    const element = document.getElementById(id);
    if (!element || typeof value !== "string") continue;
    element.value = value;
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
  }
  window.ParagraphLiveMapper?.restore(progress.mapper);
  if (Array.isArray(progress.savedTopics)) {
    try { localStorage.setItem("paragraph-explorer-saved", JSON.stringify(progress.savedTopics)); } catch {}
    window.dispatchEvent(new Event("paragraph-saved-topics-updated"));

  }
  if (progress.view === "live") document.getElementById("navLive")?.click();
  else if (progress.view === "models" || (!progress.view && progress.modelTitle)) {
    document.getElementById("navModels")?.click();
    if (progress.modelGrade) {
      [...document.querySelectorAll(".grade-btn")]
        .find(button => button.querySelector("b")?.textContent === progress.modelGrade)?.click();
    }
    const title = progress.modelTitle?.replace(/^[^:]+:\s*/, "");
    const topic = [...document.querySelectorAll("#topicTabs .tab-btn")]
      .find(button => button.querySelector(".tab-title")?.textContent === title);
    topic?.click();
  } else document.getElementById("navGuide")?.click();
  window.ParagraphSavedTopics?.setFiltering?.(progress.savedOnly === true);
  } finally {
    restoringCloudProgress = wasRestoring;
  }
}

function loadLocalProgress() {
  try {
    const localData = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (localData) restoreProgress(localData);
  } catch (error) { console.error("Error loading local progress:", error); }
}

loginBtn.addEventListener("click", async () => {
  try { await signInWithPopup(auth, provider); }
  catch (error) { console.error("Google Sign-In failed:", error.message); showSyncStatus("Sign in failed · local save remains available"); }
});
logoutBtn.addEventListener("click", async () => {
  try { await signOut(auth); }
  catch (error) { console.error("Sign out failed:", error.message); showSyncStatus("Sign out failed"); }
});

document.addEventListener("input", scheduleSave);
document.addEventListener("change", scheduleSave);
window.addEventListener("paragraph-studio-state", scheduleSave);
document.addEventListener("click", event => {
  if (event.target.closest(".nav-btn, .grade-btn, .tab-btn, #saveTopic, #favoritesOnly, #btnClear")) scheduleSave();
});

loadLocalProgress();
onAuthStateChanged(auth, async user => {
  unsubscribeProgress?.();
  unsubscribeProgress = null;
  currentUser = user;
  cloudReady = false;
  latestCloudVersion = 0;
  loginBtn.style.display = user ? "none" : "inline-block";
  logoutBtn.style.display = user ? "inline-block" : "none";
  userInfo.style.display = user ? "inline-block" : "none";
  userInfo.textContent = user ? `Hi, ${user.displayName || user.email || "there"}` : "";
  if (!user) { showSyncStatus("Saved in this browser"); return; }
  showSyncStatus("Checking saved progress…");
  try {
    let localData=null;
    try { localData=JSON.parse(localStorage.getItem(storageKey)||"null"); } catch {}
    const progressRef = doc(db, "users", user.uid);
    const snapshot = await getDoc(progressRef);
    if (currentUser?.uid !== user.uid) return;
    const cloudData = snapshot.exists() ? snapshot.data() : {};
    latestCloudVersion = snapshot.exists()
      ? snapshot.data().updatedAt?.toMillis?.() || Date.parse(snapshot.data().updatedAt) || 0
      : 0;
    const localPending = localStorage.getItem(pendingSyncKey) === "true";
    const localIsNewer = !!localData && localPending;
    if (cloudData.progress && !localIsNewer) restoreProgress(cloudData.progress);
    const hasCloudStudio=!localIsNewer && (window.ParagraphStudioProgress?.restore(cloudData.studio)||false);
    cloudReady = true;
    if (!cloudData.progress || localIsNewer || !hasCloudStudio) await saveUserProgress(captureProgress());
    else showSyncStatus("Synced");
    unsubscribeProgress = onSnapshot(progressRef, remoteSnapshot => {
      if (!remoteSnapshot.exists() || currentUser?.uid !== user.uid) return;
      const remote = remoteSnapshot.data();
      const cloudVersion = remote.updatedAt?.toMillis?.() || Date.parse(remote.updatedAt) || 0;
      if (cloudVersion <= latestCloudVersion) return;
      latestCloudVersion = cloudVersion;
      if (!remote.progress) return;
      if (localStorage.getItem(pendingSyncKey) === "true") return;
      const studioEditor = document.activeElement?.matches?.("#studioLine, #studioFreeDraft");
      const localStudio = window.ParagraphStudioProgress?.get?.();
      const studioMatches = JSON.stringify(localStudio || null) === JSON.stringify(remote.studio || null);
      // Firestore echoes our own write. Restoring it replaces the textarea and
      // dismisses the on-screen keyboard, so only apply genuinely newer data.
      if (studioEditor || studioMatches) return;
      restoringCloudProgress = true;
      try {
        restoreProgress(remote.progress);
        window.ParagraphStudioProgress?.restore(remote.studio);
        localStorage.setItem(storageKey, JSON.stringify(remote.progress));
      } finally {
        restoringCloudProgress = false;
      }
    }, error => {
      console.error("Error listening for cloud progress:", error);
    });
  } catch (error) { console.error("Error loading progress:", error); showSyncStatus("Could not load cloud progress · local save remains available"); }
});

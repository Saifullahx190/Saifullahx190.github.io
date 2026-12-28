const DB_NAME = "SaifullahOmegaVault";
const STORE_NAME = "kv_store";
const DB_VERSION = 1;

const openVault = () =>
  new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

export const idbSet = async (key, value) => {
  const db = await openVault();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(value, key);
    tx.oncomplete = () => {
      db.close();
      resolve(true);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
};

export const idbGet = async (key) => {
  const db = await openVault();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).get(key);
    req.onsuccess = () => {
      db.close();
      resolve(req.result);
    };
    req.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
};

export const getStorageTelemetry = async () => {
  try {
    const est = await navigator.storage?.estimate?.();
    return {
      usageKb: est?.usage ? +(est.usage / 1024).toFixed(1) : 0,
      quotaMb: est?.quota ? Math.round(est.quota / (1024 * 1024)) : 0,
    };
  } catch {
    return { usageKb: 0, quotaMb: 0 };
  }
};

/**
 * High-DPI Full-Resolution Schematic & Bitmap Storage via IndexedDB
 * Avoids the 5MB browser localStorage limits and preserves razor-sharp PCB traces.
 */

const DB_NAME = 'fixbench_hd_schematics_db';
const DB_VERSION = 1;
const STORE_NAME = 'hd_files';

export interface HDStoredFile {
  id: string;
  name: string;
  type: string; // image/jpeg, image/png, application/pdf
  dataUrl: string; // full resolution data string or blob url
  width?: number;
  height?: number;
  sizeBytes: number;
  createdAt: string;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
      const db = (e.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveHDSchematic(
  id: string,
  file: File
): Promise<HDStoredFile> {
  const db = await openDB();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;

      const record: HDStoredFile = {
        id,
        name: file.name,
        type: file.type,
        dataUrl,
        sizeBytes: file.size,
        createdAt: new Date().toISOString(),
      };

      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);

      req.onsuccess = () => resolve(record);
      req.onerror = () => reject(req.error);
    };

    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

export async function getHDSchematic(id: string): Promise<HDStoredFile | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);

    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

export async function getAllHDSchematics(): Promise<HDStoredFile[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();

    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

export async function deleteHDSchematic(id: string): Promise<boolean> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(id);

    req.onsuccess = () => resolve(true);
    req.onerror = () => reject(req.error);
  });
}

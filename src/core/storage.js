/**
 * YUJIRO — Système de sauvegarde hybride
 */

import { get as idbGet, set as idbSet, del as idbDel } from 'idb-keyval';

const PREFIX = 'yujiro:';

export const local = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error('localStorage.get error', e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.error('localStorage.set error', e);
    }
  },
  remove(key) {
    localStorage.removeItem(PREFIX + key);
  },
};

export const idb = {
  async get(key, fallback = null) {
    try {
      const value = await idbGet(PREFIX + key);
      return value !== undefined ? value : fallback;
    } catch (e) {
      console.error('idb.get error', e);
      return fallback;
    }
  },
  async set(key, value) {
    try {
      await idbSet(PREFIX + key, value);
    } catch (e) {
      console.error('idb.set error', e);
    }
  },
  async remove(key) {
    try {
      await idbDel(PREFIX + key);
    } catch (e) {
      console.error('idb.remove error', e);
    }
  },
};

export function exportAll() {
  const data = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith(PREFIX)) {
      data[key] = localStorage.getItem(key);
    }
  }
  return JSON.stringify({
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  }, null, 2);
}

export function importAll(jsonString) {
  try {
    const parsed = JSON.parse(jsonString);
    if (!parsed.data) throw new Error('Format invalide');
    Object.entries(parsed.data).forEach(([key, value]) => {
      localStorage.setItem(key, value);
    });
    return true;
  } catch (e) {
    console.error('importAll error', e);
    return false;
  }
}

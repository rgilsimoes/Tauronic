import { isTauri } from '@tauri-apps/api/core';
import { platform } from '@tauri-apps/plugin-os';
import { LazyStore } from '@tauri-apps/plugin-store';

const preferenceKey = 'showDemoMessage';
const store = new LazyStore('local-settings.json', { autoSave: false });

export const defaultShowDemoMessage = false;

export function supportsLocalSettings(): boolean {
  return isTauri() && platform() === 'macos';
}

export async function readShowDemoMessage(): Promise<boolean> {
  const value = await store.get<unknown>(preferenceKey);
  return typeof value === 'boolean' ? value : defaultShowDemoMessage;
}

export async function saveShowDemoMessage(value: boolean): Promise<void> {
  const previous = await readShowDemoMessage();
  await store.set(preferenceKey, value);
  try {
    await store.save();
  } catch (error) {
    await store.set(preferenceKey, previous);
    throw error;
  }
}

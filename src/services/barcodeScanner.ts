import { isTauri } from '@tauri-apps/api/core';
import { platform } from '@tauri-apps/plugin-os';

export function supportsBarcodeScanner(): boolean {
  return isTauri() && platform() === 'android';
}

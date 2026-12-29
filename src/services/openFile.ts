import { invoke, isTauri } from '@tauri-apps/api/core';
import { platform } from '@tauri-apps/plugin-os';

export type TextFilePreview = {
  name: string;
  text: string;
};

export function supportsOpenFile(): boolean {
  return isTauri() && platform() === 'macos';
}

export function pickTextFile(): Promise<TextFilePreview | null> {
  return invoke('pick_text_file');
}

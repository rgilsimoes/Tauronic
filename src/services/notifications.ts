import { invoke, isTauri } from '@tauri-apps/api/core';
import { platform } from '@tauri-apps/plugin-os';

export function supportsNotifications(): boolean {
  return isTauri() && platform() === 'android';
}

export function sendDemoNotification(): Promise<'sent' | 'permission_denied'> {
  return invoke('send_demo_notification');
}

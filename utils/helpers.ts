import { type Page } from '@playwright/test';

export async function goto(page: Page, path: string = '/'): Promise<void> {
  await page.goto(path);
}

export function randomString(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

export function randomEmail(domain: string = 'example.com'): string {
  return `${randomString(8).toLowerCase()}@${domain}`;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

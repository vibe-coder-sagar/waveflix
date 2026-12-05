"use client";

export const SMARTLINK = 'https://hai8g.com/4/12292671';

export function openSmartlink() {
  if (typeof window !== 'undefined') {
    window.open(SMARTLINK, '_blank', 'noopener');
  }
}

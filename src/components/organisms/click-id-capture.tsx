'use client';

import { useEffect } from 'react';

import { captureClickIds } from '@/lib/click-ids';

// Keeps the Google Ads click ID from the landing URL, on whichever page the visitor lands.
export function ClickIdCapture() {
  useEffect(captureClickIds, []);

  return null;
}

import { useEffect, useRef } from 'react';

const APP_ID = import.meta.env.VITE_ONESIGNAL_APP_ID;

declare global {
  interface Window {
    OneSignalDeferred?: Array<(OneSignal: any) => void>;
    OneSignal?: any;
  }
}

export function useOneSignal(userId: string | null) {
  const inited = useRef(false);

  useEffect(() => {
    if (!APP_ID || !userId || inited.current) return;

    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async (OneSignal) => {
      await OneSignal.init({ appId: APP_ID });
      await OneSignal.login(userId);
    });

    inited.current = true;
  }, [userId]);
}

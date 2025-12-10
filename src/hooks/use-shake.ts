'use client';

import { useEffect, useRef } from 'react';

const SHAKE_THRESHOLD = 15; // m/s^2

export const useShake = (onShake: () => void) => {
  const lastTime = useRef(0);
  const lastX = useRef<number | null>(null);
  const lastY = useRef<number | null>(null);
  const lastZ = useRef<number | null>(null);

  useEffect(() => {
    const handleDeviceMotion = (event: DeviceMotionEvent) => {
      const { acceleration } = event;
      if (!acceleration) return;

      const currentTime = new Date().getTime();

      if ((currentTime - lastTime.current) > 100) {
        const diffTime = currentTime - lastTime.current;
        lastTime.current = currentTime;

        if (lastX.current !== null && lastY.current !== null && lastZ.current !== null) {
            const speed = Math.abs(acceleration.x! + acceleration.y! + acceleration.z! - lastX.current - lastY.current - lastZ.current) / diffTime * 10000;

            if (speed > SHAKE_THRESHOLD) {
                onShake();
            }
        }
        
        lastX.current = acceleration.x;
        lastY.current = acceleration.y;
        lastZ.current = acceleration.z;
      }
    };
    
    // @ts-ignore
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        // iOS 13+
        // @ts-ignore
        DeviceMotionEvent.requestPermission()
        .then(permissionState => {
          if (permissionState === 'granted') {
            window.addEventListener('devicemotion', handleDeviceMotion);
          }
        })
        .catch(console.error);
    } else {
        // Other browsers
        window.addEventListener('devicemotion', handleDeviceMotion);
    }
    

    return () => {
      window.removeEventListener('devicemotion', handleDeviceMotion);
    };
  }, [onShake]);
};

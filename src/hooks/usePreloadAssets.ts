import { useState, useEffect } from 'react';

export function usePreloadAssets(imageUrls: string[]) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    if (!imageUrls || imageUrls.length === 0) {
      setIsLoaded(true);
      return;
    }

    let mounted = true;
    let count = 0;

    const promises = imageUrls.map((url) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
          if (mounted) {
            count++;
            setLoadedCount(count);
          }
          resolve();
        };
        img.onerror = () => {
          if (mounted) {
            count++;
            setLoadedCount(count);
          }
          resolve();
        };
      });
    });

    Promise.all(promises).then(() => {
      if (mounted) {
        setIsLoaded(true);
      }
    });

    return () => {
      mounted = false;
    };
  }, [imageUrls]);

  return { isLoaded, loadedCount, total: imageUrls.length };
}

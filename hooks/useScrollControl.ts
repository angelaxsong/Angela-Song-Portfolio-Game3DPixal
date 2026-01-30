import { useEffect, useRef } from 'react';

export const useScrollControl = (menuOpen: boolean, disableParallax: boolean) => {
  const scrollEnabledRef = useRef(true);

  useEffect(() => {
    if (menuOpen) {
      // Dampen scroll when menu is open
      scrollEnabledRef.current = false;
      document.body.style.overflow = 'hidden';
    } else {
      scrollEnabledRef.current = true;
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      scrollEnabledRef.current = true;
    };
  }, [menuOpen]);

  return {
    scrollEnabled: scrollEnabledRef.current && !disableParallax,
  };
};

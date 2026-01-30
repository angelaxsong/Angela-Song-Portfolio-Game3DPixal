
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const useAnimationControl = (paused: boolean) => {
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (paused) {
      gsap.globalTimeline.pause();
    } else {
      gsap.globalTimeline.resume();
    }

    return () => {
      // Don't leave timeline paused on unmount
      if (paused) {
        gsap.globalTimeline.resume();
      }
    };
  }, [paused]);

  const resetCamera = () => {
    // Store default camera position - can be extended
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetScrollState = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restartExperience = () => {
    window.location.reload();
  };

  return {
    resetCamera,
    resetScrollState,
    restartExperience,
  };
};

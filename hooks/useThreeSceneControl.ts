import { useRef } from 'react';

export const useThreeSceneControl = () => {
  const defaultCameraPositionRef = useRef<[number, number, number]>([0, 0, 8]);

  const storeCameraPosition = (position: [number, number, number]) => {
    defaultCameraPositionRef.current = position;
  };

  const getDefaultCameraPosition = () => {
    return defaultCameraPositionRef.current;
  };

  return {
    storeCameraPosition,
    getDefaultCameraPosition,
  };
};

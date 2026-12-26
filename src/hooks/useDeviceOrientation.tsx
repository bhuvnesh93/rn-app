import { useEffect, useState } from 'react';
import { Dimensions } from 'react-native';

export const ORIENTATION = {
  LANDSCAPE: 'landscape',
  PORTRAIT: 'portrait',
};

const getWindowOrientation = () => {
  const { width, height } = Dimensions.get('window');
  return height >= width ? ORIENTATION.PORTRAIT : ORIENTATION.LANDSCAPE;
};

function useDeviceOrientation() {
  const [deviceOrientation, setDeviceOrientation] =
    useState(getWindowOrientation);

  useEffect(() => {
    const sub = Dimensions.addEventListener('change', () =>
      setDeviceOrientation(getWindowOrientation()),
    );
    return () => sub.remove();
  }, []);

  return deviceOrientation;
}

export default useDeviceOrientation;

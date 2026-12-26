import { useEffect, useState } from 'react';
import { State } from 'react-native-ble-plx';
import { bleManager } from '../utils/bleManager';

export function useBluetoothStatus() {
  const [btState, setBtState] = useState<State>(State.Unknown);

  useEffect(() => {
    let isMounted = true;

    bleManager.state().then(currentState => {
      if (isMounted) {
        setBtState(currentState);
      }
    });

    const subscription = bleManager.onStateChange(nextState => {
      if (isMounted) {
        setBtState(nextState);
      }
    }, true);

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);

  let problemMessage: string | null = null;
  switch (btState) {
    case State.PoweredOn:
      problemMessage = null;
      break;
    case State.PoweredOff:
      problemMessage = 'Bluetooth is turned off.';
      break;
    case State.Unauthorized:
      problemMessage = 'Bluetooth permission is denied. Enable it in Settings.';
      break;
    case State.Unsupported:
      problemMessage = 'Bluetooth Low Energy is not supported on this device.';
      break;
    case State.Resetting:
      problemMessage = 'Bluetooth is resetting. Please wait...';
      break;
    default:
      problemMessage = 'Checking Bluetooth status...';
      break;
  }

  return {
    btState,
    isBluetoothOn: btState === State.PoweredOn,
    problemMessage,
  };
}

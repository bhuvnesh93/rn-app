import { useBluetoothStatus } from '@/hooks/useBluetoothStatus';
import { bleManager } from '@/utils/bleManager';
import { useState } from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Device } from 'react-native-ble-plx';

const BleScreen = () => {
  const { btState, isBluetoothOn, problemMessage } = useBluetoothStatus();
  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState<Device[]>([]);

  console.log('btState : ', btState);

  const openSystemSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };

  const startScan = () => {
    if (!isBluetoothOn || isScanning) return;

    setDevices([]);
    setIsScanning(true);

    bleManager.startDeviceScan(null, null, (error, device) => {
      console.log('device : ', device);
      console.log('error : ', error);
      if (error) {
        setIsScanning(false);
        return;
      }
      if (device?.id) {
        setDevices(prev =>
          prev.some(d => d.id === device.id) ? prev : [...prev, device],
        );
      }
    });
  };

  const stopScan = () => {
    bleManager.stopDeviceScan();
    setIsScanning(false);
  };

  // useEffect(() => {
  //   bleManager.startDeviceScan(null, null, (error, device) => {
  //     console.log('*******');
  //     if (error) {
  //       console.log(error);
  //       return;
  //     }
  //     if (device?.name) {
  //       console.log(device.name);
  //     }
  //   });
  // }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.statusText}>Adapter State: {btState}</Text>

      {problemMessage ? (
        <View style={styles.banner}>
          <Text style={styles.bannerText}>{problemMessage}</Text>
          <Pressable style={styles.secondaryBtn} onPress={openSystemSettings}>
            <Text style={styles.btnText}>Open Settings</Text>
          </Pressable>
        </View>
      ) : null}

      <Pressable
        style={[styles.primaryBtn, !isBluetoothOn && styles.disabledBtn]}
        disabled={!isBluetoothOn}
        onPress={isScanning ? stopScan : startScan}
      >
        <Text style={styles.btnText}>
          {isScanning ? 'Stop Scan' : 'Scan for Devices'}
        </Text>
      </Pressable>

      {devices.map(d => (
        <Text key={d.id} style={styles.deviceRow}>
          {d.name || 'Unnamed Device'} ({d.id})
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  statusText: { fontSize: 16, fontWeight: '600' },
  banner: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fdecea',
    gap: 8,
  },
  bannerText: { color: '#8a1c13', fontSize: 14 },
  primaryBtn: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
  },
  secondaryBtn: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#334155',
    alignSelf: 'flex-start',
  },
  disabledBtn: { opacity: 0.45 },
  btnText: { color: '#fff', fontWeight: '600' },
  deviceRow: { fontSize: 14 },
});

export default BleScreen;

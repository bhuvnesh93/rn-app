import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './navigation/RootNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { persistor, store } from './state/config/store';
import { PersistGate } from 'redux-persist/integration/react';

// const AppComponent = () => {
//   const { btState, isBluetoothOn, problemMessage } = useBluetoothStatus();
//   const [isScanning, setIsScanning] = useState(false);
//   const [devices, setDevices] = useState<Device[]>([]);

//   console.log('btState : ', btState);

//   const openSystemSettings = () => {
//     if (Platform.OS === 'ios') {
//       Linking.openURL('app-settings:');
//     } else {
//       Linking.openSettings();
//     }
//   };

//   const startScan = () => {
//     if (!isBluetoothOn || isScanning) return;

//     setDevices([]);
//     setIsScanning(true);

//     bleManager.startDeviceScan(null, null, (error, device) => {
//       console.log('device : ', device);
//       console.log('error : ', error);
//       if (error) {
//         setIsScanning(false);
//         return;
//       }
//       if (device?.id) {
//         setDevices(prev =>
//           prev.some(d => d.id === device.id) ? prev : [...prev, device],
//         );
//       }
//     });
//   };

//   const stopScan = () => {
//     bleManager.stopDeviceScan();
//     setIsScanning(false);
//   };

//   // useEffect(() => {
//   //   bleManager.startDeviceScan(null, null, (error, device) => {
//   //     console.log('*******');
//   //     if (error) {
//   //       console.log(error);
//   //       return;
//   //     }
//   //     if (device?.name) {
//   //       console.log(device.name);
//   //     }
//   //   });
//   // }, []);

//   return (
//     <View style={styles.container}>
//       <Text style={styles.statusText}>Adapter State: {btState}</Text>

//       {problemMessage ? (
//         <View style={styles.banner}>
//           <Text style={styles.bannerText}>{problemMessage}</Text>
//           <Pressable style={styles.secondaryBtn} onPress={openSystemSettings}>
//             <Text style={styles.btnText}>Open Settings</Text>
//           </Pressable>
//         </View>
//       ) : null}

//       <Pressable
//         style={[styles.primaryBtn, !isBluetoothOn && styles.disabledBtn]}
//         disabled={!isBluetoothOn}
//         onPress={isScanning ? stopScan : startScan}
//       >
//         <Text style={styles.btnText}>
//           {isScanning ? 'Stop Scan' : 'Scan for Devices'}
//         </Text>
//       </Pressable>

//       {devices.map(d => (
//         <Text key={d.id} style={styles.deviceRow}>
//           {d.name || 'Unnamed Device'} ({d.id})
//         </Text>
//       ))}
//     </View>
//   );
// };

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;

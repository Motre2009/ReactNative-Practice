import { StatusBar } from 'expo-status-bar';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context';
import FeedbackScreen from './src/FeedbackScreen';

export default function App() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <FeedbackScreen />
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}

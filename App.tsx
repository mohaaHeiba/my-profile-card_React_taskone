import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import ProfileCard from './components/ProfileCard';

export default function App() {
  return (
    <View style={styles.container}>
      <ProfileCard name="Mohamed Heiba" role="React Native Student" />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
});

import { View, StyleSheet } from 'react-native';

import { Usuario } from '@/components/User';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Usuario nome="Luiz" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
});

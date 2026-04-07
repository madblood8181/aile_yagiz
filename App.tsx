import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { GameProvider, useGameContext } from './src/context/GameContext';
import AppNavigator from './src/navigation/AppNavigator';

function AppContent() {
  const { isLoading } = useGameContext();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingIcon}>✨</Text>
        <Text style={styles.loadingTitle}>Aile Değerleri</Text>
        <ActivityIndicator color="#ff6b6b" size="large" style={{ marginTop: 20 }} />
        <Text style={styles.loadingText}>Yükleniyor...</Text>
      </View>
    );
  }

  return <AppNavigator />;
}

export default function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#fdfbfb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingIcon: { fontSize: 60, marginBottom: 10 },
  loadingTitle: { fontSize: 28, fontWeight: '900', color: '#ff6b6b' },
  loadingText: { marginTop: 10, color: '#8395a7', fontWeight: '700', fontSize: 16 },
});

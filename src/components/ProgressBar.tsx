import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ score }: { score: number }) {
    const maxScorePerLevel = 100;
    const level = Math.floor(score / maxScorePerLevel) + 1;
    const currentLevelProgress = score % maxScorePerLevel;
    const fillPercentage = Math.min(100, Math.max(0, (currentLevelProgress / maxScorePerLevel) * 100)) + '%';

    return (
        <View style={styles.container}>
            <View style={styles.textRow}>
                <Text style={styles.levelText}>⭐ Seviye {level}</Text>
                <Text style={styles.scoreText}>{currentLevelProgress} / {maxScorePerLevel} XP</Text>
            </View>
            <View style={styles.barBackground}>
                <View style={[styles.barFill, { width: fillPercentage as any }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginTop: 15, width: '100%', paddingHorizontal: 5 },
    textRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    levelText: { color: '#ff6b6b', fontWeight: '900', fontSize: 15 },
    scoreText: { color: '#576574', fontSize: 14, fontWeight: '800' },
    barBackground: {
        height: 16,
        backgroundColor: '#dfe6e9',
        borderRadius: 16,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        backgroundColor: '#1dd1a1', // Fun green
        borderRadius: 16,
    }
});

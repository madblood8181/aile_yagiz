import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../navigation/AppNavigator';
import { useGameContext } from '../context/GameContext';
import { VALUES } from '../data/values';

type BadgesScreenNavigationProp = BottomTabNavigationProp<TabParamList, 'BadgesTab'>;

interface Props {
    navigation: BadgesScreenNavigationProp;
}

export default function BadgesScreen({ navigation }: Props) {
    const { currentProfile } = useGameContext();
    const earnedBadges = currentProfile?.badges || [];

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Başarı Nişanları</Text>
                <Text style={styles.subtitle}>Görevleri tamamla, nişanları topla! Açılan nişanlar renklenir.</Text>

                <View style={styles.grid}>
                    {VALUES.map(val => {
                        const isEarned = earnedBadges.includes(val.key);
                        return (
                            <View key={val.key} style={[styles.badge, isEarned && styles.earned]}>
                                <View style={[styles.iconWrapper, isEarned && styles.earnedIconWrapper]}>
                                    <Text style={[styles.badgeIcon, !isEarned && { opacity: 0.3, filter: 'grayscale(1)' }]}>{val.icon}</Text>
                                </View>
                                <Text style={[styles.badgeName, isEarned ? { color: '#ff6b6b' } : { color: '#b2bec3' }]}>{val.key}</Text>
                            </View>
                        );
                    })}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fdfbfb' },
    scroll: { padding: 20, paddingBottom: 50 },
    title: { fontSize: 32, fontWeight: '900', color: '#feca57' },
    subtitle: { fontSize: 15, color: '#8395a7', marginBottom: 30, marginTop: 8, lineHeight: 22, fontWeight: '600' },

    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 15 },
    badge: {
        width: 105, height: 130,
        backgroundColor: '#ffffff',
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#f1f2f6',
        shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
    },
    earned: {
        backgroundColor: '#fff0f5',
        borderColor: '#ff6b6b',
    },
    iconWrapper: {
        backgroundColor: '#f5f6fa',
        width: 70, height: 70,
        borderRadius: 35,
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 8
    },
    earnedIconWrapper: {
        backgroundColor: '#ffffff',
        shadowColor: '#ff6b6b', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5, elevation: 4
    },
    badgeIcon: { fontSize: 35 },
    badgeName: { fontSize: 12, fontWeight: '900', textAlign: 'center', textTransform: 'uppercase' }
});

import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useGameContext } from '../context/GameContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { VALUES } from '../data/values';
import CustomButton from '../components/CustomButton';
import ValueCard from '../components/ValueCard';
import ProgressBar from '../components/ProgressBar';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'TopicDetail'> & { navigate: any };

interface Props {
    navigation: HomeScreenNavigationProp;
}

export default function HomeScreen({ navigation }: Props) {
    const { currentProfile } = useGameContext();

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.brandContainer}>
                        <Text style={styles.brandIcon}>✨</Text>
                        <Text style={styles.brand}>Aile Değerleri</Text>
                    </View>
                    <View style={styles.headerButtons}>
                        <CustomButton title="🧠 Hafıza" type="game" style={styles.btn} onPress={() => navigation.navigate('MemoryGame')} />
                    </View>
                </View>

                {/* Fun Stats Bar */}
                <View style={styles.statsBar}>
                    <View style={styles.statGroup}>
                        <View style={[styles.statItem, { alignItems: 'flex-start' }]}>
                            <Text style={styles.statLbl}>AKTİF KAHRAMAN</Text>
                            <Text style={styles.statVal}>{currentProfile ? `${currentProfile.icon} ${currentProfile.name}` : '👤 Seçilmedi'}</Text>
                        </View>
                        <View style={[styles.statItem, { alignItems: 'flex-end' }]}>
                            <Text style={styles.statLbl}>ROZETLER</Text>
                            <Text style={[styles.statVal, { color: '#ff9f43' }]}>🏅 {currentProfile?.badges?.length || 0}/15</Text>
                        </View>
                    </View>

                    <ProgressBar score={currentProfile?.score || 0} />
                </View>

                <View style={styles.centralText}>
                    <Text style={styles.title}>Hazine Sandığı</Text>
                    <Text style={styles.subtitle}>İstediğin bir karta tıkla ve serüvene katıl!</Text>
                </View>

                {/* Grid */}
                <View style={styles.grid}>
                    {VALUES.map((val) => (
                        <ValueCard
                            key={val.key}
                            icon={val.icon}
                            title={val.key}
                            locked={false}
                            onPress={() => navigation.navigate('TopicDetail', { themeKey: val.key })}
                        />
                    ))}
                </View>

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fdfbfb' },
    scroll: { padding: 20, paddingBottom: 60 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
        marginTop: Platform.OS === 'android' ? 20 : 0,
        flexWrap: 'wrap',
    },
    brandContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
    },
    brandIcon: { fontSize: 22, marginRight: 6 },
    brand: {
        fontSize: 20,
        fontWeight: '900',
        color: '#ff6b6b',
    },
    headerButtons: { flexDirection: 'row', marginTop: Platform.OS === 'web' ? 0 : 10 },
    btn: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20 },
    statsBar: {
        marginBottom: 30,
        backgroundColor: '#ffffff',
        borderRadius: 30,
        padding: 25,
        shadowColor: '#c8d6e5',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 8,
        borderWidth: 2,
        borderColor: '#f1f2f6'
    },
    statGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statItem: { flex: 1 },
    statVal: { fontSize: 20, fontWeight: '900', color: '#2d3436', marginTop: 5 },
    statLbl: { fontSize: 12, color: '#8395a7', fontWeight: '800', letterSpacing: 0.5 },
    centralText: { alignItems: 'center', marginBottom: 20 },
    title: { fontSize: 28, fontWeight: '900', color: '#2d3436', marginBottom: 5 },
    subtitle: { fontSize: 16, color: '#576574', textAlign: 'center', paddingHorizontal: 10 },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 15
    }
});

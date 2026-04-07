import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { VALUES } from '../data/values';
import { useGameContext } from '../context/GameContext';
import CustomButton from '../components/CustomButton';

type Props = NativeStackScreenProps<RootStackParamList, 'TopicDetail'>;

export default function TopicDetailScreen({ route, navigation }: Props) {
    const { themeKey } = route.params;
    const { addScore, addBadge } = useGameContext();
    const [section, setSection] = useState<'menu' | 'learn' | 'tasks'>('menu');

    const valueData = VALUES.find(v => v.key === themeKey);
    if (!valueData) return <Text style={{ color: '#2d3436' }}>Veri bulunamadı.</Text>;

    const handleLearned = () => {
        addScore(20);
        setSection('menu');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                <CustomButton title="⬅ Geri" type="ghost" onPress={() => navigation.goBack()} style={styles.backBtn} />

                <View style={styles.header}>
                    <View style={styles.iconWrapper}>
                        <Text style={styles.icon}>{valueData.icon}</Text>
                    </View>
                    <Text style={styles.title}>{valueData.key}</Text>
                    <Text style={styles.desc}>"{valueData.quote}"</Text>
                </View>

                {section === 'menu' && (
                    <View style={styles.menu}>
                        <Text style={styles.menuTitle}>MACERA SEÇİMİ 🚀</Text>

                        <TouchableOpacity style={[styles.optBtn, { borderColor: '#feca57', backgroundColor: '#fffcf2' }]} activeOpacity={0.8} onPress={() => setSection('learn')}>
                            <Text style={styles.optIcon}>📺</Text>
                            <View>
                                <Text style={styles.optTitle}>Hikayeyi Öğren</Text>
                                <Text style={styles.optSub}>Eğlenceli videoyu izle</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.optBtn, { borderColor: '#1dd1a1', backgroundColor: '#f0fdf9' }]} activeOpacity={0.8} onPress={() => navigation.navigate('ScenarioGame', { themeKey })}>
                            <Text style={styles.optIcon}>📝</Text>
                            <View>
                                <Text style={styles.optTitle}>Testtixs Macerası</Text>
                                <Text style={styles.optSub}>Eğlenceli testi çöz (+Puan)</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.optBtn, { borderColor: '#48dbfb', backgroundColor: '#f0fbfd' }]} activeOpacity={0.8} onPress={() => navigation.navigate('BalloonGame', { themeKey })}>
                            <Text style={styles.optIcon}>🎈</Text>
                            <View>
                                <Text style={styles.optTitle}>Balon Avcısı</Text>
                                <Text style={styles.optSub}>Kavramları zıplayarak yakala</Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.optBtn, { borderColor: '#ff9ff3', backgroundColor: '#fff4fd' }]} activeOpacity={0.8} onPress={() => setSection('tasks')}>
                            <Text style={styles.optIcon}>🌟</Text>
                            <View>
                                <Text style={styles.optTitle}>Günlük Eğlence</Text>
                                <Text style={styles.optSub}>Kendini gerçek hayatta dene</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                )}

                {section === 'learn' && (
                    <View style={styles.subSection}>
                        <CustomButton title="⬅ Menüye Dön" type="ghost" onPress={() => setSection('menu')} style={{ marginBottom: 20 }} />
                        <Text style={styles.subHeader}>Öğrenme Zamanı</Text>
                        <View style={styles.videoBox}>
                            <Text style={{ color: '#8395a7', fontWeight: 'bold' }}>🎥 Video Oynatıcı Alanı</Text>
                        </View>
                        <View style={styles.quoteBox}>
                            <Text style={styles.quoteText}>{valueData.quote}</Text>
                        </View>
                        <CustomButton title="🌟 İzledim ve Öğrendim (+20 Puan)" type="primary" onPress={handleLearned} style={{ marginTop: 20 }} />
                    </View>
                )}

                {section === 'tasks' && (
                    <View style={styles.subSection}>
                        <CustomButton title="⬅ Menüye Dön" type="ghost" onPress={() => setSection('menu')} style={{ marginBottom: 20 }} />
                        <Text style={styles.subHeader}>Bugünün Eğlenceli Görevleri</Text>

                        {(['easy', 'medium', 'hard'] as const).map((level, idx) => {
                            const bgColors = ['#e8fbf6', '#fffcf2', '#fff0f5'];
                            const borderColors = ['#1dd1a1', '#feca57', '#ff6b6b'];
                            return (
                                <View key={level} style={[styles.taskCard, { backgroundColor: bgColors[idx], borderColor: borderColors[idx] }]}>
                                    <Text style={[styles.taskLevel, { color: borderColors[idx] }]}>{level.toUpperCase()} GÖREV</Text>
                                    <Text style={styles.taskText}>{valueData.tasks[level]}</Text>
                                    <CustomButton
                                        title="✅ Tamamladım"
                                        type="primary"
                                        style={{ marginTop: 15, backgroundColor: borderColors[idx], borderWidth: 0 }}
                                        onPress={() => addScore(level === 'easy' ? 5 : level === 'medium' ? 10 : 20)}
                                    />
                                </View>
                            )
                        })}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fdfbfb' },
    scroll: { padding: 20, paddingBottom: 50 },
    backBtn: { alignSelf: 'flex-start', marginBottom: 20 },

    header: { alignItems: 'center', marginBottom: 30 },
    iconWrapper: {
        backgroundColor: '#fff',
        padding: 25,
        borderRadius: 60,
        marginBottom: 15,
        borderWidth: 3, borderColor: '#f1f2f6',
        shadowColor: '#ff9f43', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4
    },
    icon: { fontSize: 60 },
    title: { fontSize: 34, fontWeight: '900', color: '#ff6b6b' },
    desc: { fontSize: 16, color: '#576574', fontStyle: 'italic', marginTop: 10, textAlign: 'center', fontWeight: 'bold' },

    menu: { marginTop: 10 },
    menuTitle: { textAlign: 'center', color: '#8395a7', fontSize: 14, fontWeight: '900', marginBottom: 15 },

    optBtn: {
        flexDirection: 'row', alignItems: 'center', padding: 20,
        borderRadius: 24, marginBottom: 15,
        borderWidth: 2,
        shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
    },
    optIcon: { fontSize: 40, marginRight: 20 },
    optTitle: { fontWeight: '900', fontSize: 20, color: '#2d3436' },
    optSub: { fontSize: 14, color: '#576574', marginTop: 3, fontWeight: '600' },

    subSection: { paddingVertical: 10 },
    subHeader: { fontSize: 26, fontWeight: '900', color: '#2d3436', marginBottom: 15 },

    videoBox: { height: 220, backgroundColor: '#f1f2f6', borderRadius: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#dfe6e9' },
    quoteBox: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginTop: 15, borderLeftWidth: 5, borderLeftColor: '#feca57', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2 },
    quoteText: { fontStyle: 'italic', fontSize: 16, color: '#576574', fontWeight: 'bold' },

    taskCard: { padding: 20, borderRadius: 24, marginBottom: 15, borderWidth: 2 },
    taskLevel: { fontWeight: '900', marginBottom: 8, fontSize: 14 },
    taskText: { fontSize: 18, color: '#2d3436', fontWeight: 'bold', lineHeight: 26 }
});

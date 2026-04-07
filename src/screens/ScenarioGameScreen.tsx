import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { SCENARIOS_DB } from '../data/scenarios';
import { useGameContext } from '../context/GameContext';
import CustomButton from '../components/CustomButton';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'ScenarioGame'>;

export default function ScenarioGameScreen({ route, navigation }: Props) {
    const { themeKey } = route.params;
    const { addScore, addBadge } = useGameContext();

    const questions = SCENARIOS_DB.filter(q => q.topic === themeKey);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    if (questions.length === 0) {
        return (
            <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={styles.gradientContainer}>
                <SafeAreaView style={[styles.container, { justifyContent: 'center' }]}>
                    <Text style={{ color: '#fff', textAlign: 'center', marginBottom: 20 }}>Bu konu için soru bulunamadı.</Text>
                    <CustomButton title="Çıkış" type="ghost" onPress={() => navigation.goBack()} />
                </SafeAreaView>
            </LinearGradient>
        );
    }

    const question = questions[currentIndex];

    const handleSelect = (index: number, score: number, isCorrect: boolean) => {
        setSelectedOption(index);
        if (score > 0) addScore(score);

        setTimeout(() => {
            setSelectedOption(null);
            if (currentIndex < questions.length - 1) {
                setCurrentIndex(currentIndex + 1);
            } else {
                addBadge(themeKey);
                navigation.goBack();
            }
        }, 1500);
    };

    return (
        <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={styles.gradientContainer}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                    <Text style={styles.progress}>Macerada İlerleme: {currentIndex + 1} / {questions.length}</Text>

                    <View style={styles.card}>
                        <View style={styles.iconWrapper}>
                            <Text style={styles.icon}>{question.icon}</Text>
                        </View>
                        <Text style={styles.questionText}>{question.text}</Text>

                        <View style={styles.options}>
                            {question.options.map((opt, idx) => {
                                const isSelected = selectedOption === idx;
                                let optStyle: any[] = [styles.optionBtn];
                                let textStyle: any[] = [styles.optText];

                                if (selectedOption !== null) {
                                    if (isSelected && opt.correct) {
                                        optStyle.push(styles.correctBg);
                                    }
                                    if (isSelected && !opt.correct) {
                                        optStyle.push(styles.wrongBg);
                                    }
                                    if (!isSelected && opt.correct) {
                                        optStyle.push(styles.correctBg); // reveal right answer
                                    }
                                }

                                return (
                                    <TouchableOpacity
                                        key={idx}
                                        style={optStyle}
                                        activeOpacity={0.8}
                                        disabled={selectedOption !== null}
                                        onPress={() => handleSelect(idx, opt.score, opt.correct)}
                                    >
                                        <Text style={textStyle}>{opt.text}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>

                    <CustomButton title="Erken Çıkış" type="danger" style={{ marginTop: 30 }} onPress={() => navigation.goBack()} />
                </ScrollView>
            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradientContainer: { flex: 1 },
    safeArea: { flex: 1 },
    scroll: { padding: 20, paddingBottom: 50 },
    container: { flex: 1, padding: 20, alignItems: 'center' },

    progress: { textAlign: 'center', marginBottom: 20, color: '#00d2d3', fontWeight: '800', letterSpacing: 1, fontSize: 13 },

    card: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 25,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    iconWrapper: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        padding: 20,
        borderRadius: 50,
        marginBottom: 20,
    },
    icon: { fontSize: 50 },
    questionText: { fontSize: 20, textAlign: 'center', marginBottom: 30, fontWeight: '800', color: '#fff', lineHeight: 28 },

    options: { width: '100%', gap: 12 },
    optionBtn: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        padding: 18,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)'
    },
    optText: { color: '#dfe6e9', fontSize: 15, fontWeight: '600', lineHeight: 22 },

    correctBg: { backgroundColor: 'rgba(0, 184, 148, 0.9)', borderColor: '#00b894' },
    wrongBg: { backgroundColor: 'rgba(214, 48, 49, 0.9)', borderColor: '#d63031' },
});

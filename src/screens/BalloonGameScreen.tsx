import React, { useState } from 'react';
import { Text, StyleSheet, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { LinearGradient } from 'expo-linear-gradient';
import CustomButton from '../components/CustomButton';

type Props = NativeStackScreenProps<RootStackParamList, 'BalloonGame'>;

export default function BalloonGameScreen({ navigation }: Props) {
    const [score, setScore] = useState(0);

    return (
        <LinearGradient colors={['#1a2a6c', '#b21f1f', '#fdbb2d']} style={styles.gradientContainer}>
            <SafeAreaView style={styles.safeArea}>

                <Text style={styles.title}>Balon Avcısı (Demo)</Text>
                <Text style={styles.score}>Puan: {score}</Text>

                {/* Pseudo Animated Balloons (Static for layout purpose) */}
                <TouchableOpacity style={[styles.balloon, { top: '30%', backgroundColor: '#00b894' }]} activeOpacity={0.7} onPress={() => setScore(s => s + 10)}>
                    <Text style={styles.balloonText}>Doğruluk (+10)</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.balloon, { top: '50%', backgroundColor: '#d63031' }]} activeOpacity={0.7} onPress={() => setScore(s => s - 5)}>
                    <Text style={styles.balloonText}>Yalan (-5)</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.balloon, { top: '70%', backgroundColor: '#0984e3' }]} activeOpacity={0.7} onPress={() => setScore(s => s + 10)}>
                    <Text style={styles.balloonText}>Sevgi (+10)</Text>
                </TouchableOpacity>

                <CustomButton title="Çıkış Yap" type="danger" style={styles.exitBtn} onPress={() => navigation.goBack()} />

            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradientContainer: { flex: 1 },
    safeArea: { flex: 1, alignItems: 'center' },

    title: { fontSize: 28, fontWeight: '900', marginTop: 40, color: '#fff', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 },
    score: { fontSize: 22, color: '#f1c40f', marginBottom: 20, fontWeight: '800' },

    balloon: {
        paddingVertical: 18,
        paddingHorizontal: 25,
        borderRadius: 30,
        position: 'absolute',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 8,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.4)'
    },
    balloonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

    exitBtn: {
        position: 'absolute',
        bottom: 50,
        width: 200,
    }
});

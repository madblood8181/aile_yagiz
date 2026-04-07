import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import CustomButton from '../components/CustomButton';
import { LinearGradient } from 'expo-linear-gradient';

type Props = NativeStackScreenProps<RootStackParamList, 'MemoryGame'>;

const EMOJIS = ['❤️', '🤝', '🤲', '✨', '🙌', '⚖️', '🏡', '🕊️'];
const INITIAL_CARDS = [...EMOJIS, ...EMOJIS].sort(() => Math.random() - 0.5);

export default function MemoryGameScreen({ navigation }: Props) {
    const [cards] = useState<string[]>(INITIAL_CARDS);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matched, setMatched] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);

    useEffect(() => {
        if (flipped.length === 2) {
            const [first, second] = flipped;
            if (cards[first] === cards[second]) {
                setMatched([...matched, first, second]);
            }
            setTimeout(() => setFlipped([]), 800);
            setMoves(moves + 1);
        }
    }, [flipped]);

    const handlePress = (index: number) => {
        if (flipped.length < 2 && !flipped.includes(index) && !matched.includes(index)) {
            setFlipped([...flipped, index]);
        }
    };

    return (
        <LinearGradient colors={['#0f2027', '#203a43', '#2c5364']} style={styles.gradientContainer}>
            <SafeAreaView style={styles.safeArea}>

                <Text style={styles.title}>Büyük Hafıza Oyunu</Text>
                <Text style={styles.moves}>Yapılan Hamle: {moves}</Text>

                <View style={styles.grid}>
                    {cards.map((card, index) => {
                        const isFlipped = flipped.includes(index) || matched.includes(index);
                        const isMatched = matched.includes(index);
                        return (
                            <TouchableOpacity
                                key={index}
                                activeOpacity={0.8}
                                style={[styles.card, isFlipped && styles.cardFlipped, isMatched && styles.cardMatched]}
                                onPress={() => handlePress(index)}
                                disabled={isFlipped}
                            >
                                <Text style={styles.cardText}>{isFlipped ? card : '❓'}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                <CustomButton title="Oyundan Çık" type="ghost" onPress={() => navigation.goBack()} style={styles.exitBtn} />

            </SafeAreaView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    gradientContainer: { flex: 1 },
    safeArea: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },

    title: { fontSize: 28, fontWeight: '900', color: '#fff', marginBottom: 5 },
    moves: { fontSize: 16, color: '#00d2d3', fontWeight: '800', marginBottom: 40, letterSpacing: 1 },

    grid: { flexDirection: 'row', flexWrap: 'wrap', width: '100%', maxWidth: 350, gap: 12, justifyContent: 'center' },

    card: {
        width: 70, height: 70,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    cardFlipped: {
        backgroundColor: '#fff',
        borderColor: '#00cec9',
        transform: [{ scale: 1.05 }],
    },
    cardMatched: {
        backgroundColor: '#00b894',
        borderColor: '#00b894',
        transform: [{ scale: 0.95 }],
        opacity: 0.8
    },
    cardText: { fontSize: 32 },

    exitBtn: { marginTop: 50, width: 200 }
});

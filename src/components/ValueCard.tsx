import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

interface Props {
    icon: string;
    title: string;
    locked?: boolean;
    onPress: () => void;
}

export default function ValueCard({ icon, title, locked, onPress }: Props) {
    return (
        <TouchableOpacity
            style={[styles.card, locked && styles.locked]}
            onPress={onPress}
            disabled={locked}
            activeOpacity={0.7}
        >
            <View style={styles.iconCircle}>
                <Text style={[styles.icon, locked && { opacity: 0.5 }]}>{icon}</Text>
            </View>
            <Text style={[styles.title, locked && { color: '#b2bec3' }]}>{title}</Text>
            {locked && <Text style={styles.lockIcon}>🔒</Text>}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '45%',
        minWidth: 140,
        maxWidth: 160,
        marginVertical: 8,
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#ffebed',
        shadowColor: '#ff9f43',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 5,
        minHeight: 160,
    },
    locked: {
        backgroundColor: '#f5f6fa',
        borderColor: '#dcdde1',
        shadowOpacity: 0,
        elevation: 0,
    },
    iconCircle: {
        backgroundColor: '#fff0f5', // very light pink
        width: 70,
        height: 70,
        borderRadius: 35,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    icon: {
        fontSize: 40,
    },
    title: {
        fontSize: 16,
        fontWeight: '900',
        color: '#2d3436',
        textAlign: 'center',
    },
    lockIcon: {
        position: 'absolute',
        top: 15,
        right: 15,
        fontSize: 16,
    }
});

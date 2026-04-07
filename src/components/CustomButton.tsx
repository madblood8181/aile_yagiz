import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

interface Props {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
    type?: 'primary' | 'ghost' | 'danger' | 'game' | 'scenario';
}

export default function CustomButton({ title, onPress, style, type = 'primary' }: Props) {
    let bgColor = '#ff6b6b'; // Playful red/pink
    let textColor = '#ffffff';
    let borderWidth = 0;
    let borderColor = 'transparent';

    if (type === 'ghost') {
        bgColor = '#ffffff';
        textColor = '#ff6b6b';
        borderWidth = 2;
        borderColor = '#ff6b6b';
    } else if (type === 'game') {
        bgColor = '#feca57'; // Playful orange
    } else if (type === 'scenario') {
        bgColor = '#1dd1a1'; // Playful green
    } else if (type === 'danger') {
        bgColor = '#ee5253';
    }

    return (
        <TouchableOpacity
            style={[
                styles.button,
                { backgroundColor: bgColor, borderWidth, borderColor },
                style
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Text style={[styles.text, { color: textColor }]}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 22,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    text: {
        fontWeight: '900',
        fontSize: 16,
        letterSpacing: 0.5,
    }
});

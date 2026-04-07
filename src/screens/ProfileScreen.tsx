import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { TabParamList } from '../navigation/AppNavigator';
import { useGameContext } from '../context/GameContext';
import CustomButton from '../components/CustomButton';

type ProfileScreenNavigationProp = BottomTabNavigationProp<TabParamList, 'ProfileTab'>;

interface Props {
    navigation: ProfileScreenNavigationProp;
}

const ICONS = ['🦊', '🐶', '🦄', '🦖', '🚀', '🐙', '🐸', '🐨'];

export default function ProfileScreen({ navigation }: Props) {
    const { profiles, currentProfileId, setCurrentProfile, addProfile } = useGameContext();
    const [name, setName] = useState('');
    const [age, setAge] = useState('6-8');
    const [icon, setIcon] = useState(ICONS[0]);

    const handleCreate = () => {
        if (!name.trim()) return;
        addProfile({ name, age, icon, score: 0, badges: [] });
        setName('');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

                <Text style={styles.title}>Kahraman Seçimi</Text>

                <Text style={styles.subtitle}>Oynayan Kahramanlar:</Text>
                {profiles.length === 0 && <Text style={styles.noProfileText}>Henüz bir kahraman yok. Aşağıdan oluştur!</Text>}

                {profiles.map(p => (
                    <TouchableOpacity
                        key={p.id}
                        activeOpacity={0.8}
                        style={[styles.profileItem, p.id === currentProfileId && styles.activeProfile]}
                        onPress={() => setCurrentProfile(p.id)}
                    >
                        <View style={styles.profileIconWrapper}>
                            <Text style={styles.profileIcon}>{p.icon}</Text>
                        </View>
                        <View>
                            <Text style={styles.profileName}>{p.name}</Text>
                            <Text style={styles.profileAge}>{p.age} Yaş</Text>
                        </View>
                        {p.id === currentProfileId && <Text style={styles.activeCheck}>⭐</Text>}
                    </TouchableOpacity>
                ))}

                <View style={styles.divider} />

                <Text style={[styles.title, { marginTop: 10, fontSize: 24, color: '#feca57' }]}>Yeni Kahraman</Text>

                <Text style={styles.label}>Avatarını Seç:</Text>
                <View style={styles.iconGrid}>
                    {ICONS.map(ic => (
                        <TouchableOpacity key={ic} onPress={() => setIcon(ic)} style={[styles.iconBox, icon === ic && styles.activeIconBox]}>
                            <Text style={{ fontSize: 35 }}>{ic}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Özel Adın Ne?</Text>
                <TextInput
                    style={styles.input}
                    placeholder="İsmini yaz..."
                    placeholderTextColor="#b2bec3"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>Kaç Yaşındasın?</Text>
                <View style={styles.ageSelector}>
                    {['6-8', '9-12', '13-17'].map(a => (
                        <TouchableOpacity
                            key={a}
                            onPress={() => setAge(a)}
                            activeOpacity={0.8}
                            style={[styles.ageBtn, age === a && styles.activeAge]}
                        >
                            <Text style={[styles.ageText, age === a && { color: '#fff', fontWeight: '900' }]}>{a} Yaş</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <CustomButton title="✨ Kahramanı Oluştur" onPress={handleCreate} style={{ marginTop: 10 }} />

            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: '#fdfbfb' },
    scroll: { padding: 20, paddingBottom: 50 },
    title: { fontSize: 32, fontWeight: '900', marginBottom: 15, color: '#ff6b6b' },
    subtitle: { fontSize: 16, color: '#576574', marginBottom: 15, fontWeight: '800' },
    label: { fontSize: 15, color: '#8395a7', marginBottom: 10, fontWeight: '800', marginTop: 15 },
    noProfileText: { color: '#b2bec3', fontStyle: 'italic', marginBottom: 20, fontWeight: '500' },

    profileItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 20,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#f1f2f6',
        shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 5, elevation: 2
    },
    activeProfile: {
        borderColor: '#1dd1a1',
        backgroundColor: '#e8fbf6',
    },
    profileIconWrapper: { backgroundColor: '#f1f2f6', borderRadius: 40, padding: 10, marginRight: 15 },
    profileIcon: { fontSize: 35 },
    profileName: { fontSize: 20, fontWeight: '900', color: '#2d3436' },
    profileAge: { fontSize: 13, color: '#8395a7', marginTop: 2, fontWeight: '800' },
    activeCheck: { marginLeft: 'auto', fontSize: 24 },

    divider: { height: 2, backgroundColor: '#f1f2f6', marginVertical: 30 },

    input: {
        borderWidth: 2, borderColor: '#f1f2f6', borderRadius: 16,
        padding: 18, fontSize: 18, backgroundColor: '#fff', color: '#2d3436',
        marginBottom: 10, fontWeight: 'bold'
    },

    iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 10 },
    iconBox: {
        padding: 12,
        borderWidth: 3,
        borderColor: 'transparent',
        borderRadius: 50,
        backgroundColor: '#ffffff',
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 3, elevation: 1
    },
    activeIconBox: {
        borderColor: '#ff9f43',
        backgroundColor: '#fff7e6'
    },

    ageSelector: { flexDirection: 'row', gap: 10, marginBottom: 30 },
    ageBtn: {
        flex: 1, padding: 15, borderRadius: 16,
        borderWidth: 2, borderColor: '#f1f2f6',
        alignItems: 'center',
        backgroundColor: '#ffffff'
    },
    activeAge: {
        backgroundColor: '#1dd1a1',
        borderColor: '#1dd1a1'
    },
    ageText: { color: '#8395a7', fontSize: 16, fontWeight: '800' },
});

import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Profile = {
    id: string;
    name: string;
    age: string;
    icon: string;
    score: number;
    badges: string[];
};

type GameContextType = {
    profiles: Profile[];
    currentProfileId: string | null;
    addProfile: (profile: Omit<Profile, 'id'>) => void;
    setCurrentProfile: (id: string) => void;
    addScore: (points: number) => void;
    addBadge: (badge: string) => void;
    currentProfile: Profile | null;
    isLoading: boolean;
};

const STORAGE_KEYS = {
    profiles: '@aile_degerleri_profiles',
    currentProfileId: '@aile_degerleri_current_profile',
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider = ({ children }: { children: ReactNode }) => {
    const [profiles, setProfiles] = useState<Profile[]>([]);
    const [currentProfileId, setCurrentProfileId] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load persisted data on app start
    useEffect(() => {
        const loadData = async () => {
            try {
                const [savedProfiles, savedCurrentId] = await Promise.all([
                    AsyncStorage.getItem(STORAGE_KEYS.profiles),
                    AsyncStorage.getItem(STORAGE_KEYS.currentProfileId),
                ]);
                if (savedProfiles) setProfiles(JSON.parse(savedProfiles));
                if (savedCurrentId) setCurrentProfileId(savedCurrentId);
            } catch (e) {
                console.error('Veri yüklenirken hata:', e);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    // Save profiles whenever they change
    useEffect(() => {
        if (!isLoading) {
            AsyncStorage.setItem(STORAGE_KEYS.profiles, JSON.stringify(profiles)).catch(console.error);
        }
    }, [profiles, isLoading]);

    // Save currentProfileId whenever it changes
    useEffect(() => {
        if (!isLoading && currentProfileId !== null) {
            AsyncStorage.setItem(STORAGE_KEYS.currentProfileId, currentProfileId).catch(console.error);
        }
    }, [currentProfileId, isLoading]);

    const addProfile = (profileData: Omit<Profile, 'id'>) => {
        const newProfile: Profile = { ...profileData, id: Date.now().toString() };
        setProfiles(prev => [...prev, newProfile]);
        setCurrentProfileId(newProfile.id);
    };

    const setCurrentProfile = (id: string) => setCurrentProfileId(id);

    const addScore = (points: number) => {
        setProfiles(prev =>
            prev.map(p =>
                p.id === currentProfileId ? { ...p, score: (p.score || 0) + points } : p
            )
        );
    };

    const addBadge = (badge: string) => {
        setProfiles(prev =>
            prev.map(p =>
                p.id === currentProfileId && !p.badges.includes(badge)
                    ? { ...p, badges: [...p.badges, badge] }
                    : p
            )
        );
    };

    const currentProfile = profiles.find(p => p.id === currentProfileId) || null;

    return (
        <GameContext.Provider
            value={{
                profiles,
                currentProfileId,
                addProfile,
                setCurrentProfile,
                addScore,
                addBadge,
                currentProfile,
                isLoading,
            }}
        >
            {children}
        </GameContext.Provider>
    );
};

export const useGameContext = () => {
    const context = useContext(GameContext);
    if (!context) throw new Error('useGameContext must be used within GameProvider');
    return context;
};

import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BadgesScreen from '../screens/BadgesScreen';
import TopicDetailScreen from '../screens/TopicDetailScreen';
import MemoryGameScreen from '../screens/MemoryGameScreen';
import BalloonGameScreen from '../screens/BalloonGameScreen';
import ScenarioGameScreen from '../screens/ScenarioGameScreen';

export type TabParamList = {
    HomeTab: undefined;
    BadgesTab: undefined;
    ProfileTab: undefined;
};

export type RootStackParamList = {
    MainTabs: undefined;
    TopicDetail: { themeKey: string };
    MemoryGame: undefined;
    BalloonGame: { themeKey: string };
    ScenarioGame: { themeKey: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopWidth: 2,
                    borderTopColor: '#f1f2f6',
                    elevation: 20,
                    shadowOpacity: 0.1,
                    height: 70,
                    paddingBottom: 12,
                    paddingTop: 10
                },
                tabBarActiveTintColor: '#ff6b6b',
                tabBarInactiveTintColor: '#b2bec3',
                tabBarLabelStyle: { fontWeight: '900', fontSize: 11 }
            }}
        >
            <Tab.Screen
                name="HomeTab"
                component={HomeScreen}
                options={{ tabBarLabel: 'Ana Sayfa', tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>🏡</Text> }}
            />
            <Tab.Screen
                name="BadgesTab"
                component={BadgesScreen}
                options={{ tabBarLabel: 'Rozetler', tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>🏅</Text> }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{ tabBarLabel: 'Profil', tabBarIcon: ({ focused }) => <Text style={{ fontSize: 24, opacity: focused ? 1 : 0.5 }}>👾</Text> }}
            />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="MainTabs" component={TabNavigator} />
                <Stack.Screen name="TopicDetail" component={TopicDetailScreen} />
                <Stack.Screen name="MemoryGame" component={MemoryGameScreen} />
                <Stack.Screen name="BalloonGame" component={BalloonGameScreen} />
                <Stack.Screen name="ScenarioGame" component={ScenarioGameScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

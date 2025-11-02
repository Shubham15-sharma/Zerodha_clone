import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {MaterialCommunityIcons} from '@expo/vector-icons';

// Screens
import WatchlistScreen from './src/screens/WatchlistScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import PortfolioScreen from './src/screens/PortfolioScreen';
import BidsScreen from './src/screens/BidsScreen';
import ZCE799Screen from './src/screens/ZCE799Screen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#3b82f6',
            tabBarInactiveTintColor: '#6b7280',
            tabBarStyle: {
              backgroundColor: '#ffffff',
              borderTopColor: '#e5e7eb',
              borderTopWidth: 1,
              paddingBottom: 8,
              paddingTop: 8,
              height: 65,
            },
          }}>
          <Tab.Screen
            name="Watchlist"
            component={WatchlistScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <MaterialCommunityIcons name="bookmark-outline" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Orders"
            component={OrdersScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <MaterialCommunityIcons name="file-document-outline" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Portfolio"
            component={PortfolioScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <MaterialCommunityIcons name="briefcase-outline" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="Bids"
            component={BidsScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <MaterialCommunityIcons name="pencil-outline" size={size} color={color} />
              ),
            }}
          />
          <Tab.Screen
            name="ZCE799"
            component={ZCE799Screen}
            options={{
              tabBarIcon: ({color, size}) => (
                <MaterialCommunityIcons name="account-outline" size={size} color={color} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '@types';
import { ReelsScreen, StartFromHereScreen } from '@screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="StartFromHere"
      screenOptions={{ headerShown: false }}
    >
      {/* <Stack.Screen name="Reels" component={ReelsScreen} /> */}
      <Stack.Screen name="StartFromHere" component={StartFromHereScreen} />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;

import React from 'react';
import {SafeAreaView, Text, View} from 'react-native';

function App(): React.JSX.Element {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-3xl font-bold text-gray-900">
          Hello NativeWind!
        </Text>
        <Text style={{color: 'blue', fontSize: 22}} className="mt-4 text-lg text-gray-500 text-center" >
          NativeWind is ready. Start editing App.tsx to learn Tailwind CSS in
          React Native.
        </Text>
      </View>
    </SafeAreaView>
  );
}

export default App;

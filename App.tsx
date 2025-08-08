import { NavigationContainer } from '@react-navigation/native'
import React from 'react'
import { Text, View } from 'react-native'
import { StackNavigator } from './src/Navigator/Stack.Navigator'


const App = () => {
  return (
   <NavigationContainer>
 <StackNavigator/>
 </NavigationContainer>
 
  )
}

export default App;
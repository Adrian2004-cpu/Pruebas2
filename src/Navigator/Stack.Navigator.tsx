import { createStackNavigator } from '@react-navigation/stack';

import { PRIMARY_COLOR } from '../comm/constants';
import { Screeen2 } from '../Screen/Screen2';
import { Screeen3 } from '../Screen/Screen3';
import { Screeen4 } from '../Screen/Screeen4';
import { Screeen5 } from '../Screen/Screeen5';
import { Screeen1 } from '../Screen/Screeen1';


const Stack = createStackNavigator();

export const StackNavigator =()=>{


  return (
    <Stack.Navigator
    screenOptions={{
        cardStyle:{
            backgroundColor: PRIMARY_COLOR
        }
    }}>
        
      <Stack.Screen name="Screeen1" options={{headerShown:false}} component={Screeen1} />
      <Stack.Screen name="Screen2" options={{headerShown:false}} component={Screeen2} />
      <Stack.Screen name="Screen3" options={{headerShown:false}} component={Screeen3} />
      <Stack.Screen name="Screen4" options={{headerShown:false}} component={Screeen4} />
      <Stack.Screen name="Screen5" options={{headerShown:false}} component={Screeen5} />
    
    </Stack.Navigator>
  );
}

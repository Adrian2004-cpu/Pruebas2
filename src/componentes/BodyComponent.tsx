import React, { ReactNode } from 'react'
import { Text, View, StyleSheet, useWindowDimensions } from 'react-native';
import { SECONDARY_COLOR } from '../comm/constants';


interface Props{
    children: ReactNode;
}
export const BodyComponent = ({children}:Props) => {
   
  const {height}  = useWindowDimensions();
  return (
  <View style={{...styles.container,
    height :height * 0.88
  }}>
    {children} 
  </View>
  )
}

const  styles = StyleSheet.create({
container:{
    backgroundColor:SECONDARY_COLOR,
    borderTopLeftRadius:30,
    borderTopRightRadius:30,
    paddingHorizontal: 40,
    paddingTop:30
   
}

});


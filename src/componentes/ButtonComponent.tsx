import React from 'react'
import { StyleSheet, Text, TouchableOpacity } from 'react-native'


interface Props{

textbutton:string,
handlelogin: () => void;

}

export const ButtonComponenet = ({textbutton,handlelogin}:Props) => {
  return (
   <TouchableOpacity style ={styles.button} 
   onPress={handlelogin}>
    <Text style ={styles.buttontext}> {textbutton}</Text>
   </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
button:{
    borderStartColor:'red',
    paddingVertical:15,
    borderRadius:10,

},
title:{
    

},

buttontext:{
    color: 'red',
    fontSize:14,
    fontWeight:'bold',
    textAlign:'center'
}
})



import React from 'react';
import { StyleSheet, Text, useWindowDimensions } from 'react-native';
import { SECONDARY_COLOR } from '../comm/constants';



 
interface Props{
   title:string;
     
}

export const TitleComponent = ({title}:Props) => {
    const {height} = useWindowDimensions ();
   
  return (
    <Text style={{
        ...style.title,
    height:height * 0.13
    }}>{title}</Text>
  )
}






const style =StyleSheet.create({
    title :{

        color: SECONDARY_COLOR,
        fontSize:25,
        fontWeight:'bold',
        paddingHorizontal:38,
        paddingVertical:40
    }
})

const styles=StyleSheet.create({
    Contrasenia :{

        color: SECONDARY_COLOR,
        fontSize:25,
        fontWeight:'bold',
        paddingHorizontal:38,
        paddingVertical:40
    }
})


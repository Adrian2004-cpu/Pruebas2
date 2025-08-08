import React from 'react'
import { KeyboardTypeOptions, StyleSheet, TextInput } from 'react-native'
import { INPUT_COLOR } from '../comm/constants'

interface Props{

  placeholder:string;
  keyboradType: KeyboardTypeOptions;
  changeForm:(property :string,value: string) => void;//funcion para modificar el estado del formulario (loginScreeen)
  property:string;//popiedades del obnej¿jeto del formulario
  isPassword?:boolean;//para indicar si es un campo de contraseña si es un campo de contraseña
   

   }


export const InputComponent = ({placeholder, keyboradType,changeForm,property,isPassword =false}:Props) => {
  return (
    
    <TextInput
    placeholder={placeholder}
    keyboardType={keyboradType} //keyboardTypeOptions
    onChangeText={(value) => changeForm(property,value)}//value captura todo lo que hacemos
    secureTextEntry={isPassword}//para incripticar contraseña
    style={styles.inputText}
 
     />


 )
}



const styles = StyleSheet.create({

    inputText:{
        backgroundColor: INPUT_COLOR,
        paddingHorizontal:20,
        borderRadius:10,
        marginVertical:8
    }

})


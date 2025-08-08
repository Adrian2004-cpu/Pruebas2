import React from 'react'
import { Image } from 'react-native'

 
 
import { RootStackParams } from '../navigator/StackNavigator';
import { StackScreenProps } from '@react-navigation/stack';
import { styles } from '../../theme/app.theme';
type Props = StackScreenProps<RootStackParams, 'Pantalla2'>;
 
export const Screen3 = ({ navigation }: Props) => {
    return (
 
   
  <Image
                styles={styles.img}
                source={{
                    uri: 'https://ar.pinterest.com/danuweasley/messi'
                }}
            />
 
 
           
  )
}

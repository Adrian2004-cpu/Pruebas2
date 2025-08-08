import React from 'react'

 import { RootStackParams } from '@react-navigation/stack';
 
import { StackScreenProps } from '@react-navigation/stack';
import { TouchableOpacity, View } from 'react-native';
import { styles } from '../../theme/app.theme';
import { TitleComponent } from '../componentes/TitleComponent';
import { ButtonComponenet } from '../componentes/ButtonComponent';
 
type Props = StackScreenProps<RootStackParams, 'Screeen1'>;
 

 
export const Screeen1 = ({ navigation }: Props) => {
    return (
        <View style={styles.container}>
            <View style={styles.titlecontainer}>
 
                <TitleComponent title='Bienvenidos '/>
                 
             
            </View>
         
            <View style={styles.MenubottonContainer}>
                <TouchableOpacity style={styles.btnEstilo1} onPress={() => navigation.navigate('Pantalla2')}>
                    <ButtonComponenet title='IMAGEN 1 '/>
                </TouchableOpacity>
 
                   <TouchableOpacity style={styles.btnEstilo2} onPress={() => navigation.navigate('Pantalla3')}>
                    <ButtonComponenet title='IMAGEN 2 '/>
                </TouchableOpacity>
               
                   <TouchableOpacity style={styles.btnEstilo3} onPress={() => navigation.navigate('Pantalla4')}>
                    <ButtonComponenet title='>= '/>
                </TouchableOpacity>
               
                   <TouchableOpacity style={styles.btnEstilo4} onPress={() => navigation.navigate('Pantalla5')}>
                    <ButtonComponenet title='<='/>
                </TouchableOpacity>
            </View>
        </View>
    )
}
   
  





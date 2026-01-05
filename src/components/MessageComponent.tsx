import React from 'react'
import { View } from 'react-native'
import { IconButton, Text } from 'react-native-paper'
import { styles } from '../theme/appStyles'
import { Message } from '../screens/HomeScreen'
import { CommonActions, useNavigation } from '@react-navigation/native'

// interface para los props del componente Message
interface MessageProps {
    message: Message;   
}

export const MessageComponent = ({ message }: MessageProps) => {
    const navigation = useNavigation();

    return (
        // El View ahora tiene estilo de recuadro
        <View style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 8,
            padding: 15,
            marginVertical: 5,
            backgroundColor: '#fff',
            flexDirection: 'row',
            alignItems: 'center',
            // Sombra para que parezca un cuadro elevado
            elevation: 3, 
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
        }}>
            <View style={{ flex: 1 }}>
                {/* Estructura solicitada: Email arriba y Comentario abajo */}
                <Text style={{ fontWeight: 'bold', color: '#555' }}>
                    Email: {message.email}
                </Text>
                <Text style={{ marginTop: 5, color: '#333' }}>
                    {message.comentario}
                </Text>
            </View>
            
            <View>
                <IconButton
                    icon="chevron-right"
                    size={25}
                    onPress={() =>
                        navigation.dispatch(
                            CommonActions.navigate({ name: 'Detail', params: { message } })
                        )
                    }
                />
            </View>
        </View>
    )
}
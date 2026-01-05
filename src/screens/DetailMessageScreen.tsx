import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { Button, Divider, Text, TextInput } from 'react-native-paper'
import { styles } from '../theme/appStyles'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Message } from './HomeScreen'
import { ref, remove, update } from 'firebase/database'
import { dbRealtime } from '../configs/firebaseConfig'

export const DetailMessageScreen = () => {
    const route = useRoute();
    //@ts-ignore
    const { message } = route.params;

    // 1. Ajustar el estado a la nueva estructura
    const [formEdit, setFormEdit] = useState<Message>({
        id: '',
        email: '',      // Cambiado de 'to'
        comentario: ''  // Cambiado de 'message'
    });

    useEffect(() => {
        setFormEdit(message)
    }, [])

    const navigation = useNavigation();

    // 2. Función para actualizar el estado local
    const handleInputChange = (key: string, value: string) => {
        setFormEdit({ ...formEdit, [key]: value })
    }

    // 3. Función para actualizar el comentario en Firebase
    const handleUpdateMessage = async () => {
        const dbRef = ref(dbRealtime, "messages/" + formEdit.id)
        try {
            await update(dbRef, {
                comentario: formEdit.comentario // Solo actualizamos la opinión
            });
            navigation.goBack();
        } catch (error) {
            console.log(error);
        }
    }

    // 4. Función para eliminar el registro
    const handleDeleteMessage = async() => {
        const dbRef = ref(dbRealtime, "messages/" + formEdit.id)
        try {
            await remove(dbRef);
            navigation.goBack();
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <View style={styles.containerDetail}>
            <View style={{ gap: 15, marginBottom: 20 }}>
                <Text variant="headlineSmall" style={{ textAlign: 'center' }}>Detalle del Comentario</Text>
                
                {/* Campo de Email: Visible pero no editable */}
                <TextInput
                    label="Email del Autor"
                    value={formEdit.email}
                    mode="outlined"
                    disabled // No se permite cambiar el autor
                />

                <Divider style={{ marginVertical: 5 }} />

                {/* Campo de Comentario: Editable para actualizar la opinión */}
                <Text style={styles.textMessage}>Comentario:</Text>
                <TextInput
                    value={formEdit.comentario}
                    multiline
                    numberOfLines={6}
                    style={styles.inputMessage}
                    mode="outlined"
                    onChangeText={(value) => handleInputChange('comentario', value)} 
                />
            </View>

            <View style={{ gap: 10 }}>
                <Button 
                    mode='contained'
                    icon="update"
                    onPress={handleUpdateMessage}>
                    Actualizar Comentario
                </Button>

                <Button 
                    mode='contained'
                    icon="delete"
                    onPress={handleDeleteMessage}
                    buttonColor='red'> 
                    Eliminar
                </Button>
            </View>
        </View>
    )
}
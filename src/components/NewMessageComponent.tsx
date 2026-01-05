import React, { useEffect, useState } from 'react'
import { Button, Divider, IconButton, Modal, Portal, Text, TextInput } from 'react-native-paper'
import { styles } from '../theme/appStyles';
import { Alert, View } from 'react-native';
import { push, ref, set } from 'firebase/database';
import { dbRealtime } from '../configs/firebaseConfig';

// Interfaz para las propiedades que recibe el componente
interface Props {
    visible: boolean;
    hideModal: () => void;
    userEmail: string; // Recibe el correo del usuario autenticado
}

// Interfaz para la estructura de la base de datos según la imagen
interface FormMessage {
    email: string;
    comentario: string;
}

export const NewMessageComponent = ({ visible, hideModal, userEmail }: Props) => {
    
    // Estado para el formulario
    const [formMessage, setFormMessage] = useState<FormMessage>({
        email: "",
        comentario: ""
    });

    // useEffect para autocompletar el email cada vez que el modal se abre
    useEffect(() => {
        if (visible) {
            setFormMessage({ 
                email: userEmail, 
                comentario: "" 
            });
        }
    }, [visible]);

    // Función para actualizar el estado del comentario
    const handleInputChange = (value: string) => {
        setFormMessage({ ...formMessage, comentario: value });
    }

    // Función para guardar en Firebase Realtime Database
    const handleSaveMessage = async () => {
        if (formMessage.comentario === "") {
            Alert.alert("Error", "Por favor, ingrese su comentario.");
            return;
        }

        // 1. Referencia a la tabla 'messages'
        const dbRef = ref(dbRealtime, "messages");
        
        // 2. Generar un ID único (push)
        const saveMessage = push(dbRef);
        
        try {
            // 3. Establecer los datos (set)
            await set(saveMessage, formMessage);
            
            // Limpiar y cerrar
            setFormMessage({ email: userEmail, comentario: "" });
            hideModal(); 
            Alert.alert("Éxito", "Comentario publicado correctamente");
        } catch (error) {
            console.log(error);
            Alert.alert("Error", "No se pudo conectar con la base de datos.");
        }
    }

    return (
        <Portal>
            <Modal visible={visible} onDismiss={hideModal} contentContainerStyle={styles.modal}>
                <View style={styles.headerModal}>
                    <Text variant='headlineMedium'>Comentario</Text>
                    <View style={styles.icon}>
                        <IconButton
                            icon="close-circle"
                            size={25}
                            onPress={hideModal} />
                    </View>
                </View>
                
                <Divider bold={true} style={{ marginBottom: 15 }} />

                <TextInput
                    label="Email"
                    mode='outlined'
                    value={formMessage.email}
                    editable={false} 
                    style={{ marginBottom: 15 }}
                />

                <TextInput
                    label="Ingrese su comentario"
                    placeholder='Escriba aquí...'
                    mode='outlined'
                    value={formMessage.comentario}
                    onChangeText={(value) => handleInputChange(value)}
                    multiline
                    numberOfLines={6}
                    style={styles.inputMessage}
                />
                
                <Button 
                    mode="contained" 
                    onPress={handleSaveMessage}
                    style={{ marginTop: 20 }}>
                    Enviar
                </Button>
            </Modal>
        </Portal>
    )
}
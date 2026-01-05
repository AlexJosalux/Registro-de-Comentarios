import React, { useEffect, useState } from 'react'
import { View, FlatList } from 'react-native'
import { Avatar, Button, Divider, FAB, IconButton, Portal, Text, TextInput, Modal } from 'react-native-paper'
import { styles } from '../theme/appStyles'
import firebase, { signOut, updateProfile } from 'firebase/auth';
import { auth, dbRealtime, storage } from '../configs/firebaseConfig';
import { MessageComponent } from '../components/MessageComponent';
import { NewMessageComponent } from '../components/NewMessageComponent';
import { onValue, ref } from 'firebase/database';
import { CommonActions, useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { ref as refStorage, uploadBytes, getDownloadURL } from 'firebase/storage';

// 1. Interface para la información del usuario autenticado
interface User {
    name: string;
    photo: string;
}

// 2. Interface actualizada según la estructura solicitada (Email y Comentario)
export interface Message {
    id: string;
    email: string;      
    comentario: string; 
}

export const HomeScreen = () => {
    // Hooks de estado
    const [user, setUser] = useState<User>({ name: "", photo: "" });
    const [showModal, setShowModal] = useState<boolean>(false);
    const [userAuth, setUserAuth] = useState<firebase.User | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [showModalMessage, setShowModalMessage] = useState<boolean>(false);

    const navigation = useNavigation();

    // Obtener información del usuario y mensajes al cargar
    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged((currentUser) => {
            if (currentUser) {
                setUserAuth(currentUser);
                setUser({
                    name: currentUser?.displayName ?? "",
                    photo: currentUser?.photoURL ?? ""
                })
            }
        });
        getAllMessages();
        return unsubscribe;
    }, []);

    // Funciones de Perfil (Imagen y Cámara)
    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5
        });
        if (!result.canceled) setUser({ ...user, photo: result.assets[0].uri });
    }

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            alert('Se requieren permisos para usar la cámara');
            return;
        }
        let result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.5
        });
        if (!result.canceled) setUser({ ...user, photo: result.assets[0].uri });
    }

    const uploadImage = async (uri: string) => {
        const response = await fetch(uri);
        const blob = await response.blob();
        const fileRef = refStorage(storage, `avatars/${userAuth?.uid}`);
        await uploadBytes(fileRef, blob);
        return await getDownloadURL(fileRef);
    }

    const handleUpdateUser = async () => {
        let photoURL = userAuth?.photoURL;
        if (user.photo && user.photo !== userAuth?.photoURL) {
            photoURL = await uploadImage(user.photo);
        }
        await updateProfile(userAuth!, {
            displayName: user.name,
            photoURL: photoURL
        })
        setShowModal(false);
        alert("Perfil actualizado correctamente");
    }

    // 3. Función para obtener mensajes de Firebase con la nueva estructura
    const getAllMessages = () => {
        const dbRef = ref(dbRealtime, "messages");
        onValue(dbRef, (snapshot) => {
            const data = snapshot.val();
            if (!data) return;
            const getKeys = Object.keys(data);
            const listMessages: Message[] = [];
            getKeys.forEach((key) => {
                const value = { ...data[key], id: key }
                listMessages.push(value);
            })
            setMessages(listMessages);
        })
    }

    const handleSignOut = async () => {
        try {
            await signOut(auth);
            navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] }));
            setShowModal(false);
        } catch (error) { console.log(error); }
    }

    return (
        <>
            <View style={styles.containerHome}>
                <View style={styles.headerHome}>
                    {user.photo ? (
                        <Avatar.Image size={50} source={{ uri: user.photo }} />
                    ) : (
                        <Avatar.Text label='AR' size={50} />
                    )}
                    <View>
                        <Text variant='bodySmall'>Bienvenido</Text>
                    </View>
                    <View style={styles.icon}>
                        <IconButton
                            icon="account-cog"
                            size={30}
                            mode="contained"
                            onPress={() => setShowModal(true)} />
                    </View>
                </View>


                <View style={{ flex: 1, paddingHorizontal: 15 }}>
                    <FlatList
                        data={messages}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => <MessageComponent message={item} />}

                        ListHeaderComponent={() => (
                            <Text variant='headlineSmall' style={{ fontWeight: 'bold', marginVertical: 12 }}>
                                Comentarios
                            </Text>
                        )}

                        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                        
                        contentContainerStyle={{ paddingBottom: 100 }}
                    />
                </View>

                {/* Modal de Configuración de Perfil */}
                <Portal>
                    <Modal visible={showModal} onDismiss={() => setShowModal(false)} contentContainerStyle={styles.modal}>
                        <View style={styles.headerModal}>
                            <Text variant='headlineMedium'>Mi Perfil</Text>
                            <IconButton icon="close-circle" size={18} onPress={() => setShowModal(false)} />
                        </View>
                        <Divider bold />
                        <View style={styles.containerImage}>
                            {user.photo ? <Avatar.Image size={100} source={{ uri: user.photo }} /> : <Avatar.Icon size={100} icon="account" />}
                            <View style={styles.containerIcons}>
                                <IconButton icon='image-album' mode='contained-tonal' onPress={pickImage} />
                                <IconButton icon='camera' mode='contained-tonal' onPress={takePhoto} />
                            </View>
                        </View>
                        <TextInput
                            mode='outlined'
                            label="Nombre"
                            value={user.name}
                            onChangeText={(v) => setUser({ ...user, name: v })}
                        />
                        <TextInput
                            mode='outlined'
                            label="Correo Electrónico"
                            value={userAuth?.email!}
                            disabled
                        />
                        <Button mode='contained' onPress={handleUpdateUser} style={{ marginTop: 10 }}>
                            Actualizar
                        </Button>
                        <View style={styles.iconSingOut}>
                            <IconButton icon="logout" mode='contained' size={30} onPress={handleSignOut} />
                        </View>
                    </Modal>
                </Portal>
            </View>

            <FAB
                icon="plus"
                style={styles.fab}
                onPress={() => setShowModalMessage(true)}
            />
            
            <NewMessageComponent
                visible={showModalMessage}
                userEmail={userAuth?.email || ""} // Paso automático del correo
                hideModal={() => setShowModalMessage(false)} 
            />
        </>
    )
}
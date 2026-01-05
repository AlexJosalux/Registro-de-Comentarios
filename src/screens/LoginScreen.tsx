import React, { use, useState } from 'react'
import { View } from 'react-native'
import { Button, Snackbar, Text, TextInput } from 'react-native-paper'
import { styles } from '../theme/appStyles'
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../configs/firebaseConfig';
import { CommonActions, useNavigation } from '@react-navigation/native';

//interface formulario de login
interface FormLogin {
    email: string;
    password: string;
}

//interface para mensajes dinámicos
interface Message {
    visible: boolean;
    text: string;
    color: string;
}

export const LoginScreen = () => {
    //hook usestate para el estado del formulario
    const [formLogin, setformLogin] = useState<FormLogin>({
        email: "",
        password: ""
    });

    //hook usestate para el estado del snackbar
    const [showMessage, setShowMessage] = useState<Message>({
        visible: false,
        text: "",
        color: ""
    });

    //hook useState para el estado de la contraseña
    const [hiddenPassword, setHiddenPassword] = useState<boolean>(true);

    //hook useNavigation para la navegación entre pantallas
    const navigation = useNavigation();

    //función para actualizar el estado del formulario
    const handleInputChange = (key: string, value: string): void => {
        setformLogin({ ...formLogin, [key]: value });
    }

    //función para iniciar sesión
    const handleSingIn = async () => {
        if (formLogin.email === "" || formLogin.password === "") {
            setShowMessage({
                visible: true,
                text: "Completa todos los campos",
                color: "#7D2715"
            });
            return;
        }
        //console.log(formLogin);
        try {
            const response = await signInWithEmailAndPassword(
                auth,
                formLogin.email,
                formLogin.password
            );
            //console.log(response);
            navigation.dispatch(CommonActions.navigate({ name: 'Home' }));
        } catch (error) {
            console.log(error);
            setShowMessage({
                visible: true,
                text: "Usuario y/o contraseña incorrectos",
                color: "#7D2715"
            });
        }

    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Inicia Sesión</Text>
            <TextInput
                mode="outlined"
                label="Correo Electrónico"
                placeholder="Ingresa tu correo"
                style={styles.inputs}
                value={formLogin.email}
                onChangeText={(value) => handleInputChange("email", value)}
            />
            <TextInput
                mode="outlined"
                label="Contraseña"
                placeholder="Ingresa tu contraseña"
                secureTextEntry={hiddenPassword}
                style={styles.inputs}
                value={formLogin.password}
                onChangeText={(value) => handleInputChange("password", value)}
                right={<TextInput.Icon icon="eye" onPress={()=>setHiddenPassword(!hiddenPassword)}/>} />
            <Button
                mode="contained"
                onPress={handleSingIn}
                style={styles.button}>
                Iniciar
            </Button>
            <Text style={styles.textRedirect}
                onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Register' }))}>
                No tienes una cuenta? Regístrate ahora
            </Text>
            <Snackbar
                visible={showMessage.visible}
                onDismiss={() => setShowMessage({ ...showMessage, visible: false })}
                style={{ backgroundColor: showMessage.color }}>
                {showMessage.text}
            </Snackbar>
        </View>
    )
}
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 7
    },
    inputs: {
        width: "90%"
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    button: {
        width: "90%"
    },
    textRedirect: {
        marginTop: 20,
        fontSize: 15,
        color: "#21005d",
        fontWeight: "bold",
        textAlign: "center"
    },
    containerActivity: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    containerHome: {
        flex: 1,
        marginHorizontal: 20,
        marginVertical: 50
    },
    headerHome: {
        flexDirection: 'row',
        gap: 15,
        alignItems: 'center'
    },
    icon: {
        alignItems: 'flex-end',
        flex: 1
    },
    modal: {
        backgroundColor: 'white',
        padding: 20,
        marginHorizontal: 20,
        borderRadius: 10,
        gap: 7
    },
    headerModal: {
        flexDirection: "row",
        alignItems: "center"
    },
    containerMessage: {
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30
    },
    inputMessage: {
        height: 150,
    },
    containerDetail: {
        flex: 1,
        padding: 20,
        backgroundColor: 'white',
        gap: 20
    },
    textMessage: {
        fontWeight: 'bold',
        fontSize: 18

    },
    iconSingOut: {
        marginTop: 25,
        alignItems: 'center'
    },
    containerImage: {
        alignItems: 'center',
        marginVertical: 15
    },
    containerIcons:{
        flexDirection: 'row',
        marginTop: 10
    }
})
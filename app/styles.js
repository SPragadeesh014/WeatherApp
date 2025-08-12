import { ImageBackground } from "expo-image";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container:{
        flex: 1,
    },
    text: {
        textAlign: 'center',
        fontSize: 38,
        fontFamily: 'SatoshiBold',
        color: 'white',
    },
    imageBackground: {
        flex: 1,
        resizeMode: 'cover'
    },
    headerContent: {
        // borderWidth: 2,
        // borderColor: 'white',
        padding: 50,
        paddingBottom: 20,
        marginTop: 40
    },

    inputContainer: {
        borderWidth: 1,
        borderColor: 'grey',
        marginTop: 20,
        padding: 5,
        backgroundColor: '#ffffff35',
        borderRadius: 50,
        marginHorizontal: '15',
    },
    placeholderInputContainer: {
        fontSize: 18,
        fontFamily: 'SatoshiRegular',
        paddingLeft: 20,
    }, 
    inputText: {
        fontFamily: 'SatoshiRegular',
        fontSize: 18,
        color: '#ffffff',
        paddingLeft: 20
    },
    weatherContainer: {
        borderColor: 'white',
        padding: 10,
        marginTop: 50
    },
    displayCity: {
        color: '#9fd2faff',
        textAlign: 'center',
        fontFamily: 'SatoshiBold',
        fontSize: 40
    },
    displayTemp: {
        color: '#c8e6fdff',
        textAlign: 'center',
        fontFamily: 'SatoshiMedium',
        fontWeight: 'condensed',
        fontSize: 50
    },
    displayFeelsLike: {
        color: '#c8e6fdff',
        textAlign: 'center',
        fontFamily: 'SatoshiBold',
        fontWeight: 'condensed',
        fontSize: 14
    },

});

export default styles;
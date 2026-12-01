import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, Button, TouchableOpacity } from 'react-native';


const image = require("./assets/heart.png");
export default function Annexe3() {
    const [clic, setClic] = useState(false);
    
    const gestion = () => setClic(!clic);

    const couleur = clic ? style.aime : style.aimePas;

    return (
        <View style={style.conteneur}>
            <TouchableOpacity onPress={gestion}><Image style={couleur} source={image}/></TouchableOpacity> 
            <Text style={style.texte}>{texteAffiche(clic)}</Text>
        </View>
    );
}

function texteAffiche (clic) {
    let texte = ""
    if (clic) {
        texte = "J'aime"
    } else {
        texte = "J'aime pas"
    }
    return texte
}

const style = StyleSheet.create(
    {
        conteneur: {
            flex:1, // Joue le role de l'enfant de l'écran, prend toute la place disponible 
            justifyContent:'center',
            alignItems:'center', // Joue le role du parent, ses enfants sont organisés centrés 
        },

        aime: {
            tintColor:"#ff0000"
        },

        aimePas: {
            tintColor:"#f1f1f1"
        },

        texte: {
            fontSize:24,
            textAlign: "center"
        }
    }
)
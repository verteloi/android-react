import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
} from 'react-native';

import { useState } from 'react';

import { liste } from './assets/libs/donnees.js';

function Galerie() {
  const [index, setIndex] = useState(0)
  const [desc, setDesc] = useState(false)

  function afficherDesc(){
	if (desc == true) {
		setDesc(false)
	} else {
		setDesc(true)
	}
  }

  function suivant() {
    if (index === 3) {
      setIndex(0)
    } else {
      setIndex(index + 1)
    }
  } 

  function precedent() {
    if (index == 0) {
      setIndex(3)
    } else {
      setIndex(index - 1)
    }
  } 

  let oeuvre = liste[index];
  const image = { uri: oeuvre.url };
  return (
   
	<ScrollView contentContainerStyle={styles.main}>
		<View style={styles.boutons}>
			<TouchableHighlight style={styles.bouton} underlayColor="darkblue" onPress={precedent}>
				<Text style={styles.texteBouton}>Précédent</Text>
			</TouchableHighlight>
			<TouchableHighlight style={styles.bouton} underlayColor="darkblue" onPress={suivant}>
				<Text style={styles.texteBouton}>Suivant</Text>
			</TouchableHighlight>
		</View>

		<Text>{oeuvre.name + " de " + oeuvre.artist}</Text>

		<Text>({index + 1} de {liste.length})</Text>
		
		<Image style={styles.image} source={image} />

		<TouchableHighlight style={styles.bouton} underlayColor="darkblue" onPress={afficherDesc}>
			<Text style={styles.texteBouton}>
				{desc ? "Fermer description" : "Afficher description"}
			</Text>
		</TouchableHighlight>

		{desc && <Text>{oeuvre.desc}</Text>}
	</ScrollView>
	);
}

const styles = StyleSheet.create(
  {
    image : {
      width:160,
      height:160,
    },

    main : {
      alignItems:'center',
      flex:1,
      justifyContent:'center',
      marginTop:20,
	  gap: 20
    },

	boutons: {
	flexDirection: 'row',
	gap: 10,
	},

	bouton: {
	backgroundColor: 'blue',
	borderRadius: 5,
	padding: 10,
	},

	texteBouton: {
	color: 'white',
	textAlign: 'center',
	},
  }
)
export default Galerie;

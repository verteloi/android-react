import { FlatList, Pressable, StyleSheet, Text, View, Alert, TextInput } from 'react-native';
import { premiersMinistresQuebec } from './pm';
import { useState } from 'react';

export default function App() {
  const [texteRecherche, setTexteRecherche] = useState('');
  const [donnees, setDonnees] = useState(premiersMinistresQuebec);
  
  function recherche(text) {
    setTexteRecherche(text);
	text = text.toLowerCase();

    if ( text === '') {
        setDonnees(premiersMinistresQuebec);
    } else {
		let filtrees = premiersMinistresQuebec.filter(item => item.nom.toLowerCase().startsWith(text));
		setDonnees(filtrees);
	}
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Rechercher"
        value={texteRecherche}
        onChangeText={(text) => recherche(text)}
      />

      <FlatList
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        data={donnees}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item, index }) => (
          <Pressable onPress={() => gestion({ item })}>
            <View style={index === 0 ? styles.special : styles.item}>
              <Text style={styles.textNom}>{item.nom}</Text>
              <Text style={styles.textParti}>{item.parti}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

function gestion ({item}) {
    Alert.alert("message", item.parti);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    fontSize: 16,
  },

  textNom: {
    fontSize:22,
    fontWeight:'bold'
  },

  textParti: {
    fontSize:19,
    fontStyle:'italic',
  },

  item:{
    marginBottom:19,
    marginTop:19
  },

  special:{
    marginBottom:19,
    marginTop:200
  },

  sep: {
    borderBottomWidth:2
  }
});
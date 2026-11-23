import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

export default function LecteurVideo({ titre = 'Démo vidéo', duree = '03:45', uriImage }) {
  return (
    <View style={styles.carte}>
      <ImageBackground
        source={{ uri: uriImage }}
        style={styles.ecranVideo}
        imageStyle={styles.imageArrondie}
      >
        <View style={styles.overlay}>
          <Text style={styles.boutonPlay}>▶</Text>
        </View>
      </ImageBackground>

      <View style={styles.barreInfos}>
        <Text style={styles.titre} numberOfLines={1}>
          {titre}
        </Text>
        <Text style={styles.duree}>{duree}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  carte: {
    margin: 16,
    backgroundColor: '#18181b',
    borderRadius: 12,
    padding: 12,
  },
  ecranVideo: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageArrondie: {
    borderRadius: 8,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  boutonPlay: {
    color: '#ffffff',
    fontSize: 22,
  },
  barreInfos: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  titre: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  duree: {
    color: '#a1a1aa',
    fontSize: 14,
  },
});
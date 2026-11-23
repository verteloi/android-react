import React from 'react';
import { ImageBackground, StyleSheet, Text, View, Image } from 'react-native';

export default function LecteurVideo({ }) {
  return (
    <View style={styles.carte}>
      <ImageBackground
        source={require('./assets/video.jpg')}
        style={styles.ecranVideo}
        imageStyle={styles.imageArrondie}
      >
        <Image source={require('./assets/play.png')} style={styles.boutonPlay} ></Image>
      </ImageBackground>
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
  boutonPlay: {
    width: 50,
    height: 50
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
});
import React from 'react';
import {Image, StyleSheet, View, Text, ScrollView} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const ImageExample = () => (
  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.header}>React Native Image Examples</Text>


        <Text style={styles.subheader}>Basic Images</Text>
        <View style={styles.imageRow}>
          <Image
            style={styles.tinyLogo}
            source={require('../assets/xiaopfp.jpg')}
          />
          <Image
            style={styles.tinyLogo}
            source={require('../assets/xiaopfp.jpg')}
          />
          <Image
            style={styles.logo}
            source={require('../assets/xiaopfp.jpg')}
          />
        </View>


        <Text style={styles.subheader}>Image with resizeMode: 'stretch'</Text>
        <Image
          style={styles.stretch}
          source={require('../assets/xiaopfp.jpg')}
        />
      </ScrollView>
    </SafeAreaView>
  </SafeAreaProvider>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    alignItems: 'center',
    padding: 16,
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subheader: {
    fontSize: 16,
    marginTop: 10,
    marginBottom: 6,
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 16,
  },
  tinyLogo: {
    width: 50,
    height: 50,
  },
  logo: {
    width: 66,
    height: 58,
  },
  stretch: {
    width: 150,
    height: 200,
    resizeMode: 'stretch',
  },
});

export default ImageExample;

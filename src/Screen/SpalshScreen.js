import { ImageBackground, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { useNavigation } from '@react-navigation/native';
const SpalshScreen = () => {
  const navigation = useNavigation();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('teacher');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);
  return (
    <View>
      <StatusBar backgroundColor="#0193FD" barStyle="#fff" />
      <ImageBackground
        source={require('../../assets/images/splashscreen.png')}
        style={{
          background: {
            flex: 1,
            resizeMode: 'cover',
            position: 'relative',
            height: responsiveHeight(100),
            borderRadius: 5,
          },
        }}>
        <View style={{ height: responsiveHeight(100) }}>
        </View>
      </ImageBackground>
    </View>
  );
};

export default SpalshScreen;

const styles = StyleSheet.create({
  welcomecontent: {
    width: "100%",
    height: responsiveHeight(5),
    display: "flex",
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center"
  }
});

import { ImageBackground, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { RadioButton } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

const Teacher = () => {
  const [value, setValue] = useState('teacher');
  const navigation = useNavigation()
  return (
    <View>
      <StatusBar backgroundColor="#0193FD" barStyle="#fff"></StatusBar>
      <View>
        <ImageBackground
          source={require('../../../assets/images/selectstudent2.png')}
          style={{
            flex: 1,
            resizeMode: 'cover',
            position: 'relative',
            height: responsiveHeight(100),
          }}>
          <View style={{ height: responsiveHeight(100) }}>
            <View style={styles.containerofiam}>
              <Text style={styles.select}>I am a</Text>
              <View style={styles.subcontainer}>
                <View style={styles.selectedcontent}>
                  <View style={styles.subradiocontant}>
                    <View>
                      <RadioButton
                        value="teacher"
                        status={value === 'teacher' ? 'checked' : 'unchecked'}
                        onPress={() => setValue('teacher')}
                        color="#007bff"
                      />
                    </View>
                    <View>
                      <Text style={styles.subcontent}>Teacher</Text>
                    </View>
                  </View>
                  <View style={styles.subradiocontant}>
                    <View>
                      <RadioButton
                        value="student"
                        status={value === 'student' ? 'checked' : 'unchecked'}
                        onPress={() => setValue('student')}
                        color="#007bff"
                      />
                    </View>
                    <View>
                      <Text style={styles.subcontent}>Student</Text>
                    </View>
                  </View>
                </View>
              </View>
              {value === 'teacher' ? (
                <View style={styles.topcontainer}>
                  <Pressable onPress={() => navigation.navigate('signUpWithOutCode')}>
                    <View style={styles.btnjoininsitute}>
                      <Text style={styles.btncolor}>Create My Institute</Text>
                    </View>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.topcontainer}>
                  <Pressable onPress={() => navigation.navigate('singUpWithTeacherCode')}>
                    <View style={styles.btnjoininsitute}>
                      <Text style={styles.btncolor}>Join Institute</Text>
                    </View>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
};

export default Teacher;

const styles = StyleSheet.create({
  containerofiam: {
    marginTop: responsiveHeight(78),
    marginLeft: responsiveWidth(3),
  },
  select: {
    color: '#000',
    fontSize: responsiveFontSize(3),
    marginLeft: responsiveWidth(2),
  },
  selectedcontent: {
    width: '85%',
    height: responsiveHeight(10),
    display: 'flex',
    flexDirection: 'row',
    // backgroundColor: 'red',
    borderBottomWidth: 0.5,
    borderBottomColor: '#cccccc',
  },
  subradiocontant: {
    flexDirection: 'row',
    width: '50%',
    alignItems: 'center',
  },
  subcontent: {
    fontSize: responsiveFontSize(2),
    color: '#000',
    fontWeight: '500',
  },
  subcontainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topcontainer: {
    width: '100%',
    marginTop: responsiveHeight(1),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnjoininsitute: {
    width: responsiveWidth(92),
    height: responsiveHeight(6),
    backgroundColor: '#0193FD',
    borderWidth: 2,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    borderColor: '#09BFFD',
  },
  btncolor: {
    color: '#ffff',
    letterSpacing: 0.8,
    fontWeight: "600",
    fontSize: responsiveFontSize(1.8),
  },
});

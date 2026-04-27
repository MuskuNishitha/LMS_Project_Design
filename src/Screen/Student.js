import { ImageBackground, StatusBar, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { RadioButton } from 'react-native-paper';

const Student = () => {
  const [value, setValue] = useState('teacher');
  return (
    <View>
      <StatusBar backgroundColor="#0193FD" barStyle="#fff"></StatusBar>
      <View>
        <ImageBackground
          source={require('../../assets/images/selectstudent2.png')}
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
                  <View style={styles.btnjoininsitute}>
                    <Text style={styles.btncolor}>Create My Institute</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.topcontainer}>
                  <View style={styles.btnjoininsitute}>
                    <Text style={styles.btncolor}>Join Institute</Text>
                  </View>
                </View>
              )}
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
};

export default Student;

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
    width: responsiveWidth(69),
    height: responsiveHeight(6),
    backgroundColor: '#0193FD',
    borderWidth: 2,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    borderColor: '#09BFFD',
  },
  btncolor: {
    color: '#ffff',
    letterSpacing: 0.8,
    fontSize: responsiveFontSize(1.8),
  },
});

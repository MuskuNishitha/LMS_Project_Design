import {
  ImageBackground,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, { useState } from 'react';
import Icom3 from 'react-native-vector-icons/Entypo';
import Icom from 'react-native-vector-icons/AntDesign';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icom2 from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
const SigninWithTeacherCode = () => {
  const [mobile_email, SetMobile_Email] = useState('');
  const [teachercode, setTeacherCode] = useState('')
  const naviagtion = useNavigation()
  return (
    <View>
      <StatusBar backgroundColor="#09BFFD" barStyle="#fff" />
      <ImageBackground
        source={require('../../../assets/images/signin.jpg')}
        style={{
          flex: 1,
          resizeMode: 'cover',
          position: 'relative',
          height: responsiveHeight(100),
        }}>
        <View
          style={{
            height: responsiveHeight(100),
            margin: responsiveHeight(3.5),
          }}>
          <View style={styles.createAccount}>
            <Text style={styles.createcontent}>Hello,</Text>
            <Text style={styles.createcontent}>Sign in !</Text>
          </View>

          <View style={styles.subconatinerrr}>
            <View style={styles.emailinput}>
              <View style={styles.subimput}>
                <TextInput
                  style={styles.input}
                  placeholder="Phone or Email"
                  value={mobile_email}
                  placeholderTextColor="#999999"
                  onChangeText={SetMobile_Email}
                />
              </View>
              <View>
                <Icom name="mail" style={styles.mailicon} />
              </View>
            </View>
            <View style={styles.emailinput}>
              <View style={styles.subimput}>
                <TextInput
                  style={styles.input}
                  placeholder="Teacher Code"
                  value={teachercode}
                  placeholderTextColor="#999999"
                  onChangeText={setTeacherCode}
                />
              </View>
              <View>
                <Icom3 name="keyboard" style={styles.mailicon} />
              </View>
            </View>
          </View>
          <Pressable onPress={() => { naviagtion.navigate('signInWithOutCode') }}>
            <View>
              <Text style={styles.teacher_code}>I don't have Teacher Code!</Text>
            </View>
          </Pressable>

          <View style={styles.singincontainer}>
            <View>
              <Pressable 
              // onPress={() => naviagtion.navigate('mainPage')}
              onPress={() => naviagtion.navigate('bottomTab')}
              >
                <View style={styles.signstyle}>
                  <Text style={styles.signin}>Sign in</Text>
                </View>
              </Pressable>
            </View>
            <View>
              <Text style={styles.forget}>Forgot Password</Text>
            </View>
          </View>
          <View style={styles.conatinerbottom}>
            <View style={styles.circle}>
              <Icom2 name="arrow-forward-ios" style={styles.forsubicon} />
            </View>
            <View style={styles.subalready}>
              <Text style={styles.already}>Don't have an account?</Text>

              <Pressable onPress={() => naviagtion.navigate('singUpWithTeacherCode')}>
                <Text style={styles.signim}>Sign up</Text>
              </Pressable>

            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default SigninWithTeacherCode;

const styles = StyleSheet.create({
  createAccount: {
    width: '60%',
    marginTop: responsiveHeight(2),
  },
  createcontent: {
    color: '#fff',
    fontSize: responsiveFontSize(4),
    fontWeight: '600',
  },
  input: {
    height: 40,
    width: '100%',
    borderColor: '#09BFFD',
    paddingHorizontal: 8,
    color: "#999999",
    fontWeight: 'bold',
  },
  subconatinerrr: {
    marginTop: responsiveHeight(23),
    width: '100%',
    display: 'flex',
    gap: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emailinput: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '100%',
    borderBottomWidth: 2,
    borderColor: '#999999',
  },
  subimput: {
    width: '90%',
  },
  mailicon: {
    marginBottom: responsiveHeight(1),
    fontSize: responsiveFontSize(2),
    color: '#999999',
  },
  teacher_code: {
    color: '#000',
    fontSize: responsiveFontSize(1.6),
    marginTop: responsiveHeight(2),
    marginLeft: responsiveWidth(1),
  },
  singincontainer: {
    marginTop: responsiveHeight(7),
    margin: responsiveHeight(1),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  signstyle: {
    height: responsiveHeight(5),
    width: responsiveWidth(22),
    backgroundColor: '#0193FD',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#09BFFD',
    borderRadius: 30,
  },
  signin: {
    color: '#000',
    fontWeight: '600',
    fontSize: responsiveFontSize(1.5)
  },
  forget: {
    color: '#999999',
    fontSize: responsiveFontSize(1.9),
  },
  conatinerbottom: {
    display: 'flex',
    marginTop: responsiveHeight(22),
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: responsiveWidth(2),
  },
  circle: {
    height: responsiveHeight(4),
    width: responsiveWidth(8),
    borderWidth: 2,
    borderColor: '#ffff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100,
  },
  forsubicon: {
    color: '#fff',
    fontSize: responsiveFontSize(2.4),
  },
  already: {
    color: '#ffff',
  },
  signim: {
    color: '#ffff',
    textDecorationLine: 'underline',
  },
  subalready: {
    alignItems: 'flex-end',
  },
});

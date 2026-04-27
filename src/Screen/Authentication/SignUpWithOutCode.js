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
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import Icom from 'react-native-vector-icons/AntDesign';
import Icom1 from 'react-native-vector-icons/FontAwesome';
import Icom2 from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

const SignUpWithOutCode = () => {
  const [phone, setphone] = useState('');
  const [fullName, setFullName] = useState('');
  const navigation = useNavigation()
  return (
    <View>
      <View>
        <StatusBar backgroundColor="#0193FD" barStyle="#fff" />
        <ImageBackground
          source={require('../../../assets/images/bannerStudent.jpg')}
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
            {/* <View style={styles.SignUpWithOutCode}>
              <Text style={styles.createcontent}>Create Your Account</Text>
            </View> */}
            <View style={styles.createAccount}>
              <Text style={styles.createcontent}>Create</Text>
              <Text style={styles.createcontent}>Your Account</Text>
            </View>
            <View>
              <View style={styles.inputconatiner}>

                <View style={styles.total_input_containerrrr}>
                  <View >
                    <TextInput
                      value={phone}
                      placeholderTextColor={"#fff"}
                      placeholder='Phone Or Email'
                      onChangeText={setphone}
                    />
                  </View>
                  <View>
                    <Icom name="mail" style={styles.mailicon} />
                  </View>
                </View>
                <View style={styles.total_input_containerrrr}>
                  <View >
                    <TextInput
                      placeholder="Full Name"
                      value={fullName}
                      placeholderTextColor="#ffff"
                      onChangeText={setFullName}
                    />
                  </View>
                  <View>
                    <Icom1 name="user-o" style={styles.mailicon} />
                  </View>
                </View>
                {/* <View style={styles.flexinput}>
                  <View>
                    <TextInput
                      style={styles.input}
                      placeholder="Phone Or Email"
                      value={phone}
                      placeholderTextColor="#ffff"
                      onChangeText={setphone}
                    />
                  </View>
                  <View>
                    <Icom name="mail" style={styles.mailicon} />
                  </View>
                </View>

                <View style={styles.flexinput}>
                  <View>
                    <TextInput
                      style={styles.input}
                      placeholder="Full Name"
                      value={fullName}
                      placeholderTextColor="#ffff"
                      onChangeText={setFullName}
                    />
                  </View>
                  <View>
                    <Icom1 name="user-o" style={styles.mailicon} />
                  </View>
                </View> */}

                <Pressable onPress={() => navigation.navigate('singUpWithTeacherCode')}>
                  <View>
                    <Text style={styles.teacher_code}>I have Teacher Code!</Text>
                  </View>
                </Pressable>
                <View>
                  <View style={styles.singupbtn}>
                    <Text style={styles.signuptext}>Sign Up</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={styles.conatinerbottom}>
              <View style={styles.circle}>
                <Icom2 name="arrow-forward-ios" style={styles.forsubicon} />
              </View>
              <View style={styles.subalready}>
                <Text style={styles.already}>Already have an account?</Text>
                <Pressable onPress={() => navigation.navigate('signinWithTeacherCode')}>
                  <Text style={styles.signim}>Sign in</Text>
                </Pressable>

              </View>
            </View>
          </View>
        </ImageBackground>
      </View>
    </View>
  );
};

export default SignUpWithOutCode;

const styles = StyleSheet.create({
  createAccount: {
    width: '60%',
    marginTop: responsiveHeight(2),
  },
  SignUpWithOutCode: {
    width: "60%",
    backgroundColor: "red"
  },
  createcontent: {
    color: '#fff',
    fontSize: responsiveFontSize(4),
    fontWeight: '600',
  },
  total_input_containerrrr: {
    height: responsiveHeight(5),
    width: responsiveWidth(90),
    // backgroundColor: "red",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    borderBottomWidth: 2,
    borderColor: "#ffff",
    paddingLeft: responsiveWidth(1)
  },

  inputconatiner: {
    marginTop: responsiveHeight(18),
    gap: 10,
  },
  flexinput: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'baseline',
    width: '100%',
    justifyContent: 'space-between',
    borderBottomWidth: 3,
    borderColor: '#09BFFD',
  },
  mailicon: {
    color: '#ffff',
    paddingRight: responsiveWidth(5),
    fontWeight: '600',
    fontSize: responsiveFontSize(1.8),
  },
  input: {
    height: 40,
    borderColor: 'gray',
    width: '100%',
    borderColor: '#09BFFD',
    paddingHorizontal: 8,
    fontWeight: 'bold',
  },
  teacher_code: {
    color: '#fff',
    marginTop: responsiveHeight(2),
  },
  singupbtn: {
    width: responsiveWidth(25),
    height: responsiveHeight(4),
    marginTop: responsiveHeight(5),
    borderWidth: 2,
    borderColor: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  signuptext: {
    color: '#fff',
    fontWeight: '600',
  },
  conatinerbottom: {
    display: 'flex',
    marginTop: responsiveHeight(20),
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

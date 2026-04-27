import React, { useRef, useState } from 'react';
import {
  ImageBackground,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
} from 'react-native';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const Otp = () => {
  const [digits, setDigits] = useState(['', '', '', '']); // Store all digits in an array
  const inputRefs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  const handleChange = (text, index) => {
    const newDigits = [...digits];
    newDigits[index] = text;
    setDigits(newDigits);

    if (text.length === 1 && index < 3) {
      inputRefs[index + 1].current.focus(); // Focus next input
    } else if (text.length === 0 && index > 0) {
      inputRefs[index - 1].current.focus(); // Focus previous input if deleted
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar backgroundColor="#09BFFD" barStyle="light-content" />
      <ImageBackground
        source={require("../../../assets/images/signin.jpg")}
        style={{
          flex: 1,
          resizeMode: 'cover',
          height: responsiveHeight(100),
        }}>
        <View style={{ height: responsiveHeight(100), margin: responsiveHeight(3.5) }}>
          <View style={styles.topcontainer}>
            <View style={styles.subcontainer}>
              <Text style={styles.containerverifies}>Verify your number</Text>
            </View>
            <View style={styles.innercontent}>
              <Text style={styles.subcontent}>
                Verification OTP Sent to
                <Text style={styles.mobilenumber}> +91 9874563210</Text>
              </Text>
            </View>
          </View>

          <View style={styles.aboveotp}>
            <View style={styles.otpcontainer}>
              {digits.map((digit, index) => (
                <TextInput
                  key={index}
                  style={styles.input}
                  value={digit}
                  onChangeText={(text) => handleChange(text, index)}
                  maxLength={1}
                  keyboardType="numeric"
                  ref={inputRefs[index]} // Attach ref for focus management
                />
              ))}
            </View>
            <View style={styles.subcontainer}>
              <View style={styles.waitingtime}>
                <Text style={styles.waitingtext}>Waiting for OTP 00:57</Text>
              </View>
              <TouchableOpacity style={styles.btnverify}>
                <Text style={styles.verifytext}>Verify</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default Otp;

const styles = StyleSheet.create({
  topcontainer: {
    marginTop: responsiveHeight(2),
  },
  subcontainer: {
    width: '100%',
    alignItems: 'center',
  },
  containerverifies: {
    fontSize: responsiveFontSize(2.5),
    color: '#ffff',
    fontWeight: 'bold',
  },
  innercontent: {
    alignItems: 'center',
    marginTop: responsiveHeight(4),
  },
  subcontent: {
    color: '#000',
    fontSize: responsiveFontSize(1.5),
  },
  mobilenumber: {
    color: '#ffff',
    fontWeight: '600',
  },
  input: {
    height: responsiveHeight(6),
    width: responsiveWidth(10),
    borderWidth: 1.5,
    textAlign: 'center',
    borderColor: '#999999',
    paddingHorizontal: 8,
    fontWeight: 'bold',
    borderRadius: 4,
    color: "#999999",
  },
  aboveotp: {
    width: '100%',
    height: responsiveHeight(45),
    alignItems: 'center',
    marginTop: responsiveHeight(20),
  },
  otpcontainer: {
    flexDirection: 'row',
    width: '60%',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: responsiveHeight(6),
  },
  waitingtime: {
    marginTop: responsiveHeight(2),
  },
  waitingtext: {
    color: "#000",
    fontSize: responsiveFontSize(1.8),
  },
  btnverify: {
    marginTop: responsiveHeight(5),
    width: responsiveWidth(40),
    height: responsiveHeight(5),
    backgroundColor: "#09BFFD",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#0193FD",
    justifyContent: "center",
    borderRadius: 40,
  },
  verifytext: {
    color: "#000",
    fontWeight: "600",
  },
});

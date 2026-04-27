import React from 'react';
import { Image } from 'react-native';
import { View, Text, StyleSheet } from 'react-native';
import { responsiveFontSize, responsiveHeight, responsiveScreenWidth, responsiveWidth } from 'react-native-responsive-dimensions';
import Swiper from 'react-native-swiper';

const Fees = () => {
  return (
    <View>
      <View style={styles.enter_containerr}>
        <View style={{ height: responsiveHeight(55) }}>
          <Swiper style={styles.wrapper} showsPagination={true} loop={true}
            activeDotColor="#0193FD"
            autoplay={true}
          >
            <View style={styles.slide1}>
              <Image source={require('../../../assets/images/img1.jpeg')} style={styles.slide1} />
            </View>
            <View style={styles.slide2}>
              <Image source={require('../../../assets/images/img2.jpeg')} style={styles.slide2} />
            </View>
            <View style={styles.slide3}>
              <Image source={require('../../../assets/images/img3.jpeg')} style={styles.slide3} />
            </View>
          </Swiper>
        </View>

        <View style={styles.setup_batch}>
          <Text style={styles.setup_batch_text}>Setup Batch Fees</Text>
        </View>

      </View>
    </View>
  )
}

export default Fees

const styles = StyleSheet.create({
  wrapper: {
    height: responsiveHeight(50),
    width: responsiveWidth(60),
  },
  slide1: {
    height: responsiveHeight(50),
    width: responsiveWidth(60),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#9DD6EB'
  },
  slide2: {
    height: responsiveHeight(50),
    width: responsiveWidth(60),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#97CAE5'
  },
  slide3: {
    height: responsiveHeight(50),
    width: responsiveWidth(60),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#92BBD9'
  },
  text: {
    color: '#fff',
    fontSize: 30,
    fontWeight: 'bold'
  },
  enter_containerr: {
    height: "100%",
    width: "100%",
    backgroundColor: "#ffff",
    justifyContent: "center",
    alignItems: "center"
  },
  setup_batch: {
    marginTop:responsiveHeight(3.6),
    height: responsiveHeight(5.5),
    width: responsiveWidth(90),
    backgroundColor: "#0193FD",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  setup_batch_text: {
    color: "#ffff",
    fontSize: responsiveFontSize(1.9),

  }
})
import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
// import Icom from 'react-native-vector-icons/AntDesign';
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveScreenFontSize,
  responsiveWidth,
} from 'react-native-responsive-dimensions';

const LayersPage = () => {
  return (
    <View>
      <View style={styles.MainLayerPage}>
        {/* nav */}
        <View style={styles.NavLayerPage}>
          <View style={styles.navpart1}>
            <View style={styles.nav1container}>
              <View style={styles.container1}>
                <Icom1 name="menu" style={styles.menuuicon} />
                <Text style={styles.welcome}>
                  Welcome <Text style={styles.namee}>Name</Text>
                </Text>
              </View>
              <View>
                <Icom2 name="bell" style={styles.bellicon} />
              </View>
            </View>
          </View>
        </View>
        <View style={styles.shareContainer}>
          <View style={styles.sharebox}>
            <View style={styles.shareyourwebsite}>
              <Text style={styles.boldtexttt}>Share your Website</Text>
              <Text style={styles.lighttexttt}>
                Get more students by sharing your website and banners on social
                media
              </Text>
              <View style={styles.viewWebsite}>
                <Text style={styles.websitetextt}>View My Website</Text>
                <View style={styles.sharebtnn}>
                  <Icom2 name="whatsapp" style={styles.whatsappicon} />
                  <Text style={styles.shareee}>Share</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default LayersPage;

const styles = StyleSheet.create({
  MainLayerPage: {
    // borderWidth:2,
    height: '100%',
    width: '100%',
    // backgroundColor:'yellow'
  },
  NavLayerPage: {
    // borderWidth:2,
    height: responsiveHeight(9),
    flexDirection: 'column',
    // gap:5,
    padding: responsiveWidth(5),
    backgroundColor: '#fff',
    // borderWidth:2
  },
  navpart1: {
    borderWidth: 2,
    width: '100%',
    height: responsiveHeight(6),
    // backgroundColor:'#09BFFD',
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  nav1container: {
    flexDirection: 'row',
    width: responsiveWidth(84),
    height: responsiveHeight(5),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  watchvideo: {
    // borderWidth:1,
    fontSize: responsiveFontSize(2),
    color: '#000',
  },
  learntouse: {
    fontSize: responsiveFontSize(1.5),
    color: '#000',
  },

  menuuicon: {
    fontSize: responsiveScreenFontSize(4),
    color: '#e6faff',
  },
  bellicon: {
    color: '#e6faff',
    fontSize: responsiveScreenFontSize(3),
  },
  container1: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  welcome: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.4),
    color: '#000',
  },
  namee: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.4),
    color: '#e6faff',
  },
  shareContainer: {
    borderWidth: 2,
    height: responsiveHeight(22),
    padding: responsiveWidth(2),
  },
  sharebox: {
    // borderWidth:2,
    height: responsiveHeight(18),
    padding: responsiveWidth(2),
    borderBottomWidth: 1,
    borderColor: '#8a8a5c',
  },
  shareyourwebsite: {
    borderWidth: 2,
    padding: responsiveWidth(3),
    borderColor: '#ccccb3',
    borderRadius: 5,
    elevation: 5,
    backgroundColor: '#fff',
    flexDirection: 'column',
    height: responsiveHeight(15),
    gap: '10',
  },
  viewWebsite: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sharebtnn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    width: responsiveWidth(22),
    padding: responsiveHeight(0.5),
    borderRadius: 5,
    justifyContent: 'space-evenly',
  },
  boldtexttt: {
    fontSize: responsiveFontSize(2),
    fontWeight: '600',
    color: '#000',
  },
  lighttexttt: {
    fontSize: responsiveFontSize(1.1),
  },
  websitetextt: {
    fontSize: responsiveFontSize(1.4),
    color: '#000',
  },
  shareee:{
    fontSize: responsiveFontSize(1.3),
    fontWeight: '500',
  },
  whatsappicon:{
    fontSize: responsiveFontSize(1.7),
  },
});

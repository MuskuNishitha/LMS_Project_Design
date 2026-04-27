import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import Icom3 from 'react-native-vector-icons/MaterialIcons';
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icom6 from 'react-native-vector-icons/Octicons';
import Icom7 from 'react-native-vector-icons/AntDesign';
import { responsiveFontSize, responsiveHeight, responsiveScreenFontSize, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/FontAwesome'
import Icon1 from 'react-native-vector-icons/FontAwesome6'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Ionicons'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icom8 from 'react-native-vector-icons/Fontisto';
import Icom9 from 'react-native-vector-icons/MaterialCommunityIcons';

import { useNavigation } from '@react-navigation/native';
const Layers = () => {
  const navigation = useNavigation()
  return (
    <View style={styles.total_containerrrr}>
      <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
      </StatusBar>
      <View style={styles.headerrrrrr}>
        <Pressable onPress={() => navigation.navigate('menuPage')}>
          <View>
            <Icon name="bars" style={styles.barssss} />
          </View>
        </Pressable>
        <View>
          <Text style={styles.student_nameee}>Nishitha Classes</Text>
        </View>
        <View style={styles.notibelll}>
          <Pressable onPress={() => navigation.navigate('notification')}>
            <View>
              <Icom8 name="bell-alt" style={styles.barssss1} />
            </View>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('helpCenter')}>
            <View>
              <Icom9 name="message-text" style={styles.barssss2} />
            </View>
          </Pressable>
        </View>
      </View>
      <View>
        <View style={styles.SubContainer}>
          <View style={styles.subContainerpart1}>
            <View style={styles.websitesharedetails}>
              <View style={styles.textpart1}>
                <Text style={styles.sharetext}>Share Your Website</Text>
                <Text style={styles.moreinfoText}>Get more students by sharing your website and banners on socila media.</Text>
                <View style={styles.viewwebsitetextandbtnn}>
                  <Text style={styles.webtext}>View My Website</Text>
                  <View style={styles.greenbtn}>
                    <Icom2 name="whatsapp" style={styles.appicon} />
                    <Text style={styles.share}>Share</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.subContainerpart2}>
            <Pressable onPress={() => navigation.navigate('getYourOwnApp')}>
              <View style={styles.subCont}>
                <View style={styles.textandiconn}>
                  <View style={styles.mobileicon}>
                    <Icom6 name="device-mobile" style={styles.righticon} />
                  </View>
                  <View style={styles.texttt}><Text style={styles.texT}>Get Your Own App</Text></View>
                  <View style={styles.newbtn}>
                    <Text style={styles.newtextt}>New</Text>
                  </View>
                </View>
                <View style={styles.endingicon}>
                  <Icom1 name="chevron-thin-right" style={styles.righticon} />
                </View>
              </View>
            </Pressable>

            <Pressable onPress={() => navigation.navigate('edit_Your_Website')}>
              <View style={styles.subCont}>
                <View style={styles.textandiconn1}>
                  <View style={styles.mobileicon}>
                    <Icom4 name="edit" style={styles.righticon} />
                  </View>
                  <View style={styles.texttt}><Text style={styles.texT}>Edit Your Website</Text></View>
                  {/* <View style={styles.newbtn}>
                          <Text style={styles.newtextt}>New</Text>
                      </View> */}
                </View>
                <View style={styles.endingicon}>
                  <Icom1 name="chevron-thin-right" style={styles.righticon} />

                </View>

              </View>
            </Pressable>
            {/*  */}
            <Pressable onPress={() => navigation.navigate('posterDesign')}>
              <View style={styles.subCont}>
                <View style={styles.textandiconn1}>
                  <View style={styles.mobileicon}>
                    <Icom7 name="notification" style={styles.righticon} />
                  </View>
                  <View style={styles.texttt}><Text style={styles.texT}>Poster Designs</Text></View>

                </View>
                <View style={styles.endingicon}>
                  <Icom1 name="chevron-thin-right" style={styles.righticon} />

                </View>

              </View>
            </Pressable>
            {/*  */}

          </View>
        </View>
      </View>

      {/* <View style={styles.down_content}>
        <Pressable onPress={() => navigation.navigate('batches')}>
          <View style={styles.insdie_single}>
            <View>
              <Icon2 name="shopping-bag" style={styles.icons_down} />
            </View>
            <View>
              <Text style={styles.content_color}>Batches</Text>
            </View>
          </View>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('mainPage')}>
          <View style={styles.insdie_single}>
            <View>
              <Icon4 name="home" style={styles.icons_down} />
            </View>
            <View>
              <Text style={styles.content_color}>Home</Text>
            </View>
          </View>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('students')}>
          <View style={styles.insdie_single}>
            <View>
              <Icon2 name="users" style={styles.icons_down} />
            </View>
            <View>
              <Text style={styles.content_color}>Students</Text>
            </View>
          </View>
        </Pressable>

        <Pressable onPress={() => navigation.navigate('layers')}>
          <View style={styles.insdie_single}>
            <View>
              <Icom4 name="layers" style={styles.icons_down1} />
            </View>
            <View>
              <Text style={styles.content_color1}>Grow</Text>
            </View>
          </View>
        </Pressable>
        <Pressable onPress={() => navigation.navigate('chatPage')}>
          <View style={styles.insdie_single}>
            <View>
              <Icom5 name="message-text" style={styles.icons_down} />
            </View>
            <View>
              <Text style={styles.content_color}>Chats</Text>
            </View>
          </View>
        </Pressable>
      </View> */}
    </View>


  )
}

export default Layers

const styles = StyleSheet.create({
  MainLayers: {
    borderWidth: 2,
    height: '100%',
    width: '100%',
    backgroundColor: '#fff'
  },
  NavLayers: {
    height: responsiveHeight(9),
    flexDirection: 'column',
    padding: responsiveWidth(5),
    backgroundColor: '#fff',
  },
  navcontainer: {
    flexDirection: 'row',
    width: responsiveWidth(84),
    height: responsiveHeight(5),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navpart: {
    borderWidth: 2,
    width: '100%',
    height: responsiveHeight(6),
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  menuuicon: {
    fontSize: responsiveScreenFontSize(4),
    color: '#e6faff',
  },
  bellicon: {
    color: '#e6faff',
    fontSize: responsiveScreenFontSize(3),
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
  SubContainer: {
    height: responsiveHeight(85),
    padding: responsiveWidth(2),
    flexDirection: 'column',
    gap: 25,
  },
  subContainerpart1: {
    borderColor: '#a3a375',
    height: responsiveHeight(23),
    borderBottomWidth: 1,
    padding: responsiveWidth(2)
  },
  websitesharedetails: {
    borderWidth: 1,
    height: responsiveHeight(20),
    borderRadius: 5,
    elevation: 5,
    backgroundColor: '#ffff',
    borderColor: '#d1e0e0',
    padding: responsiveWidth(2)
  },
  textpart1: {
    flexDirection: 'column',
    padding: responsiveHeight(1.2),
    height: '100%',
    gap: 10,
    marginLeft: responsiveWidth(1)
  },
  sharetext: {
    color: '#000',
    fontSize: responsiveFontSize(2.2),
    fontWeight: '500',
  },
  moreinfoText: {
    fontSize: responsiveFontSize(2.2),
    color: '#000',
    fontWeight: '300'
  },
  viewwebsitetextandbtnn: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  webtext: {
    color: '#000',
    fontSize: responsiveFontSize(1.9),
    color: "#ff6600",
  },
  icons_down1: {
    color: "#0193FD",
    fontWeight: "bold",
    fontSize: responsiveFontSize(2.8)
  },
  content_color1: {
    color: "#0193FD",
    fontWeight: "bold",
    fontSize: responsiveFontSize(1.8)
  },
  greenbtn: {
    borderWidth: 2,
    width: responsiveWidth(23),
    padding: responsiveHeight(0.6),
    borderRadius: 5,
    backgroundColor: '#00e600',
    borderColor: '#00e600',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  },
  share: {
    fontSize: responsiveFontSize(1.5),
    color: '#fff'
  },
  appicon: {
    fontSize: responsiveFontSize(2),
    color: '#fff'
  },
  subContainerpart2: {
    height: responsiveHeight(25),
    padding: responsiveWidth(2),
    flexDirection: 'column',
    gap: 20,
  },
  subCont: {
    height: responsiveHeight(6),
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: responsiveWidth(2)
  },
  textandiconn: {
    gap: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  textandiconn1: {
    flexDirection: 'row',
    gap: 20,
    height: responsiveHeight(6),
    alignItems: 'center'
  },
  endingicon: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  righticon: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: "bold",
    color: '#000',
    alignItems: 'center',
  },
  texT: {
    fontSize: responsiveFontSize(2),
    color: '#000',
    fontWeight: '400'
  },
  texttt: {
    alignItems: "center"
  },
  newbtn: {
    borderWidth: 2,
    width: responsiveWidth(13),
    height: responsiveHeight(3),
    backgroundColor: '#00cc44',
    textAlign: "center",
    alignItems: "center",
    justifyContent: "center",
    borderColor: '#00cc44',
    borderRadius: 5,

  },
  newtextt: {
    fontSize: responsiveFontSize(1.6),
    color: '#fff',
    textAlign: 'center',
  },
  //   footer part
  footerPartt: {
    height: responsiveHeight(8),
    backgroundColor: '#00bdff',
    justifyContent: 'center',
    alignItems: 'center',
    bottom: 65
  },
  footercontainer: {
    width: responsiveWidth(99),
    height: responsiveHeight(6),
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  footerricon: {
    fontSize: responsiveFontSize(2.7),
    color: '#fff',
    padding: responsiveWidth(1),
    textAlign: 'center'
  },
  layersicon: {
    fontSize: responsiveFontSize(2.8),
    color: '#00bdff',
    borderWidth: 1,
    textAlign: 'center',
    width: responsiveWidth(10),
    backgroundColor: '#fff',
    borderColor: '#fff'
  },
  // header
  total_containerrrr: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  headerrrrrr: {
    height: responsiveHeight(7.5),
    width: responsiveWidth(100),
    backgroundColor: "#0193FD",
    display: "flex",
    flexDirection: "row",
    padding: responsiveWidth(4),
    justifyContent: "space-between",
    alignItems: "center"
  },
  student_nameee: {
    color: "#ffff",
    fontSize: responsiveFontSize(2.3),
    fontWeight: "600"
  },
  barssss: {
    color: "#ffff",
    fontSize: responsiveFontSize(2.3),
    fontWeight: "600"
  },
  notibelll: {
    display: "flex",
    gap: 15,
    alignItems: "center",
    flexDirection: "row",
  },
  barssss1: {
    color: "#ffff",
    fontSize: responsiveFontSize(2.5),
    fontWeight: "bold"
  },
  barssss2: {
    color: "#ffff",
    fontSize: responsiveFontSize(2.9),
    paddingTop: responsiveHeight(0.4),
    fontWeight: "bold"
  },
  // down foot
  down_content: {
    height: responsiveHeight(9),
    width: responsiveWidth(100),
    elevation: 6,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: responsiveWidth(2),
    backgroundColor: "#fff"
  },
  icons_down: {
    color: "#000",
    fontSize: responsiveFontSize(2.8)
  },
  content_color: {
    color: "#000",
    fontSize: responsiveFontSize(1.8)
  },
  insdie_single: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    alignItems: "center"
  }
})

import { Modal, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icom from 'react-native-vector-icons/AntDesign';
import Icon from 'react-native-vector-icons/AntDesign'

import Icom1 from 'react-native-vector-icons/Entypo';
import { useNavigation } from '@react-navigation/native'
import { Button } from 'react-native';
const Tests = () => {
  const navigation = useNavigation()
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View>
      <View>
        <View>
          <View>
            <View>
              <View style={styles.navpart2}>
                <Text style={styles.watchvideo}>Watch Help Videos</Text>
                <Text style={styles.learntouse}>Learn to use the app through our videos</Text>
              </View>
            </View>
            {/* body */}
            <View style={styles.bodyPart}>
              <View style={styles.SubContainer}>
                <View style={styles.subpart1}>
                  <View style={styles.box1}>
                    <View>
                      <Text style={styles.batch}>How to assign a test?</Text>
                    </View>
                    <View style={styles.middleLine}></View>

                    <View style={styles.videoo}>
                      <Icom name="play" style={styles.playicon} />
                      <Text style={styles.wtVideo}>watch Video</Text>
                    </View>
                  </View>
                  <View style={styles.box2}>
                    <View>
                      <Text style={styles.batch}>How to use test feature?</Text>
                    </View>
                    <View style={styles.middleLine}></View>

                    <View style={styles.videoo}>
                      <Icom name="play" style={styles.playicon} />
                      <Text style={styles.wtVideo}>watch Video</Text>
                    </View>
                  </View>
                </View>
              </View>
              <View style={styles.SubContainer1}>
                <View style={styles.textpart}>
                  <Text style={styles.firstbatch}>Online Tests</Text>
                  <Text style={styles.createbatch}>
                    Conduct tests  online and evaluate your students preparation
                  </Text>
                </View>
                <Pressable onPress={() =>
                  setModalVisible(true)}>
                  <View style={styles.btnContainer}>
                    <Text style={styles.batchtext}>Assign Test From Library</Text>
                  </View>
                </Pressable>
                <Pressable >
                  <View style={styles.btnContainer_container}>
                    <Text style={styles.batchtext_txt}>Create Your Own Tests</Text>
                  </View>
                </Pressable>
              </View>
              <View>
                <View style={styles.container}>
                  <Button title="Show Modal" onPress={() => setModalVisible(true)} />
                  <Modal
                    animationType="slide"
                    transparent={true}
                    visible={modalVisible}
                    onRequestClose={() => {
                      setModalVisible(!modalVisible);
                    }}
                  >
                    <View style={styles.overlay} />
                    <View style={styles.modalView}>
                      <View style={styles.model_containerr_sub}>
                        <View style={styles.success}>
                          <Icom1 name='cross' style={styles.check_icon} />
                        </View>

                        <View style={styles.inside_content}>
                          <Text style={styles.acc_now}>No Students Added</Text>
                          <Text style={styles.sub_text}>
                            There are no students in the batch Please add students to assign tests.
                          </Text>
                        </View>
                        <View style={styles.flex_content}>
                          <Pressable onPress={() => setModalVisible(false)}>
                            <View>
                              <Text style={styles.cancel_con}>cancel</Text>
                            </View>
                          </Pressable>
                          <Pressable onPress={() => {
                            setModalVisible(false)
                            navigation.navigate('add_Students')
                          }}>
                            <View>
                              <Text style={styles.add_studentss}>Add Students</Text>
                            </View>
                          </Pressable>
                        </View>
                      </View>
                    </View>
                  </Modal>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View >
  )
}

export default Tests


const styles = StyleSheet.create({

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
  headercon: {
    height: responsiveHeight(7),
    width: responsiveWidth(100),
    backgroundColor: "#0193FD",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    paddingLeft: responsiveWidth(4)

  },
  arrow_iconsss: {
    color: "#fff",
    fontSize: responsiveFontSize(2.5),
    fontWeight: "500"
  },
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
  },
  MainVideoPage: {
    height: '100%',
    width: '100%',
  },
  NavVideoPage: {
    height: responsiveHeight(16),
    flexDirection: 'column',
    padding: responsiveWidth(5),
    backgroundColor: '#fff',
  },
  navpart1: {
    borderWidth: 2,
    width: '100%',
    height: responsiveHeight(6),
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  navpart2: {
    marginTop: responsiveHeight(1),
    width: '100%',
    height: responsiveHeight(8),
    borderColor: '#e6e6e6',
    borderBottomWidth: 1,
    flexDirection: 'column',
    justifyContent: 'space-around',
    padding: responsiveWidth(1.5),
    paddingLeft: responsiveWidth(3),
  },
  nav1container: {
    flexDirection: "row",
    width: responsiveWidth(84),
    height: responsiveHeight(5),
    alignItems: "center",
    justifyContent: 'space-between'
  },
  watchvideo: {
    fontSize: responsiveFontSize(2),
    color: '#000',
    fontWeight: "500"
  },
  learntouse: {
    fontSize: responsiveFontSize(1.8),
    color: '#000'
  },

  menuuicon: {
    fontSize: responsiveFontSize(4),
    color: '#e6faff'
  },
  bellicon: {
    color: '#e6faff',
    fontSize: responsiveFontSize(3),

  },
  container1: {
    flexDirection: 'row',
    alignItems: "center",
    gap: 10,
  },
  welcome: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.4),
    color: '#000'
  },
  namee: {
    fontWeight: '600',
    fontSize: responsiveFontSize(2.4),
    color: '#e6faff'
  },
  SubContainer: {

    width: '100%',
    height: responsiveHeight(25),
    borderColor: '#d6d6c2',
    borderBottomWidth: 1,
    padding: responsiveWidth(2),
    flexDirection: 'column',
  },
  SubContainer1: {
    width: '100%',
    height: responsiveHeight(40),
    padding: responsiveWidth(2),
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20
  },
  textpart: {
    gap: 10,
  },
  subpart1: {
    height: '100%',
    marginTop: responsiveHeight(2),
    flexDirection: 'row',
    justifyContent: 'space-evenly'
  },
  box1: {
    borderWidth: 1,
    width: responsiveWidth(43),
    height: responsiveHeight(20),
    borderRadius: 8,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    backgroundColor: '#b30000',
    borderColor: "#b30000",
    padding: responsiveWidth(1.5)
  },
  box2: {
    borderWidth: 1,
    width: responsiveWidth(43),
    height: responsiveHeight(20),
    borderRadius: 8,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
    padding: responsiveWidth(1.5)
  },
  videoo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  middleLine: {
    borderWidth: 1,
    width: responsiveWidth(37),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#fff',
    height: responsiveHeight(0.2),
    backgroundColor: '#FFF'
  },
  batch: {
    color: '#fff',
    fontSize: responsiveFontSize(2.1)
  },
  playicon: {
    fontSize: responsiveFontSize(2),
    color: "#000"
  },
  wtVideo: {
    fontSize: responsiveFontSize(1.9),
    color: "#fff"
  },
  subpart2: {
    borderWidth: 2,
  },
  btnContainer: {
    borderWidth: 2,
    width: responsiveWidth(70),
    height: responsiveHeight(6.8),
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#ffff',
    borderColor: '#00bdff',
  },
  btnContainer_container: {
    borderWidth: 2,
    width: responsiveWidth(70),
    height: responsiveHeight(6.8),
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
  },
  batchtext: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.8),
    color: '#00bdff',
    fontWeight: "500"

  },
  batchtext_txt: {
    textAlign: 'center',
    fontSize: responsiveFontSize(1.8),
    color: '#fff',
    fontWeight: "500"

  },
  firstbatch: {
    fontSize: responsiveFontSize(2.3),
    fontWeight: "600",
    color: '#000',
    textAlign: "center",
  },
  createbatch: {
    fontSize: responsiveFontSize(1.8),
    color: "#000",
    textAlign: "center",
    fontWeight: "300"
  },
  bodyPart: {
    height: responsiveHeight(75),
    width: '100%',
    backgroundColor: '#fff'
  },
  SubContainer3: {
    height: responsiveHeight(6),
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: responsiveWidth(3)
  },
  plusiconContainerr: {
    borderWidth: 2,
    width: responsiveHeight(6),
    height: responsiveHeight(6),
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    borderRadius: responsiveHeight(3),
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
  },
  plusicon: {
    fontSize: responsiveFontSize(3),
    color: '#e6faff',
    alignItems: 'center',
    justifyContent: 'center'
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

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  conteinrrrr: {
    width: "100%",
    height: responsiveHeight(9),
    display: "flex",
    alignItems: "flex-end",
    backgroundColor: "#ffff",
    borderRadius: 10,
  },
  cross: {
    color: "#000",
    fontSize: responsiveFontSize(3.4),
    marginRight: responsiveWidth(1),
    marginTop: responsiveWidth(1)
  },
  // modalView: {
  //     position: 'absolute',
  //     top: '50%',
  //     left: '50%',
  //     marginLeft: -170,
  //     marginTop: -180,
  //     width: responsiveWidth(80),
  //     height: responsiveHeight(36),
  //     backgroundColor: 'white',
  //     borderRadius: 10,
  //     alignItems: 'center',
  //     elevation: 5,
  // },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    color: "#000"
  },
  skippin_content: {
    gap: 11,
  },
  sub_containrr: {
    height: responsiveHeight(25),
    width: "100%",
    backgroundColor: "#fff",
    gap: 25,
    alignItems: "center",
    justifyContent: "center"
  },
  account_setup: {
    color: "#000",
    textAlign: "center",
    fontWeight: "400",
    fontSize: responsiveFontSize(2.2)
  },
  continue: {
    color: "#fff",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "500"
  },
  btn_sub_Con: {
    height: responsiveHeight(5),
    width: responsiveWidth(70),
    backgroundColor: "#0193FD",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center"
  },
  modalView: {
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center"
  },
  model_containerr_sub: {
    height: responsiveHeight(33),
    width: responsiveWidth(85),
    backgroundColor: "#ffff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 30,
    elevation: 5,
  },
  success: {
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    borderRadius: responsiveHeight(3),
    backgroundColor: "#ff0000",
    alignItems: "center",
    justifyContent: "center"
  },
  failuree: {
    height: responsiveHeight(10),
    width: responsiveHeight(10),
    borderRadius: responsiveHeight(5),
    backgroundColor: "#FF0000",
    alignItems: "center",
    justifyContent: "center"
  },
  check_icon: {
    color: "#ffff",
    fontSize: responsiveFontSize(4),
    fontWeight: "bold"
  },
  inside_content: {
    alignItems: "center",
    gap: 10,
  },
  acc_now: {
    fontSize: responsiveFontSize(2.2),
    fontWeight: "400",
    color: "#000"
  },
  sub_text: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: "400",
    color: "#a6a6a6",
    textAlign: "center"
  },
  okay_btn: {
    height: responsiveHeight(5.5),
    width: responsiveWidth(20),
    borderWidth: 1,
    borderRadius: 3,
    borderColor: "#a6a6a6",
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center"
  },
  okay_contenttt: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "bold"
  },
  inside_imagee: {
    height: responsiveHeight(10),
    width: responsiveWidth(20),
  },
  cancel_con: {
    color: "#ff0000",
    fontSize: responsiveFontSize(1.9),
    textTransform: "uppercase",
    fontWeight: "500"
  },
  flex_content: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    // justifyContent:"space-between",
    gap: 40,
    // justifyContent:"space-between"
  },
  add_studentss: {
    color: "#0197FD",
    fontSize: responsiveFontSize(1.9),
    textTransform: "uppercase",
    fontWeight: "500"
  }
})
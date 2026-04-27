import { useNavigation } from '@react-navigation/native';
import * as React from 'react';
import { Pressable, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import RBSheet from 'react-native-raw-bottom-sheet';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import Icom from 'react-native-vector-icons/AntDesign';
import Icon from 'react-native-vector-icons/AntDesign'
import Icom1 from 'react-native-vector-icons/Entypo';
import Icon2 from 'react-native-vector-icons/Octicons';
import Icon3 from 'react-native-vector-icons/Feather';
import Icon4 from 'react-native-vector-icons/Fontisto';
import Icon5 from 'react-native-vector-icons/Feather';
import Icon6 from 'react-native-vector-icons/FontAwesome';


const StudyMaterial = () => {
  const [selectedTab, setSelectedTab] = React.useState('home');
  const navigation = useNavigation()
  const addContent = React.useRef()
  const addVideo = React.useRef()
  return (
    <View>
      <View>
        <View style={styles.navpart2}>
          <Text style={styles.watchvideo}>Watch Help Videos</Text>
          <Text style={styles.learntouse}>Learn to use the app through our videos</Text>
        </View>
      </View>
      <View style={styles.bodyPart}>
        <View style={styles.SubContainer}>
          <View style={styles.subpart1}>
            <View style={styles.box1}>
              <View>
                <Text style={styles.batch}>What is Study material?</Text>
              </View>
              <View style={styles.middleLine}></View>

              <View style={styles.videoo}>
                <Icom name="play" style={styles.playicon} />
                <Text style={styles.wtVideo}>watch Video</Text>
              </View>
            </View>
            <View style={styles.box2}>
              <View>
                <Text style={styles.batch}>How to upload Study Material ?</Text>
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
            <Text style={styles.firstbatch}>Add Study Material</Text>
            <Text style={styles.createbatch}>Give your students a flavour of how you teach Click to uploard FREE Study Material
            </Text>
          </View>
          <Pressable onPress={() => addContent.current.open()}>
            <View style={styles.btnContainer}>
              <Text style={styles.batchtext}>Add content</Text>
            </View>
          </Pressable>
        </View>
        <Pressable>
          <View style={styles.SubContainer3_content}>
            <Pressable onPress={() => addContent.current.open()}>
              <View style={styles.plusiconContainerr}>
                <Icom1 name="plus" style={styles.plusicon} />
              </View>
            </Pressable>
          </View>
        </Pressable>
      </View>

      {/* Add Content RBsheet */}
      <RBSheet
        ref={addContent}
        height={300}
        openDuration={350}
        draggable={true}
        customStyles={{
          wrapper: {
            backgroundColor: 'rgba(0,0,0,.6)',
          },
          draggableIcon: {
            backgroundColor: '#EFEEF3',
          },
          container: {
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          },
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}>
        <View style={{ height: '100%', alignItems: "center", }}>
          <View style={styles.content_above}>
            <View style={styles.sub_containerrr}>
              <Pressable onPress={() => {
                addContent.current.close()
                navigation.navigate('addFromLibrary')
              }}>
                <View style={styles.content_pro}>
                  <View>
                    <Icon name="pluscircleo" style={styles.filetext} />
                  </View>
                  <View>
                    <Text style={styles.add_new}>Add from Library</Text>
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => {
                addContent.current.close()
                navigation.navigate('createFolder')
              }}>
                <View style={styles.content_pro}>
                  <View>
                    <Icon6 name="file-text-o" style={styles.filetext} />
                  </View>
                  <View>
                    <Text style={styles.add_new}>Create Floder</Text>
                  </View>
                </View>
              </Pressable>

              <View style={styles.content_pro}>
                <View>
                  <Icon3 name="file" style={styles.filetext} />
                </View>
                <View>
                  <Text style={styles.add_new}>Upload Document</Text>
                </View>
              </View>
              <View style={styles.content_pro}>
                <View>
                  <Icon6 name="file-photo-o" style={styles.filetext} />
                </View>
                <View>
                  <Text style={styles.add_new}>Upload Photos</Text>
                </View>
              </View>
              <Pressable onPress={() => {
                addContent.current.close()
                navigation.navigate('add_Link')
              }}>
                <View style={styles.content_pro}>
                  <View>
                    <Icon name="link" style={styles.filetext} />
                  </View>
                  <View>
                    <Text style={styles.add_new}>Add Link</Text>
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => {
                addContent.current.close()
                navigation.navigate('add_Link')
              }}>
                <View style={styles.content_pro}>
                  <View>
                    <Icon5 name="youtube" style={styles.filetext} />
                  </View>
                  <View>
                    <Text style={styles.add_new}>Add YouTube Video</Text>
                  </View>
                </View>
              </Pressable>
            </View>
          </View>
          {/* <View style={styles.cancel_containerr}>
            <Pressable onPress={() => addContent.current.close()}>
              <Text style={styles.cancel_Com}>
                Cancel
              </Text>
            </Pressable>
          </View> */}
        </View>
      </RBSheet>

    </View>
  )
}

export default StudyMaterial

const styles = StyleSheet.create({
  total_conatiner: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#ffff',
    elevation: 3,
    height: responsiveHeight(8),
    gap: 10,
    width: responsiveWidth(100)
  },
  tab: {
    padding: 10,
    width: responsiveWidth(50),
    height: responsiveHeight(8),
    borderBottomWidth: 4,
    borderColor: "#0193FD",
    display: "flex",
    gap: 10,
    alignItems: "center",
    justifyContent: "center"

  },
  new_tab: {
    padding: 10,
    width: responsiveWidth(50),
    height: responsiveHeight(8),
    display: "flex",
    gap: 10,
    alignItems: "center",
    justifyContent: "center"

  },
  tabText: {
    color: 'black',
    fontSize: 16,
    textTransform: "uppercase",
    width: responsiveWidth(50),
    textAlign: "center"
  },
  activeTabText: {
    color: '#0193FD',
    fontSize: 16,
    textTransform: "uppercase",
    textAlign: "center",
    fontWeight: 'bold',
  },
  disabledTabText: {
    color: 'gray',
    fontSize: 16,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  color_content: {
    color: "#000"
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
  settingcontent: {
    color: "#fff",
    fontSize: responsiveFontSize(2.3),
    fontWeight: '500'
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
    borderColor: '#8a8a5c',
    borderBottomWidth: 1,
    flexDirection: 'column',
    justifyContent: 'space-around',
    padding: responsiveWidth(1.5),
    paddingLeft: responsiveWidth(3),
  },
  nav1container: {
    flexDirection: "row",
    width: responsiveWidth(20),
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
    fontSize: responsiveFontSize(1.5),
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
  SubContainer3_content: {
    width: responsiveWidth(100),
    height: responsiveHeight(5),
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "flex-end",
    paddingRight: responsiveWidth(3)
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
    gap: 40
  },
  textpart: {
    gap: 10,
  },
  subpart1: {
    height: '100%',
    gap: 15,
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: 'space-evenly'
  },
  box1: {
    borderWidth: 1,
    width: responsiveWidth(43),
    height: responsiveHeight(20),
    borderRadius: 8,
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    backgroundColor: '#ff751a',
    borderColor: "#ff751a",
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
    marginTop: responsiveHeight(3),
    borderWidth: 2,
    width: responsiveWidth(80),
    height: responsiveHeight(7),
    justifyContent: 'center',
    borderRadius: 5,
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
  },
  batchtext: {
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
    height: responsiveHeight(18),
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: responsiveWidth(3)
  },
  plusiconContainerr: {
    borderWidth: 2,
    width: responsiveWidth(12),
    height: responsiveHeight(6),
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    borderRadius: 100,
    backgroundColor: '#00bdff',
    borderColor: '#00bdff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  plusicon: {
    fontSize: responsiveFontSize(3),
    color: '#e6faff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  videos: {
    height: responsiveHeight(85),
    width: responsiveWidth(100),
    backgroundColor: "#f2f2f2"
  },
  container_sub: {
    height: responsiveHeight(20),
    width: responsiveWidth(100),
    borderWidth: 1,
    borderColor: "#e6e6e6",
    backgroundColor: "#fff",
    elevation: 5,
  },
  to_flexx_content: {
    height: "100%",
    paddingLeft: responsiveWidth(2),
    width: "100%",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  to_make_circle: {
    height: responsiveHeight(14),
    width: responsiveHeight(14),
    borderRadius: responsiveHeight(7),
    backgroundColor: "#e6e6e6",
    borderWidth: 1,
    borderColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center"
  },
  iconyou: {
    color: "#000",
    fontSize: responsiveFontSize(6)
  },
  iconyou1: {
    color: "#000",
    fontSize: responsiveFontSize(10)
  },
  youtube: {
    height: responsiveHeight(24),
    width: responsiveHeight(24),
    borderRadius: responsiveHeight(12),
    backgroundColor: "#ffff",
    borderWidth: 1,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  content_video: {
    color: "#000",
    fontSize: responsiveHeight(2.8),
    fontWeight: "600"
  },
  content: {
    color: "#000",
    fontSize: responsiveFontSize(2.1),
    textAlign: "center",
  },
  give_fivet: {
    width: responsiveWidth(60),
    gap: 10,
    justifyContent: "center",
  },
  give_fivet1: {
    width: responsiveWidth(40),
    justifyContent: "center",
    alignItems: "center"
  },
  color_video: {
    color: "#000",
    fontSize: responsiveFontSize(2),
    fontWeight: "600"
  },
  btn_Add: {
    height: responsiveHeight(5),
    width: responsiveWidth(20),
    borderRadius: 5,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0193FD",
  },
  inside_btn: {
    color: "#fff",
    textTransform: "uppercase",
    fontSize: responsiveFontSize(1.8),
    fontWeight: "600"
  },
  down_contents: {
    height: responsiveHeight(65),
    width: responsiveWidth(100),
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
  },
  insdie_down: {
    gap: 30,
    alignItems: "center",
    justifyContent: "center"
  },

  content_above: {
    // height: responsiveHeight(28),
    height: "100%",
    width: responsiveWidth(90),
    backgroundColor: "#ffff",
    // borderBottomWidth: 1.5,
    borderColor: "#cccccc"
  },
  content_above_addd: {
    // height: responsiveHeight(11),
    width: responsiveWidth(90),
    backgroundColor: "#ffff",
    borderBottomWidth: 1.5,
    borderColor: "#cccccc"
  },
  sub_containerrr: {
    padding: responsiveWidth(1),
    gap: 25,
  },
  sub_containerrr_Addd: {
    padding: responsiveWidth(1),
    gap: 25,
  },
  content_pro: {
    display: "flex",
    flexDirection: "row",
    gap: 13,
    alignItems: "center"
  },
  content_pro_addd: {
    display: "flex",
    flexDirection: "row",
    gap: 13,
    alignItems: "center"
  },
  filetext: {
    fontSize: responsiveFontSize(2.3),
    color: "#000"
  },
  filetext_add: {
    fontSize: responsiveFontSize(2.3),
    color: "#000"
  },
  add_new: {
    color: "#000",
    fontSize: responsiveFontSize(1.8)
  },
  add_new_add: {
    color: "#000",
    fontSize: responsiveFontSize(1.9)
  },
  cancel_Com: {
    color: "#FF0000",
    fontWeight: "500",
    textAlign: "center",
    fontSize: responsiveFontSize(1.9),
    textTransform: "uppercase"
  },
  cancel_containerr: {
    height: responsiveHeight(5.5),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center"
  },
  cancel_containerr_video: {
    height: responsiveHeight(5),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center"
  },
})
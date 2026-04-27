import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Entypo'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon4 from 'react-native-vector-icons/Feather'
import Icon5 from 'react-native-vector-icons/Octicons'
import { useNavigation } from '@react-navigation/native'
import RBSheet from 'react-native-raw-bottom-sheet'
const FillStudent = () => {
  const student_details = useRef()
  const add_student = useRef()
  const navigation = useNavigation()
  const [show_Btn, setShow_Btn] = useState(false)
  return (
    <View>
      <View>
        <View style={styles.batches}>
          <View style={styles.to_flex_container_batch}>
            <Text style={styles.text_number}>Students</Text>
            <Text style={styles.batches_text}>(2)</Text>
          </View>
          <Pressable onPress={() => setShow_Btn(!show_Btn)}>
            <View>
              <Icon name="barchart" style={styles.bar_Chat} />
            </View>
          </Pressable>
        </View>
        {
          show_Btn ? (<>
            <View style={styles.container_to_flex}>
              <View style={styles.containerr_sub}>
                <View>
                  <Text style={styles.batch_name}>Recently Joined</Text>
                </View>
                <View>
                  <Text style={styles.recetly_created}>Name(A-Z)</Text>
                </View>

              </View>
            </View>
          </>) : (<></>)
        }
        <View style={styles.scroll_top}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.inside_content}>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle}>
                      <Text style={styles.startin_name}>N</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Nishuu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle1}>
                      <Text style={styles.startin_name}>D</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Deekshu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle2}>
                      <Text style={styles.startin_name}>A</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Anu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle}>
                      <Text style={styles.startin_name}>N</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Nishuu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle1}>
                      <Text style={styles.startin_name}>D</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Deekshu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle}>
                      <Text style={styles.startin_name}>N</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Nishuu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle1}>
                      <Text style={styles.startin_name}>D</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Deekshu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle2}>
                      <Text style={styles.startin_name}>A</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Anu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle}>
                      <Text style={styles.startin_name}>N</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Nishuu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
              <Pressable onPress={() => student_details.current.open()}>
                <View style={styles.oner_person}>
                  <View style={styles.conatier_flexxx}>
                    <View style={styles.color_circle1}>
                      <Text style={styles.startin_name}>D</Text>
                    </View>
                    <View>
                      <View><Text style={styles.content_namee}>Deekshu</Text></View>
                      <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                    </View>
                  </View>
                  <View>
                    <Icon1 name="dots-three-vertical" style={styles.doots} />
                  </View>
                </View>
              </Pressable>
            </View>
          </ScrollView>
        </View>
        <View style={styles.down_Content}>
          <Pressable onPress={() => navigation.navigate('add_To_Batches_Students')}>
            <View style={styles.batch_btn}>
              <Text style={styles.text_Adddd}>Add to Batches</Text>
            </View>
          </Pressable>
          <Pressable onPress={() => add_student.current.open()}>
            <View style={styles.batch_content}>
              <Text style={styles.invite_studenttt}>Invite Students</Text>
            </View>
          </Pressable>

        </View>
        <RBSheet
          ref={student_details}
          height={340}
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
          <View style={{ height: '100%' }}>
            <View style={styles.top_container_sub}>
              <View style={styles.toflex_c}>
                <View style={styles.container_sub}>
                  <Text style={styles.star_lett}>A</Text>
                </View>
                <View>
                  <View>
                    <Text style={styles.star_na}>Anu</Text></View>
                  <View>
                    <Text style={styles.any_batch}>Not in Any Batch</Text></View>
                </View>
              </View>
              <View>
                <Icon2 name='arrow-forward-ios' style={styles.arroww_ledt} />
              </View>
            </View>
            <View>
              <View><Text style={styles.actionsss}>ACTIONS</Text></View>
              <View style={styles.exactly_centerr}>
                <View style={styles.center_conatinerr}>

                  {/* add_To_Batches */}
                  <Pressable onPress={() => {
                    student_details.current.close()
                    navigation.navigate('add_To_Batches')
                  }}>
                    <View style={styles.total_flexx}>
                      <View style={styles.dis_content}>
                        <Icon name='pluscircleo' style={styles.circle_plus} />
                        <Text style={styles.add_to_bat}>Add to Batch</Text>
                      </View>
                      <View>
                        <Icon2 name='arrow-forward-ios' style={styles.arroww_ledt} />
                      </View>
                    </View>
                  </Pressable>
                  <View style={styles.total_flexx}>
                    <View style={styles.dis_content}>
                      <Icon4 name='phone-call' style={styles.circle_plus} />
                      <Text style={styles.add_to_bat}>Call</Text>
                    </View>
                    <View>
                      <Icon2 name='arrow-forward-ios' style={styles.arroww_ledt} />
                    </View>
                  </View>
                  <View style={styles.total_flexx}>
                    <View style={styles.dis_content}>
                      <Icon3 name='delete-outline' style={styles.circle_plus} />
                      <Text style={styles.add_to_bat}>Remove from App</Text>
                    </View>
                    <View>
                      <Icon2 name='arrow-forward-ios' style={styles.arroww_ledt} />
                    </View>
                  </View>
                </View>
                <Pressable onPress={() => student_details.current.close()}>
                  <View style={styles.center_text}>
                    <Text style={styles.cancel_text}>Cancel</Text>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>
        </RBSheet>
        <RBSheet
          ref={add_student}
          height={320}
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
          <View style={{ height: '100%' }}>
            <View style={styles.container_spacess}>
              <View style={styles.containetrr}>
                <View style={styles.inside_containerrr}>
                  <View>
                    <Icon3 name="whatsapp" style={styles.whatsapp_icon} />
                  </View>
                  <View>
                    <Text style={styles.to_large_content}>Add from whatsapp</Text>
                    <Text style={styles.normal_content}>whatsapp message will be sent to Students</Text>
                  </View>
                </View>
                <View>
                  <Icon2 name="keyboard-arrow-right" style={styles.arrowiconnn} />
                </View>
              </View>
              <Pressable
                onPress={() => {
                  add_student.current.close()
                  navigation.navigate('addStudentFromPhone')
                }
                }>
                <View style={styles.containetrr}>
                  <View style={styles.inside_containerrr}>
                    <View>
                      <Icon5 name="device-mobile" style={styles.whatsapp_icon_con} />
                    </View>
                    <View>
                      <Text style={styles.to_large_content}>Add from Phone Contacts</Text>
                      <Text style={styles.normal_content}>SMS message will be sent to students</Text>
                    </View>
                  </View>
                  <View>
                    <Icon2 name="keyboard-arrow-right" style={styles.arrowiconnn} />
                  </View>
                </View>
              </Pressable>

              <Pressable onPress={() => {
                add_student.current.close()
                navigation.navigate('add_Manually')
              }
              }
              >
                <View style={styles.containetrr}>
                  <View style={styles.inside_containerrr}>
                    <View>
                      <Icon name="pluscircleo" style={styles.whatsapp_icon_con} />
                    </View>
                    <View>
                      <Text style={styles.to_large_content}>Add Manually</Text>
                      <Text style={styles.normal_content}>SMS message will be sent to students</Text>
                    </View>
                  </View>
                  <View>
                    <Icon2 name="keyboard-arrow-right" style={styles.arrowiconnn} />
                  </View>
                </View>
              </Pressable>

            </View>
            <Pressable onPress={() => add_student.current.close()}>
              <View style={styles.canel_center}>
                <Text style={styles.cancel_onee}>Cancel</Text>
              </View>
            </Pressable>
          </View>
        </RBSheet>
      </View>
    </View>
  )
}

export default FillStudent

const styles = StyleSheet.create({
  batches: {
    height: responsiveHeight(5),
    width: responsiveWidth(100),
    backgroundColor: "#f2f2f2",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: responsiveWidth(2)
  },
  to_flex_container_batch: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  text_number: {
    color: "#000",
    fontSize: responsiveFontSize(1.8),
    textTransform: "uppercase"
  },
  inside_containerrr: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },
  batches_text: {
    color: "#000",
    fontSize: responsiveFontSize(1.8),
    textTransform: "uppercase"
  },
  bar_Chat: {
    color: "#000",
    fontSize: responsiveFontSize(2.7)
  },
  wid_banerr: {
    height: responsiveHeight(28),
    width: responsiveWidth(93),
    borderRadius: 5,
    resizeMode: "cover"
  },
  scroll_top: {
    height: responsiveHeight(70),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  inside_content: {
    height: "100%",
    width: "100%",
    gap: 9,
  },
  oner_person: {
    height: responsiveHeight(9),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: responsiveWidth(2),
    elevation: 2,
  },
  conatier_flexxx: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    alignItems: "center"
  },
  color_circle: {
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    backgroundColor: "#009900",
    borderRadius: responsiveHeight(2.5),
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  color_circle1: {
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    backgroundColor: "#ff3333",
    borderRadius: responsiveHeight(2.5),
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  color_circle2: {
    height: responsiveHeight(5),
    width: responsiveHeight(5),
    backgroundColor: "#6666ff",
    borderRadius: responsiveHeight(2.5),
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  container_sub: {
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    backgroundColor: "#6666ff",
    borderRadius: responsiveHeight(3),
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  star_lett: {
    color: "#ffff",
    textAlign: "center",
    fontWeight: "400",
    fontSize: responsiveFontSize(2.3)
  },
  startin_name: {
    color: "#ffff",
    textAlign: "center",
    fontWeight: "400",
    fontSize: responsiveFontSize(2.3)
  },
  star_na: {
    color: "#000",
    fontWeight: "400",
    fontSize: responsiveFontSize(2.2)
  },
  content_namee: {
    color: "#000",
    fontSize: responsiveFontSize(1.9)
  },
  status_not: {
    color: "#000",
    fontSize: responsiveFontSize(1.5)
  },
  any_batch: {
    color: "#ff0000",
    fontSize: responsiveFontSize(1.6)
  },
  doots: {
    color: "#000",
    fontSize: responsiveFontSize(2.4)
  },
  down_Content: {
    height: responsiveHeight(9),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    alignItems: "center"
  },
  
  batch_btn: {
    height: responsiveHeight(6.5),
    width: responsiveWidth(46),
    borderWidth: 1,
    borderBottomWidth: 3,
    borderColor: "#0193FD",
    alignItems: "center",
    backgroundColor: "#ffff",
    justifyContent: "center",
    borderRadius: 5,
  },
  batch_content: {
    height: responsiveHeight(6.8),
    width: responsiveWidth(46),
    borderWidth: 1,
    borderColor: "#0193FD",
    alignItems: "center",
    backgroundColor: "#0193FD",
    justifyContent: "center",
    borderRadius: 5,
  },
  text_Adddd: {
    color: "#0193FD",
    fontSize: responsiveFontSize(2),
    fontWeight: "600"
  },
  invite_studenttt: {
    color: "#ffff",
    fontSize: responsiveFontSize(2),
    fontWeight: "600"
  },
  container_to_flex: {
    width: responsiveWidth(100),
    display: "flex",
    alignItems: "flex-end",
    position: "absolute",
    top: responsiveHeight(4.6),
    zIndex: 999,
  },
  containerr_sub: {
    height: responsiveHeight(10),
    width: responsiveWidth(38),
    backgroundColor: "#ffff",
    justifyContent: "center",
    gap: 10,
    padding: responsiveWidth(2.4),
    elevation: 10,
  },
  batch_name: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "400"
  },
  recetly_created: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "400"
  },
  arroww_ledt: {
    fontSize: responsiveFontSize(1.9),
    color: "#000"
  },
  toflex_c: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
  },
  top_container_sub: {
    height: responsiveHeight(8.4),
    width: responsiveWidth(100),
    backgroundColor: "#f2f2f2",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveWidth(5)
  },
  circle_plus: {
    color: "#000",
    fontSize: responsiveFontSize(2.2)
  },
  add_to_bat: {
    color: "#000",
    fontSize: responsiveFontSize(1.9)
  },
  dis_content: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  total_flexx: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    height: responsiveHeight(4.8),
    borderBottomWidth: 1,
    borderColor: "#e6e6e6",
    justifyContent: "space-between"
  },
  actionsss: {
    color: "#000",
    fontSize: responsiveFontSize(1.7),
    padding: responsiveWidth(1.6),
    paddingLeft: responsiveWidth(4)
  },
  center_conatinerr: {
    width: responsiveWidth(90),
    height: responsiveHeight(19),
    backgroundColor: "#ffff",
    gap: 14,
  },
  exactly_centerr: {
    alignItems: "center",
    justifyContent: "center"
  },
  center_text: {
    width: responsiveWidth(100),
    height: responsiveHeight(4),
    alignItems: "center",
    justifyContent: "center"
  },
  cancel_text: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: "500",
    color: "#ff0000"
  },
  container_spacess: {
    marginTop: responsiveHeight(0.5),
    height: responsiveHeight(28),
    backgroundColor: "#ffff",
    justifyContent: "space-between"
  },

  how_students: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: "bold",
    color: "#000"
  },
  it_easy: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: "300",
    color: "#000"
  },
  sub_contenttt: {
    width: responsiveWidth(73),
    padding: responsiveWidth(1.8),
    backgroundColor: "#ffff",
    height: "100%",
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    // borderRadius:5,
    borderRightWidth: 2,
    borderColor: "#e6e6e6"
  },
  sub_text: {
    height: responsiveHeight(20),
    alignItems: "center",

    justifyContent: "center",
    backgroundColor: "#ffff"
  },
  to_make_circle: {
    height: responsiveHeight(13),
    width: responsiveWidth(95),
    borderRadius: 10,
    backgroundColor: "#ffff",
    elevation: 8,
    display: "flex",
    flexDirection: "row",
    alignItems: "center"
  },
  imges: {
    width: responsiveWidth(20),
    height: responsiveHeight(10),
    resizeMode: "contain"
  },
  center_c: {
    alignItems: "center",
    justifyContent: "center"
  },
  dis_content: {
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  help_vi: {
    color: "#0193FD",
    fontSize: responsiveFontSize(1.9)
  },
  whatsapp_icon: {
    fontSize: responsiveFontSize(2.5),
    color: "#25D366"
  },
  whatsapp_icon_con: {
    fontSize: responsiveFontSize(2.3),
    color: "#000"
  },
  to_large_content: {
    fontSize: responsiveFontSize(1.8),
    fontWeight: "600",
    color: "#000"
  },
  normal_content: {
    fontSize: responsiveFontSize(1.7),
    // fontWeight: "600",
    color: "#000"
  },
  arrowiconnn: {
    fontSize: responsiveFontSize(3.3),
    fontWeight: "600",
    color: "#000"
  },
  containetrr: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: responsiveWidth(3),
    elevation: 1,
  },
  canel_center: {
    height: responsiveHeight(6),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center",
    borderTopWidth: 1,
    borderColor: "#e6e6e6"
  },
  cancel_onee: {
    color: "#ff0000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "600"
  }
})
import { Image, Pressable, StatusBar, StyleSheet, Modal, Text, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native'
import Icon2 from 'react-native-vector-icons/FontAwesome'
import Icon3 from 'react-native-vector-icons/Feather'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { TextInput } from 'react-native'
import { Checkbox, RadioButton } from 'react-native-paper'
import { Portal, Button, PaperProvider } from 'react-native-paper';
const AddStudentFromPhone = () => {
  const navigation = useNavigation()
  const [search, setSearch] = useState()
  const [checked, setChecked] = useState(false)
  const [modalVisible, setModalVisible] = useState(false);
  return (
    <View>
      <View style={styles.total_containerrrr}>
        <StatusBar backgroundColor={"#0177cb"} barStyle={"light-content"}>
        </StatusBar>
        <View style={styles.headercon}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon1 name="cross" style={styles.arrow_iconsss} />
            </View>
          </Pressable>
          <View><Text style={styles.settingcontent}>Add Students</Text></View>
        </View>
        <View>
          <View style={styles.to_make_centerrrr}>
            <View style={styles.search_container}>
              <View>
                <Icon2 name="search" style={styles.searicon} />
              </View>
              <View>
                <TextInput
                  placeholder='Search By Name'
                  style={styles.searchinputtt}
                  placeholderTextColor={"#000"}
                />
              </View>
            </View>
          </View>
        </View>
        <Pressable onPress={() => setModalVisible(true)} style={styles.circle_containerr}>
          <View>
            <Icon name="check" style={styles.checkk_c} />
          </View>
        </Pressable>


        {
          checked ? (<>
            <View style={styles.heightcontainerr}>
              <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                <View style={styles.inside_container_scroll}>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle}>
                        <Text style={styles.contact_letterstrat}>N</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Nishuuu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle1}>
                        <Text style={styles.contact_letterstrat}>D</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Deekshu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle}>
                        <Text style={styles.contact_letterstrat}>N</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Nishuuu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle1}>
                        <Text style={styles.contact_letterstrat}>D</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Deekshu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle}>
                        <Text style={styles.contact_letterstrat}>N</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Nishuuu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle1}>
                        <Text style={styles.contact_letterstrat}>D</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Deekshu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle}>
                        <Text style={styles.contact_letterstrat}>N</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Nishuuu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle1}>
                        <Text style={styles.contact_letterstrat}>D</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Deekshu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle}>
                        <Text style={styles.contact_letterstrat}>N</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Nishuuu</Text>
                    </View>
                  </View>
                  <View style={styles.height_cont}>
                    <View>
                      <View style={styles.conatctCircle1}>
                        <Text style={styles.contact_letterstrat}>D</Text>
                      </View>
                      <View style={styles.icon_acc}>
                        <Icon1 name='cross' style={styles.cross_text} />
                      </View>
                    </View>
                    <View>
                      <Text style={styles.name_user_text}>Deekshu</Text>
                    </View>
                  </View>
                  <View style={{ width: responsiveWidth(2) }}>
                  </View>
                </View>
              </ScrollView>
            </View>
          </>) : (<>
          </>)
        }
        <View style={styles.conatiner_toscroll}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.inside_content}>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Deekshu....❤</Text>
                    <Text style={styles.normal_Content}>+918787878787</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Anu...😍</Text>
                    <Text style={styles.normal_Content}>+91989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>3veni...🥰</Text>
                    <Text style={styles.normal_Content}>+91989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Anu...😍</Text>
                    <Text style={styles.normal_Content}>+91989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Deekshu....❤</Text>
                    <Text style={styles.normal_Content}>+918787878787</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Nishuuu...🤞</Text>
                    <Text style={styles.normal_Content}>+918989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Deekshu....❤</Text>
                    <Text style={styles.normal_Content}>+918787878787</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>Anu...😍</Text>
                    <Text style={styles.normal_Content}>+91989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={styles.user_containerr}>
                <View style={styles.inside_containerrr}>
                  <View style={styles.make_circlee}>
                    <Icon3 name="user" style={styles.user_icon} />
                  </View>
                  <View>
                    <Text style={styles.name_userrr}>3veni...🥰</Text>
                    <Text style={styles.normal_Content}>+91989898989</Text>
                  </View>
                </View>
                <View>
                  <Checkbox
                    color='#0193FD'
                    status={checked ? 'checked' : 'unchecked'}
                    onPress={() => {
                      setChecked(!checked);
                    }}
                  />
                </View>
              </View>
              <View style={{ marginTop: responsiveHeight(5) }}>

              </View>
            </View>
          </ScrollView>
        </View>
        {/* to give the fail succes Acknowlegement */}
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
                  <View style={styles.failuree}>
                    <Icon1 name='cross' style={styles.check_icon} />
                  </View>
                  <View style={styles.inside_content1}>
                    <Text style={styles.acc_now}>Acknowledgement</Text>
                    <Text style={styles.sub_text}>
                      Looks like we weren't able to add any students ! please try  again
                    </Text>
                  </View>

                  <Pressable onPress={() => {
                    setModalVisible(false)
                    navigation.navigate('students')
                  }}
                    style={styles.okay_btn}
                  >
                    <View >
                      <Text style={styles.okay_contenttt}>Okay</Text>
                    </View>
                  </Pressable>

                </View>
              </View>
            </Modal>
          </View>
        </View>
        <View>
        </View>
      </View>
    </View>
  )
}

export default AddStudentFromPhone

const styles = StyleSheet.create({
  total_containerrrr: {
    height: "100%",
    width: "100%",
    backgroundColor: "#ffff",
    position: "relative"
  },
  headercon: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    backgroundColor: "#0193FD",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    paddingLeft: responsiveWidth(4)

  },
  arrow_iconsss: {
    color: "#fff",
    fontSize: responsiveFontSize(3.2),
    fontWeight: "500"
  },
  settingcontent: {
    color: "#fff",
    fontSize: responsiveFontSize(2.4),
    fontWeight: '400'
  },
  to_make_centerrrr: {
    height: responsiveHeight(9),
    justifyContent: "center",
    alignItems: "center"
  },
  search_container: {
    height: responsiveHeight(6),
    width: responsiveWidth(94),
    backgroundColor: "#ffff",
    flexDirection: "row",
    alignItems: "center",
    elevation: 5,
    paddingLeft: responsiveWidth(2),
    borderRadius: 10,
  },
  searicon: {
    color: "#000",
    fontSize: responsiveFontSize(2.3)
  },
  searchinputtt: {
    width: responsiveWidth(90),
    height: "100%",
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    paddingLeft: responsiveWidth(2),
  },
  name_userrr: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "500"
  },
  inside_containerrr: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    alignItems: "center"
  },
  user_containerr: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveWidth(2)
  },
  make_circlee: {
    height: responsiveHeight(4.5),
    width: responsiveHeight(4.5),
    backgroundColor: "#cccccc",
    borderRadius: responsiveHeight(2.3),
    alignItems: "center",
    justifyContent: "center"
  },
  user_icon: {
    color: "#000",
    fontSize: responsiveFontSize(2.3),
  },
  normal_Content: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
  },
  conatiner_toscroll: {
    height: responsiveHeight(84),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  inside_content: {
    height: "100%",
    width: "100%",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#fff"
  },
  inside_content1: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  circle_containerr: {
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    borderRadius: responsiveHeight(3),
    backgroundColor: "#0193FD",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: responsiveHeight(90),
    left: responsiveWidth(85),
    zIndex: 9999,
  },
  checkk_c: {
    color: "#ffff",
    fontWeight: "600",
    fontSize: responsiveFontSize(2.9)
  },
  // Model failure code ....🤞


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
    // backgroundColor: "",
    alignItems: "center",
    justifyContent: "center"
  },
  model_containerr_sub: {
    height: responsiveHeight(30),
    width: responsiveWidth(85),
    backgroundColor: "#ffff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    elevation: 5,
  },
  success: {
    height: responsiveHeight(10),
    width: responsiveHeight(10),
    borderRadius: responsiveHeight(5),
    backgroundColor: "#4BB543",
    alignItems: "center",
    justifyContent: "center"
  },
  failuree: {
    height: responsiveHeight(9),
    width: responsiveHeight(9),
    borderRadius: responsiveHeight(4.5),
    backgroundColor: "#FF0000",
    alignItems: "center",
    justifyContent: "center"
  },
  check_icon: {
    color: "#ffff",
    fontSize: responsiveFontSize(4),
    fontWeight: "bold"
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
  heightcontainerr: {
    height: responsiveHeight(9),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  inside_container_scroll: {
    height: "100%",
    width: "100%",
    display: "flex",
    flexDirection: "row",
    gap: 5,
    paddingLeft: responsiveWidth(1.2)
  },
  height_cont: {
    height: responsiveHeight(9),
    width: responsiveWidth(15),
    backgroundColor: "#ffff",
    alignItems: "center",
    gap: 2,
  },
  conatctCircle: {
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    borderRadius: responsiveHeight(3),
    backgroundColor: "#4BB543",
    alignItems: "center",
    position: "relative",
    justifyContent: "center"
  },
  conatctCircle1: {
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    borderRadius: responsiveHeight(3),
    backgroundColor: "#ff80aa",
    alignItems: "center",
    position: "relative",
    justifyContent: "center"
  },
  contact_letterstrat: {
    color: "#fff",
    fontWeight: "600",
    fontSize: responsiveFontSize(1.9)
  },
  cross_text: {
    color: "#ffff",
    fontWeight: "600",
    fontSize: responsiveFontSize(1.8)
  },
  icon_acc: {
    position: "absolute",
    height: responsiveHeight(1.9),
    width: responsiveHeight(1.9),
    backgroundColor: "#b3b3b3",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: responsiveHeight(0.85),
    top: responsiveHeight(4.1),
    left: responsiveWidth(7)

  },
  name_user_text: {
    color: "#000",
    fontSize: responsiveFontSize(1.7),
  }
})
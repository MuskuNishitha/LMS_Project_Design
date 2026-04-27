import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon4 from 'react-native-vector-icons/Entypo'
import { Checkbox } from 'react-native-paper';
import Icon5 from 'react-native-vector-icons/Octicons'
import Icon6 from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from '@react-navigation/native'
const AddFromLibrary = () => {
  const navigation = useNavigation()
  const [visible, setVisible] = useState(false)
  const [checked, setChecked] = React.useState(false);
  const [checkedOne, setCheckedOne] = React.useState(false);
  const [checkedTwo, setCheckedTwo] = React.useState(false);
  return (
    <View>
      <View style={styles.total_containerrrr}>
        <StatusBar backgroundColor="#0193FD" barStyle="light-content" />
        <View style={styles.headercon}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon name="arrowleft" style={styles.arrow_iconsss} />
            </View>
          </Pressable>
          <View><Text style={styles.settingcontent}>Add From Library</Text></View>
        </View>
        <View style={styles.container_sub}>
          <View style={styles.total_cont}>
            <Text style={styles.total_content_text}>Total</Text>
            <Text style={styles.number_of}>[3]</Text>
          </View>
          <Pressable onPress={() => setVisible(!visible)}>
            <View>
              <View style={styles.total_cont}>
                <Text style={styles.recent}>Recent</Text>
                <Icon4 name="chevron-down" style={styles.down_arrow} />
              </View>
            </View>
          </Pressable>
        </View>
        {
          visible === true ?
            (<>
              <View style={styles.to_end_to_flex}>
                <View style={styles.content_share}>
                  <View>
                    <Text style={styles.name_content}>Name</Text>
                  </View>
                  <View>
                    <Text style={styles.recent_contenttt}>Recent</Text>
                  </View>
                </View>
              </View>
            </>) :
            (<></>)
        }
        <View style={styles.total_sub_con}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.containerr_}>
              <View>
                <View style={styles.container_flex_subbb}>
                  <View style={styles.flex__check}>
                    <View>
                      <Checkbox
                        status={checked ? 'checked' : 'unchecked'}
                        onPress={() => {
                          setChecked(!checked);
                        }}
                        color='#0193FD'
                      />
                    </View>
                    <View style={styles.to_flex_icon_cont}>
                      <View style={styles.heatcontentt}>
                        <Icon5 name="file-directory" style={styles.file_direc} />
                      </View>
                      <View>
                        <View>
                          <Text style={styles.contentshould}>ClassPlus Content</Text>
                        </View>
                        <View>
                          <Text style={styles.date_text}>01 June,2023</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Icon6 name="keyboard-arrow-right" style={styles.arrow_iconnn} />
                  </View>
                </View>
                <View style={styles.container_flex_subbb}>
                  <View style={styles.flex__check}>
                    <View>
                      <Checkbox
                        status={checkedOne ? 'checked' : 'unchecked'}
                        onPress={() => {
                          setCheckedOne(!checkedOne);
                        }}
                        color='#0193FD'
                      />
                    </View>
                    <View style={styles.to_flex_icon_cont}>
                      <View style={styles.heatcontentt}>
                        <Icon5 name="file-directory" style={styles.file_direc} />
                      </View>
                      <View>
                        <View>
                          <Text style={styles.contentshould}>https</Text>
                        </View>
                        <View>
                          <Text style={styles.date_text}>24 october,2024</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  {/* <View>
                    <Icon6 name="keyboard-arrow-right" style={styles.arrow_iconnn} />
                  </View> */}
                </View>
                <View style={styles.container_flex_subbb}>
                  <View style={styles.flex__check}>
                    <View>
                      <Checkbox
                        status={checkedTwo ? 'checked' : 'unchecked'}
                        onPress={() => {
                          setCheckedTwo(!checkedTwo);
                        }}
                        color='#0193FD'
                      />
                    </View>
                    <View style={styles.to_flex_icon_cont}>
                      <View style={styles.heatcontentt}>
                        <Icon5 name="file-directory" style={styles.file_direc} />
                      </View>
                      <View>
                        <View>
                          <Text style={styles.contentshould}>Youtube</Text>
                        </View>
                        <View>
                          <Text style={styles.date_text}>01 June,2023</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                  {/* <View>
                    <Icon6 name="keyboard-arrow-right" style={styles.arrow_iconnn} />
                  </View> */}
                </View>

              </View>


            </View>
          </ScrollView>
        </View>
        <View style={styles.center_contentd}>
          {
            checked === false && checkedOne === false && checkedTwo === false ? (
              <>
                <View style={styles.btn_Create_subb}>
                  <Text style={styles.create_flo_der}>Create Folder</Text>
                </View>

              </>
            ) : (<>
              <Pressable onPress={() => navigation.navigate('add_Description')} style={styles.btn_Create}>
                <View >
                  <Text style={styles.create_flo}>Add</Text>
                </View>
              </Pressable>
            </>)
          }
        </View>

      </View>
    </View>
  )
}

export default AddFromLibrary

const styles = StyleSheet.create({
  total_containerrrr: {
    height: "100%",
    width: "100%",
    backgroundColor: "#ffff"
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
    fontSize: responsiveFontSize(2.2),
    // fontWeight: '500'
  },
  container_sub: {
    height: responsiveHeight(7),
    width: responsiveWidth(100),
    backgroundColor: "#fff",
    elevation: 3,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveWidth(3)
  },
  total_content_text: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  number_of: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  center_content: {
    height: responsiveHeight(28),
    width: responsiveWidth(100),
    alignItems: "center",
    justifyContent: "center"
  },
  box_Content: {
    height: responsiveHeight(25),
    width: responsiveWidth(95),
    borderWidth: 4,
    backgroundColor: "#ffff",
    borderRadius: 10,
    padding: responsiveHeight(3),
    borderColor: "#e6e6e6",
    // elevation: ,
  },
  to_givegap: {
    gap: 30,
  },
  to_give_dpace: {
    gap: 10,
  },
  total_cont: {
    display: "flex",
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  },
  container_sub: {
    height: responsiveHeight(7),
    width: responsiveWidth(100),
    backgroundColor: "#fff",
    elevation: 3,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveWidth(3)
  },
  total_content_text: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  number_of: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  center_content: {
    height: responsiveHeight(28),
    width: responsiveWidth(100),
    alignItems: "center",
    justifyContent: "center"
  },
  box_Content: {
    height: responsiveHeight(25),
    width: responsiveWidth(95),
    borderWidth: 4,
    backgroundColor: "#ffff",
    borderRadius: 10,
    padding: responsiveHeight(3),
    borderColor: "#e6e6e6",
  },
  recent: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  down_arrow: {
    color: "#000",
    fontSize: responsiveFontSize(2.4)
  },
  name_content: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  recent_contenttt: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  content_share: {
    left: 230,
    display: "flex",
    position: "absolute",
    gap: 10,
    padding: responsiveWidth(2),
    height: responsiveWidth(21),
    width: responsiveWidth(45),
    backgroundColor: "#ffff",
    elevation: 25,
    borderRadius: 5,
    borderWidth: 1,
    zIndex: 999,
    borderColor: '#e6e6e6'
  },
  total_sub_con: {
    height: responsiveHeight(77),
    backgroundColor: "#ffff"
  },
  containerr_: {
    height: "100%",
    width: "100%",
  },
  flex__check: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  container_flex_subbb: {
    width: responsiveWidth(100),
    height: responsiveHeight(9),
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: responsiveWidth(2),
    elevation: 3,
  },
  arrow_iconnn: {
    color: "#000",
    fontSize: responsiveFontSize(3)
  },
  heatcontentt: {
    height: responsiveHeight(5),
    width: responsiveWidth(10),
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: 5,
  },
  to_flex_icon_cont: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
  },
  file_direc: {
    color: "#0197FD",
    fontSize: responsiveFontSize(3)
  },
  contentshould: {
    fontSize: responsiveFontSize(1.9),
    fontWeight: "600",
    color: "#000"
  },
  date_text: {
    fontSize: responsiveFontSize(1.6),
    fontWeight: "400",
    color: "#000"
  },
  center_contentd: {
    width: responsiveWidth(100),
    height: responsiveHeight(8.8),
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  btn_Create: {
    position: "absolute",
    bottom: responsiveHeight(1),
    width: responsiveWidth(95),
    height: responsiveHeight(7.5),
    backgroundColor: "#0193FD",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    alignSelf: "center",
    elevation: 4,
  },
  create_flo: {
    color: "#fff",
    fontSize: responsiveFontSize(2.3),
    fontWeight: "600"
  },
  btn_Create_subb: {
    position: "absolute",
    bottom: responsiveHeight(1),
    width: responsiveWidth(95),
    height: responsiveHeight(7.5),
    backgroundColor: "#bfbfbf",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    alignSelf: "center",
    elevation: 4,
  },
  create_flo_der: {
    color: "#f2f2f2",
    fontSize: responsiveFontSize(2.3)
  },
})
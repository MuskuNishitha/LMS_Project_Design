import { Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'

import { Picker } from '@react-native-picker/picker';

const EditProfileAbout = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const [about, setAbout] = useState()
  const [instituteName, setInstituteName] = useState()
  const [category, setCategory] = useState()
  const navigation = useNavigation()
  return (
    <View>
      <View style={styles.header_contentttt}>
        <StatusBar backgroundColor={"#0193FD"}></StatusBar>
        <View style={styles.header_content}>
          <View style={styles.arrow_conr}>
            <Pressable onPress={() => navigation.goBack()}>
              <View>
                <Icon name="arrowleft" style={styles.arrow_icon} />
              </View>
            </Pressable>
            <View>
              <Text style={styles.header_content_text}>Edit About</Text>
            </View>
          </View>
          <Pressable onPress={() => navigation.navigate('profile')}>
            <View>
              <Text style={styles.send_content}>Save</Text>
            </View>
          </Pressable>
        </View>
        <View style={styles.home_Contenttt}>
          <View style={styles.container_sub}>
            <View style={styles.container_input}>
              <View>
                <Icon name="facebook-square" style={styles.squareone} />
              </View>
              <View style={styles.to_give_gap_}>
                <View style={styles.face_flex_Con}>
                  <Text style={styles.face_book}>About</Text>
                  <Text style={styles.star_Con}>*</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={about}
                    onChangeText={setAbout}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon name="home" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View style={styles.face_flex_Con}>
                  <Text style={styles.face_book}>Institute Name</Text>
                  <Text style={styles.star_Con}>*</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={instituteName}
                    onChangeText={setInstituteName}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon2 name="book-open" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Tax (in %)</Text>
                </View>
                <Pressable onPress={() => navigation.navigate('knowTheBetter')}>
                  <View style={styles.content_input1}>
                    <View>
                      <Text style={styles.category}>Select Category</Text>
                    </View>
                    <View>
                      <Icon1 name='keyboard-arrow-right' style={styles.arrow_c} />
                    </View>
                  </View>
                </Pressable>

              </View>
            </View>
          </View>
        </View>

      </View>
    </View>
  )
}

export default EditProfileAbout

const styles = StyleSheet.create({

  header_contentttt: {
    height: "100%",
    width: "100%",
    backgroundColor: "#fff"
  },
  header_content: {
    height: responsiveHeight(8),
    width: responsiveWidth(100),
    backgroundColor: "#0193FD",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: responsiveWidth(3),
    alignItems: "center"
  },
  arrow_conr: {
    display: "flex",
    flexDirection: "row",
    gap: 30,
    alignItems: "center",
  },
  arrow_icon: {
    color: "#ffff",
    fontSize: responsiveFontSize(2.9)
  },
  send_content: {
    color: "#ffff",
    fontSize: responsiveFontSize(2.4),
    fontWeight: "600"
  },
  header_content_text: {
    color: "#fff",
    fontSize: responsiveFontSize(2.3),
    fontWeight: "600"
  },
  // ----------------------------------------------------------


  label: {
    fontSize: 18,
    marginBottom: 8,
    color: "#000"
  },
  pickerContainer: {
    height: responsiveHeight(6),
    width: responsiveWidth(100),
    borderWidth: 2,
    backgroundColor: "red",
    borderRadius: 4,
    alignItems: "center"
  },
  picker: {
    height: "100%",
    width: "100%"
  },
  pickerItem: {
    color: "#000"
  },
  home_Contenttt: {
    height: responsiveHeight(90),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    paddingTop: responsiveHeight(1)
  },
  container_sub: {
    height: "100%",
    width: "100%",
    gap: 5,
    backgroundColor: "#ffff"
  },
  container_input: {
    height: responsiveHeight(11),
    backgroundColor: "#ffff",
    flexDirection: "row",
    gap: 18,
    alignItems: "center",
    width: "100%",
    padding: responsiveWidth(3),
    // width: responsiveWidth(100)
  },
  to_give_gap_: {
    gap: 10,
  },
  star_Con: {
    color: "#ff0000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "500"
  },
  face_flex_Con: {
    display: "flex",
    flexDirection: "row",
    gap: 6,
  },
  face_book: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "500"
  },
  content_input: {
    height: responsiveHeight(6),
    width: responsiveWidth(80),
    borderWidth: 1,
    color: "#000",
    borderRadius: 5,
    borderColor: "#bfbfbf"
  },
  content_input1: {
    height: responsiveHeight(6),
    width: responsiveWidth(80),
    borderWidth: 1,
    color: "#000",
    borderRadius: 5,
    display: "flex",
    alignItems: "center",
    flexDirection: "row",
    padding: responsiveWidth(2.1),
    justifyContent: "space-between",
    borderColor: "#bfbfbf"
  },
  arrow_c: {
    color: "#000",
    fontSize: responsiveFontSize(2.9)
  },
  category: {
    color: "#000",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "400"
  },
  square: {
    color: "#000",
    fontSize: responsiveFontSize(2.6)
  },
  squareone: {
    color: "#fff",
    fontSize: responsiveFontSize(2.6)
  },
})
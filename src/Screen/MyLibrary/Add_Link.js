import { Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'

const Add_Link = () => {
  const [link_Add, setLink_add] = useState("")
  const [title, setTittle] = useState("")
  const [showTitle, setShowTitle] = useState(false)
  const navigation = useNavigation()

  const handlingNext = () => {
    if (link_Add !== "") {
      setShowTitle(true)
    } else {
      setShowTitle(false)
    }
  }



  return (
    <View>
      <View style={styles.total_containerrrr}>
        <StatusBar backgroundColor={"#015998"} barStyle={"light-content"}>
        </StatusBar>
        <View style={styles.headercon}>
          <Pressable onPress={() => navigation.goBack()}>
            <View>
              <Icon name="arrowleft" style={styles.arrow_iconsss} />
            </View>
          </Pressable>
          <View><Text style={styles.settingcontent}>Add Link</Text></View>
        </View>

        <View style={styles.total_container_sub}>
          <View style={styles.input_container}>
            <View>
              <Text style={styles.floder_name}>Add Link</Text>
            </View>
            <View>
              <TextInput
                placeholder='Paste URL here'
                placeholderTextColor={"#000"}
                style={styles.input_box}
                value={link_Add}
                onChange={setLink_add}
              />
            </View>
          </View>
          <View>
            {
              showTitle === false ? (<></>) : (<>
                <View style={styles.input_container}>
                  <View>
                    <Text style={styles.floder_name}>Title</Text>
                  </View>
                  <View>
                    <TextInput
                      placeholder='Enter Title Name'
                      placeholderTextColor={"#000"}
                      style={styles.input_box}
                      value={title}
                      onChange={setTittle}
                    />
                  </View>
                </View>

              </>)
            }

          </View>
        </View>
        <View style={styles.container_sub}>

          {
            showTitle === false ? (<>
              <Pressable onPress={() => handlingNext()}>
                <View style={styles.container_before_enter}>
                  <Text style={styles.create_floderrrr}>Next</Text>
                </View>
              </Pressable>
            </>) : (<>
              <Pressable onPress={() => navigation.navigate('myLibrary')}>
                <View style={styles.container_before_enter}>
                  <Text style={styles.create_floderrrr}>Done</Text>
                </View>
              </Pressable>
            </>)
          }

        </View>
      </View>
    </View>
  )
}

export default Add_Link

const styles = StyleSheet.create({
  total_containerrrr: {
    height: "100%",
    width: "100%",
    backgroundColor: "#ffff"
  },
  headercon: {
    height: responsiveHeight(8.3),
    width: responsiveWidth(100),
    backgroundColor: "#0193FD",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingLeft: responsiveWidth(4)

  },
  arrow_iconsss: {
    color: "#fff",
    fontSize: responsiveFontSize(2.6),
    fontWeight: "500"
  },
  settingcontent: {
    color: "#fff",
    fontSize: responsiveFontSize(2.2),
  },
  total_container_sub: {
    height: responsiveHeight(84),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    alignItems: "center"
  },
  input_container: {
    marginTop: responsiveHeight(1),
    width: responsiveWidth(93),
    height: responsiveHeight(11),
    // backgroundColor: "yellow",
    gap: 10,
  },
  container_sub: {
    height: responsiveHeight(7.5),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center"
  },
  container_before_enter: {
    height: responsiveHeight(6.5),
    width: responsiveWidth(93),
    backgroundColor: "#0193FD",
    borderRadius: 5,
    elevation: 5,
    alignItems: "center",
    justifyContent: "center"
  },
  create_floderrrr: {
    color: "#ffff",
    fontWeight: "500",
    textTransform: "uppercase",
    fontSize: responsiveFontSize(2.1),
  },
  floder_name: {
    fontSize: responsiveFontSize(1.8),
    color: "#000"
  },
  input_box: {
    height: responsiveHeight(6.5),
    width: responsiveWidth(92),
    paddingLeft: responsiveWidth(3),
    borderRadius: 5,
    fontSize: responsiveFontSize(1.9),
    borderWidth: 1,
    color: "#000"
  },
  container_before_enter1: {
    height: responsiveHeight(6.5),
    width: responsiveWidth(93),
    backgroundColor: "#0193FD",
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  create_floderrrr1: {
    color: "#fff",
    fontWeight: "600",
    fontSize: responsiveFontSize(2),
  }
})
import { Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/FontAwesome'
import Icon1 from 'react-native-vector-icons/Entypo'
const LiveClass = () => {
  const [search, setSearch] = useState("")
  return (
    <View style={styles.total_contnt}>
      <View style={styles.search_box}>
        <View style={styles.search_content}>
          <View style={styles.inside_Searchh}>
            <View>
              <Icon name='search' style={styles.search_icon} />
            </View>
            <View style={styles.input_conatiner}>
              <TextInput
                onChangeText={setSearch}
                value={search} placeholder='Search'
                placeholderTextColor={"#000"}
                style={styles.search_text}
              />
            </View>
            {
              search !== "" ? (<>
                <Pressable onPress={() => setSearch("")}>
                  <View>
                    <Icon1 name='cross' style={styles.cross} />
                  </View>
                </Pressable>
              </>) : (<></>)
            }

          </View>
        </View>
      </View>
      <View style={styles.total_boxxx}>

        <View style={styles.inside_it}>
          <View style={styles.image_live}>
            <Image source={require('../../../assets/images/liveclass.png')} style={styles.insdie_img}></Image>
          </View>
          <View>
            <Text style={styles.start_live}>Start Live Class</Text>
          </View>
          <View>
            <Text style={styles.go_give}>Go 'LIVE' with your students.Click  to Start a LIVE Video Stream !</Text>
          </View>

        </View>
      </View>
    </View>
  )
}

export default LiveClass

const styles = StyleSheet.create({
  total_contnt: {
    height: responsiveHeight(100),
    width: responsiveWidth(100),
    backgroundColor: "#ffff"
  },
  search_box: {
    height: responsiveHeight(7.5),
    width: responsiveWidth(100),
    backgroundColor: "#e6e6e6",
    alignItems: "center",
    justifyContent: "center"
  },
  search_content: {
    height: responsiveHeight(5.5),
    width: responsiveWidth(90),
    backgroundColor: "#ffff",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: responsiveWidth(2),
    borderRadius: 6,
  },
  inside_Searchh: {
    display: "flex",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  input_conatiner: {
    height: responsiveHeight(5.5),
    width: responsiveWidth(73),
    // backgroundColor: "red"
  },
  search_icon: {
    color: "#000",
    fontSize: responsiveFontSize(2)
  },
  search_text: {
    color: "#000",
    fontSize: responsiveFontSize(1.6)
  },
  cross: {
    color: "#000",
    fontSize: responsiveFontSize(2.1)
  },
  total_boxxx: {
    height: responsiveHeight(75),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    alignItems: "center",
    justifyContent: "center"
  },
  inside_it: {
    height: responsiveHeight(75),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    gap: 25,
    alignItems: "center",
    justifyContent: "center"
  },
  image_live: {
    height: responsiveHeight(20),
    width: responsiveWidth(50),
  },
  insdie_img: {
    height: "100%",
    width: "100%"
  },
  start_live: {
    color: "#000",
    fontWeight: "bold",
    fontSize: responsiveFontSize(2.1)
  },
  go_give: {
    color: "#000",
    // fontWeight:"500",
    textAlign: "center",
    fontSize: responsiveFontSize(1.8)
  }
})
import { Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/EvilIcons'
import Icon4 from 'react-native-vector-icons/MaterialCommunityIcons'
import { useNavigation } from '@react-navigation/native'

const EditProfileSocialMediaLinks = () => {
  const navigation = useNavigation()


  const [facebook, setFacebook] = useState()
  const [telegramChat, setTelegramChat] = useState()
  const [telegramGroup, setTelegramGroup] = useState()
  const [instagram, setInstagram] = useState()
  const [googleMaps, setGooleMaps] = useState()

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
              <Text style={styles.header_content_text}>Edit Social Media Links</Text>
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
                <Icon name="facebook-square" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Facebook</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={facebook}
                    onChangeText={setFacebook}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon3 name="sc-telegram" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Telegram Chat</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={telegramChat}
                    onChangeText={setTelegramChat}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon3 name="sc-telegram" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Telegram Group</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={telegramGroup}
                    onChangeText={setTelegramGroup}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon name="instagram" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Instagram</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={instagram}
                    onChangeText={setInstagram}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon4 name="google-maps" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Google Maps</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={googleMaps}
                    onChangeText={setGooleMaps}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>


      </View>
    </View>
  )
}

export default EditProfileSocialMediaLinks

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

  square: {
    color: "#000",
    fontSize: responsiveFontSize(2.6)
  }
})
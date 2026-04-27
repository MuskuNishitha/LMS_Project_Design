import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native'
const FillBatches = () => {
  const navigation = useNavigation()
  const [show_Btn, setShow_Btn] = useState(false)
  return (
    <View>
      <View style={styles.batches_banner}>
        {/* it is for upgrade */}
        <Image source={require('../../../assets/images/bannerStudentbatch.png')} style={styles.wid_banerr} />
      </View>
      <View style={styles.batches}>
        <View style={styles.to_flex_container_batch}>
          <Text style={styles.text_number}>5</Text>
          <Text style={styles.batches_text}>BATCHES</Text>
        </View>
        <Pressable onPress={() => setShow_Btn(!show_Btn)}>
          <View>
            <Icon name="barchart" style={styles.bar_Chat} />
          </View>
        </Pressable>
      </View>
      <Pressable onPress={() => navigation.navigate('createNewBatch')} style={styles.circle_content}>
        <View>
          <Icon1 name='plus' style={styles.barplus} />
        </View>
      </Pressable>

      {
        show_Btn ? (<>
          <View style={styles.container_to_flex}>
            <View style={styles.containerr_sub}>
              <View>
                <Text style={styles.batch_name}>Batch Name</Text>
              </View>
              <View>
                <Text style={styles.recetly_created}>Recently Created</Text>
              </View>

            </View>
          </View>
        </>) : (<></>)
      }
      <View style={styles.scroll_top}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.inside_content}>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>Express js</Text>
                </View>

                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>

              </View>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>Node js</Text>
                </View>
                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>
              </View>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>Advance Java</Text>
                </View>
                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>
              </View>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>SQl</Text>
                </View>
                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>
              </View>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>Css</Text>
                </View>
                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>
              </View>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>Html</Text>
                </View>
                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>
              </View>
            </Pressable>
            <Pressable onPress={() => navigation.navigate('addStudentToBatch')}>
              <View style={styles.floderrr_contenttt}>
                <View style={styles.batch_nameeee}>
                  <Text style={styles.batch_name_text}>monogdb </Text>
                </View>
                <View style={styles.add_studentss}>
                  <Icon name="pluscircleo" style={styles.add_text} />
                  <Text style={styles.add_student_text}>Add Student</Text>
                </View>
              </View>
            </Pressable>
            <View style={{ marginTop: responsiveHeight(10) }}>
            </View>
          </View>
        </ScrollView>
      </View>

    </View>
  )
}

export default FillBatches

const styles = StyleSheet.create({
  batches_banner: {
    height: responsiveHeight(30),
    width: responsiveWidth(100),
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center"
  },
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
    fontSize: responsiveFontSize(1.8)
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
    height: responsiveHeight(60),
    width: responsiveWidth(100),
    backgroundColor: "#f2f2f2"
  },
  inside_content: {
    height: "100%",
    width: "100%",
    gap: 9,
  },
  floderrr_contenttt: {
    height: responsiveHeight(11),
    width: responsiveWidth(100),
    backgroundColor: "#ffff",
    justifyContent: "center",
    gap: 15,
    padding: responsiveWidth(4),
    elevation: 2,
    borderWidth: 1,
    borderColor: "#e6e6e6"
  },
  batch_name_text: {
    color: "#000",
    fontSize: responsiveFontSize(2.2),
    fontWeight: "500"
  },
  add_studentss: {
    display: "flex",
    flexDirection: "row",
    gap: 5,
    alignItems: "center"
  },
  add_text: {
    color: "#0193FD",
    fontSize: responsiveFontSize(1.9),
    fontWeight: "500"
  },
  add_student_text: {
    color: "#0193FD",
    fontSize: responsiveFontSize(1.8),
    fontWeight: "500"
  },
  circle_content: {
    position: "absolute",
    marginLeft: responsiveWidth(85),
    marginTop: responsiveHeight(77),
    height: responsiveHeight(6),
    width: responsiveHeight(6),
    borderRadius: responsiveHeight(3),
    backgroundColor: "#0193FD",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99999,
  },
  barplus: {
    color: "#ffff",
    fontSize: responsiveFontSize(3)
  },
  container_to_flex: {
    width: responsiveWidth(100),
    display: "flex",
    alignItems: "flex-end",
    position: "absolute",
    top: responsiveHeight(34.3),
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
  }
})
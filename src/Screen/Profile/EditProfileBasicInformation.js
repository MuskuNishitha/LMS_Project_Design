import { Button, Modal, Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Octicons'
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native'
import Icon5 from 'react-native-vector-icons/FontAwesome';
import Icon6 from 'react-native-vector-icons/Ionicons';
import Icon7 from 'react-native-vector-icons/FontAwesome5';
import DateTimePicker from '@react-native-community/datetimepicker';
const EditProfileBasicInformation = () => {
  const [name, setName] = useState()
  const [state, setState] = useState()
  const [email, setEmail] = useState()
  const [mobileNumber, setMobileNumber] = useState()
  const [teachingexpre, setTeachingexpre] = useState(0)
  const [dateOfBirth, setDateOfBirth] = useState()
  const [selectedValue, setSelectedValue] = useState("")
  const [date, setDate] = useState(new Date());
  const [show, setShow] = useState(false);
  const [mode, setMode] = useState('date');

  const states = [
    { label: 'Andhra Pradesh', value: 'AP' },
    { label: 'Arunachal Pradesh', value: 'AR' },
    { label: 'Assam', value: 'AS' },
    { label: 'Bihar', value: 'BR' },
    { label: 'Chhattisgarh', value: 'CG' },
    { label: 'Goa', value: 'GA' },
    { label: 'Gujarat', value: 'GJ' },
    { label: 'Haryana', value: 'HR' },
    { label: 'Himachal Pradesh', value: 'HP' },
    { label: 'Jharkhand', value: 'JH' },
    { label: 'Karnataka', value: 'KA' },
    { label: 'Kerala', value: 'KL' },
    { label: 'Madhya Pradesh', value: 'MP' },
    { label: 'Maharashtra', value: 'MH' },
    { label: 'Manipur', value: 'MN' },
    { label: 'Meghalaya', value: 'ML' },
    { label: 'Mizoram', value: 'MZ' },
    { label: 'Nagaland', value: 'NL' },
    { label: 'Odisha', value: 'OR' },
    { label: 'Punjab', value: 'PB' },
    { label: 'Rajasthan', value: 'RJ' },
    { label: 'Sikkim', value: 'SK' },
    { label: 'Tamil Nadu', value: 'TN' },
    { label: 'Telangana', value: 'TG' },
    { label: 'Tripura', value: 'TR' },
    { label: 'Uttar Pradesh', value: 'UP' },
    { label: 'Uttarakhand', value: 'UT' },
    { label: 'West Bengal', value: 'WB' },
  ];
  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(false);
    setDate(currentDate);
  };
  const showDatePicker = () => {
    setMode('date');
    setShow(true);
  };

  const showTimePicker = () => {
    setMode('time');
    setShow(true);
  };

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
              <Text style={styles.header_content_text}>Edit Basic Information</Text>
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
                <Icon2 name="user" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Name</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={name}
                    onChangeText={setName}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon3 name="mail" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Email</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={email}
                    onChangeText={setEmail}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon2 name="phone" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Mobile</Text>
                </View>
                <View>
                  <TextInput
                    placeholder=''
                    style={styles.content_input}
                    value={mobileNumber}
                    onChangeText={setMobileNumber}
                  />
                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon6 name="bag-outline" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Years of teaching experience</Text>
                </View>
                <View>
                  <TextInput
                    // placeholder=''
                    placeholderTextColor={"#000"}
                    style={styles.content_input}
                    value={teachingexpre}
                    onChangeText={setTeachingexpre}
                  />
                </View>
              </View>
            </View>

            <View style={styles.container_input}>
              <View>
                <Icon2 name="user" style={styles.square} />
                {/* <Icon name="instagram" style={styles.square} /> */}
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>State</Text>
                </View>
                <View style={styles.pickerContainer}>
                  <Icon5 name="chevron-down" size={20} color="#000" style={styles.arrows} />
                  <Picker
                    selectedValue={selectedValue}
                    style={styles.picker}
                    onValueChange={(itemValue) => setSelectedValue(itemValue)}
                    itemStyle={styles.pickerItem} // Optional: to customize item text style
                  >
                    <Picker.Item label="Select State..."
                      style={styles.placeholder}
                      value="" />
                    {states.map((state) => (
                      <Picker.Item key={state.value} label={state.label} value={state.value} />
                    ))}

                  </Picker>

                </View>
              </View>
            </View>
            <View style={styles.container_input}>
              <View>
                <Icon7 name="birthday-cake" style={styles.square} />
              </View>
              <View style={styles.to_give_gap_}>
                <View>
                  <Text style={styles.face_book}>Date Of Birth</Text>
                </View>
                <View style={styles.container}>
                  <View style={styles.content_input_sub}>
                    <View>
                      <Text style={styles.date_colorrr}>{date.toLocaleDateString()}</Text>
                    </View>
                    <Pressable onPress={() => showDatePicker()}>
                      <View>
                        <Icon1 name="calendar-today" style={styles.date_content} />
                      </View>
                    </Pressable>
                  </View>

                </View>
              </View>
            </View>
            <Modal
              animationType="slide"
              transparent={true}
              visible={show}
              onRequestClose={() => {
                setShow(false);
              }}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <DateTimePicker
                    value={date}
                    mode={mode}
                    display="default"
                    onChange={onChange}
                  />
                </View>
              </View>
            </Modal>

          </View>
        </View>
      </View>
    </View>
  )
}

export default EditProfileBasicInformation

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
  date_content: {
    fontSize: responsiveFontSize(2.8),
    // color: "#000",
    fontWeight: "400",
    color: "#0193FD"
  },
  date_colorrr: {
    color: "#000",
    fontSize: responsiveFontSize(1.9)
  },
  content_input_sub: {
    height: responsiveHeight(6),
    width: responsiveWidth(80),
    borderWidth: 1,
    color: "#000",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: responsiveWidth(1),
    borderRadius: 5,
    flexDirection: "row",
    borderColor: "#bfbfbf"
  },
  square: {
    color: "#000",
    fontSize: responsiveFontSize(2.3)
  },
  // ================================================================
  label: {
    fontSize: 18,
    marginBottom: 8,
    color: "#000"
  },
  pickerContainer: {
    height: responsiveHeight(6.6),
    width: responsiveWidth(80),
    borderWidth: 1,
    backgroundColor: "#ffff",
    borderColor: "#bfbfbf",
    borderRadius: 4,
    alignItems: "center",
    flexDirection: "row-reverse",
    padding: responsiveWidth(4)
  },
  picker: {
    height: "100%",
    width: "100%",
    color: "#000"
  },
  pickerItem: {
    color: "#000",
  },
  placeholder: {
    color: '#000', // Change the placeholder color here
    fontSize: responsiveFontSize(1.9), // Use your responsive font size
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
  arrows: {
    fontSize: responsiveFontSize(1.7)
  },
  face_book: {
    color: "#000",
    fontSize: responsiveFontSize(1.8),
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

  squareone: {
    color: "#fff",
    fontSize: responsiveFontSize(2.6)
  },
})
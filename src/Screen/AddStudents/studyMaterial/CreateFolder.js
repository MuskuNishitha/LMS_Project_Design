import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/AntDesign';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { KeyboardAvoidingView, Platform, View, TextInput, Button, StyleSheet, ScrollView, StatusBar, Pressable, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const CreateFolder = () => {
  const navigation = useNavigation();
  const [floderName, setFloderName] = useState('');
  const [description, setDescription] = useState('');

  return (
    <View style={styles.total_containerrrr}>
      <StatusBar backgroundColor="#0193FD" barStyle="light-content" />
      <View style={styles.headercon}>
        <Pressable onPress={() => navigation.goBack()}>
          <View>
            <Icon name="arrowleft" style={styles.arrow_iconsss} />
          </View>
        </Pressable>
        <View><Text style={styles.settingcontent}>Create Folder</Text></View>
      </View>

      <KeyboardAvoidingView
        style={styles.parentContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : responsiveHeight(10)}
      >
        <View style={styles.center_content}>
          <View style={styles.top_gapp}>
            <View style={styles.input_containerr}>
              <Text style={styles.text_name}>Folder Name</Text>
              <View style={styles.content_input_containerr}>
                <TextInput
                  value={floderName}
                  onChangeText={setFloderName}
                  style={styles.content_input}
                  placeholder="Folder name"
                  placeholderTextColor="#000"
                />
              </View>
            </View>
            <View style={styles.input_containerr}>
              <Text style={styles.text_name}>Description (Optional)</Text>
              <View style={styles.content_input_containerr1}>
                <TextInput
                  value={description}
                  placeholder="Description"
                  onChangeText={setDescription}
                  placeholderTextColor="#000"
                  style={styles.content_input}
                  multiline={true}
                  numberOfLines={4}
                />
              </View>
            </View>
          </View>
        </View>
        {
          floderName !== "" ? (<>
            <View style={styles.btn_Create}>
              <Text style={styles.create_flo}>Create Folder</Text>
            </View>
          </>) : (<>
            <View style={styles.btn_Create_subb}>
              <Text style={styles.create_flo_der}>Create Folder</Text>
            </View>
          </>)

        }

      </KeyboardAvoidingView>
    </View>
  );
};

export default CreateFolder;

const styles = StyleSheet.create({
  total_containerrrr: {
    flex: 1,
    backgroundColor: "#ffff"
  },
  headercon: {
    height: responsiveHeight(7),
    width: responsiveWidth(100),
    backgroundColor: "#0193FD",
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
    fontSize: responsiveFontSize(2.1),
  },
  parentContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  top_gapp: {
    paddingTop: responsiveHeight(2.1),
    width: responsiveWidth(93),
    gap: 20,
  },
  center_content: {
    alignItems: "center"
  },
  input_containerr: {
    height: responsiveHeight(12),
    gap: 6,
  },
  text_name: {
    color: "#000",
    fontSize: responsiveFontSize(2)
  },
  content_input_containerr: {
    height: responsiveHeight(6.5),
    width: "100%",
    borderWidth: 1,
    borderRadius: 6,
    borderColor: "#cccccc"
  },
  content_input_containerr1: {
    height: responsiveHeight(9),
    width: "100%",
    borderWidth: 1,
    borderRadius: 6,
    borderColor: "#cccccc"
  },
  content_input: {
    height: "100%",
    width: "100%",
    color: "#000"
  },
  btn_Create: {
    position: "absolute",
    bottom: responsiveHeight(1),
    width: responsiveWidth(95),
    height: responsiveHeight(7),
    backgroundColor: "#0193FD",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    alignSelf: "center",
    elevation: 4,
  },
  create_flo: {
    color: "#fff",
    fontSize: responsiveFontSize(1.9)
  },
  btn_Create_subb: {
    position: "absolute",
    bottom: responsiveHeight(1),
    width: responsiveWidth(95),
    height: responsiveHeight(7),
    backgroundColor: "#b3b3b3",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    alignSelf: "center",
    elevation: 4,
  },
  create_flo_der: {
    color: "#f2f2f2",
    fontSize: responsiveFontSize(1.9)
  },
});

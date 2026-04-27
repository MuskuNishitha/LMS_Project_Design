import { Image, Pressable, StatusBar, StyleSheet, Modal, Text, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { TextInput } from 'react-native'
import { Portal, Button, PaperProvider } from 'react-native-paper';
const Add_Manually = () => {
    const navigation = useNavigation()
    const [name, setName] = useState()
    const [number, setNumber] = useState()
    const [visible, setVisible] = React.useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    const showModal = () => setVisible(true);
    const hideModal = () => setVisible(false);
    // const containerStyle = { backgroundColor: 'white', padding: 20 };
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
                    <View style={styles.contentt_padding}>
                        <Text style={styles.enter_details}>Enter Details</Text>
                    </View>
                    <View style={styles.content_gap}>
                        <View style={styles.container_for_name}>
                            <View style={styles.content_flexxx}>
                                <Text style={styles.name_content}>Name</Text>
                                <TextInput
                                    placeholder='Enter Name'
                                    placeholderTextColor={"#000"}
                                    style={styles.text_input}
                                    value={name}
                                    onChangeText={setName}

                                />
                            </View>
                        </View>
                        <View style={styles.container_for_name}>
                            <View style={styles.content_flexxx}>
                                <Text style={styles.name_content}>Mobile</Text>
                                <TextInput
                                    placeholder='(10 digits)'
                                    placeholderTextColor={"#000"}
                                    style={styles.text_input}
                                    value={number}
                                    maxLength={10}
                                    onChangeText={setNumber}
                                    keyboardType="number-pad"
                                />
                            </View>
                        </View>
                    </View>

                    <View style={styles.sub_contentttt}>
                        <Pressable onPress={() => setModalVisible(true)}>
                            <View style={styles.add_studen} >
                                <Text style={styles.add_student}>Add Student</Text>
                            </View>
                        </Pressable>

                    </View>

                </View>

                {/* to give the success  Acknowledgement */}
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
                                    <View style={styles.success}>
                                        <Icon name='check' style={styles.check_icon} />
                                    </View>

                                    <View style={styles.inside_content}>
                                        <Text style={styles.acc_now}>Acknowledgement</Text>
                                        <Text style={styles.sub_text}>All Students has been Succesfully Add</Text>
                                    </View>

                                    <Pressable onPress={() => {
                                        setModalVisible(false)
                                        navigation.navigate('students')
                                    }}
                                    >
                                        <View style={styles.okay_btn}>
                                            <Text style={styles.okay_contenttt}>Okay</Text>
                                        </View>
                                    </Pressable>

                                </View>
                            </View>
                        </Modal>
                    </View>
                </View>

                {/* to give the fail succes Acknowlegement */}

                {/* <View>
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

                                    <View style={styles.inside_content}>
                                        <Text style={styles.acc_now}>Acknowledgement</Text>
                                        <Text style={styles.sub_text}>
                                            Looks like we weren't able to add any students ! please try  again
                                        </Text>
                                    </View>

                                    <Pressable onPress={() => {
                                        setModalVisible(false)
                                        navigation.navigate('students')
                                    }}
                                    >
                                        <View style={styles.okay_btn}>
                                            <Text style={styles.okay_contenttt}>Okay</Text>
                                        </View>
                                    </Pressable>

                                </View>
                            </View>
                        </Modal>
                    </View>
                </View> */}


            </View>
        </View>
    )
}

export default Add_Manually

const styles = StyleSheet.create({
    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#d9d9d9"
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
    inside_containerrr: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 18,
    },

    enter_details: {
        textTransform: "uppercase",
        color: "#000",
        fontWeight: "400"
    },
    contentt_padding: {
        padding: responsiveWidth(3)
    },
    name_content: {
        color: "#000",
        fontSize: responsiveFontSize(2)
    },
    text_input: {
        height: "100%",
        width: "100%",
        color: "#000",
        paddingLeft: responsiveWidth(2.4),
        fontSize: responsiveFontSize(1.7),
        alignItems: "center",
    },
    content_flexxx: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: responsiveWidth(2)
    },
    content_gap: {
        gap: 2,
    },
    container_for_name: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#f2f2f2",
        borderWidth: 1,
        borderColor: "#e6e6e6"
    },
    sub_contentttt: {
        height: responsiveHeight(12),
        alignItems: "center",
        justifyContent: "center",
    },
    add_studen: {
        height: responsiveHeight(7),
        width: responsiveWidth(90),
        backgroundColor: "#0193FD",
        borderRadius: 5,
        alignItems: "center",
        elevation: 3,
        justifyContent: "center"
    },
    add_student: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.9)
    }
    ,
    // for css_code_model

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
    // modalView: {
    //     position: 'absolute',
    //     top: '50%',
    //     left: '50%',
    //     marginLeft: -170,
    //     marginTop: -180,
    //     width: responsiveWidth(80),
    //     height: responsiveHeight(36),
    //     backgroundColor: 'white',
    //     borderRadius: 10,
    //     alignItems: 'center',
    //     elevation: 5,
    // },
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
        alignItems: "center",
        justifyContent: "center"
    },
    model_containerr_sub: {
        height: responsiveHeight(33),
        width: responsiveWidth(85),
        backgroundColor: "#ffff",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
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
        height: responsiveHeight(10),
        width: responsiveHeight(10),
        borderRadius: responsiveHeight(5),
        backgroundColor: "#FF0000",
        alignItems: "center",
        justifyContent: "center"
    },
    check_icon: {
        color: "#ffff",
        fontSize: responsiveFontSize(4),
        fontWeight: "bold"
    },
    inside_content: {
        alignItems: "center",
        gap: 10,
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
    }
})
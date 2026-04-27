import { Image, TextInput, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useRef } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/FontAwesome'
import Icon2 from 'react-native-vector-icons/Feather'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet'

const Edit_Poster_design = ({ route }) => {
    const [instituteName, setInstituteName] = React.useState('Nishitha Classes');
    const [instituteNumber, setInstituteNumber] = React.useState('7416264657');
    const navigation = useNavigation()
    const edit_content = useRef()
    const maxLength = 35

    return (
        <View>
            <View style={styles.total_containerrrr}>
                <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
                </StatusBar>
                <View style={styles.headercon}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon name="arrowleft" style={styles.arrow_iconsss} />
                        </View>
                    </Pressable>
                    <View><Text style={styles.settingcontent}>Edit Poster Design</Text></View>
                </View>

                <View style={styles.top_contenttt}>
                    <View style={styles.inside_conatiner}>
                        <View style={styles.image_containerrr}>
                            <Image source={{ uri: route.params.image }} style={styles.img_con} />

                            <View style={styles.make_absloute}>
                                <View>
                                    <Text style={styles.color_your}>Your Institute</Text>
                                </View>
                                <View style={styles.make_box}>
                                    {/* <Text></Text> */}
                                    <Icon1 name='whatsapp' style={styles.whats} />
                                    <Text style={styles.mobile_num}>Mobile No.</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                </View>
                <View style={styles.down_content}>
                    <Pressable onPress={() => edit_content.current.open()}>
                        <View style={styles.edit_btn}>
                            <View>
                                <Icon2 name='edit' style={styles.edit_con} />
                            </View>
                            <View><Text style={styles.edit_text}>Edit</Text></View>
                        </View>
                    </Pressable>
                    <View style={styles.share_Content}>
                        <View>
                            <Icon1 name='whatsapp' style={styles.what_icons} />
                        </View>
                        <View>
                            <Text style={styles.share_com}>Share</Text>
                        </View>
                    </View>

                </View>
                <RBSheet
                    ref={edit_content}
                    height={300}
                    openDuration={350}
                    draggable={true}
                    customStyles={{
                        wrapper: {
                            backgroundColor: 'rgba(0,0,0,.6)',
                        },
                        draggableIcon: {
                            backgroundColor: '#EFEEF3',
                        },
                        container: {
                            borderTopLeftRadius: 16,
                            borderTopRightRadius: 16,
                        },
                    }}
                    customAvoidingViewProps={{
                        enabled: false,
                    }}>
                    <View style={styles.inside_div_container}>
                        <View style={styles.inside_contenttt}>
                            <View style={styles.content_subbbb_dev}>
                                <View style={styles.container_Sub}>
                                    <View>
                                        <Text style={styles.insitu_name}>Institute Name</Text>
                                    </View>
                                    <View style={styles.characterCountContainer}>
                                        <Text style={styles.characterCount}>
                                            {instituteName.length}/{maxLength}
                                        </Text>
                                    </View>
                                </View>
                                <View>
                                    <TextInput
                                        style={styles.input}
                                        value={instituteName}
                                        maxLength={maxLength}
                                        placeholderTextColor={"#000"}
                                        onChangeText={setInstituteName}
                                        placeholder='Institute Name'
                                    />
                                </View>
                            </View>
                            <View style={styles.conatiner_down_whatsapp}>
                                <View>
                                    <Text style={styles.insitu_name}>Whatsapp Number</Text>
                                </View>
                                <View>
                                    <TextInput
                                        style={styles.input}
                                        value={instituteNumber}
                                        placeholderTextColor={"#000"}
                                        onChangeText={setInstituteNumber}
                                        placeholder='Institute Name'
                                    />
                                </View>

                            </View>
                            <View style={styles.center_btn}>
                                <View style={styles.save_btn}>
                                    <Text style={styles.save_text}>Save</Text>
                                </View>
                            </View>
                        </View>



                    </View>

                </RBSheet>

            </View>
        </View>
    )
}

export default Edit_Poster_design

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
        fontSize: responsiveFontSize(2.5),
        fontWeight: '500',
        paddingLeft: responsiveWidth(2.5)
    },
    top_contenttt: {
        height: responsiveHeight(85),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    inside_conatiner: {
        height: responsiveHeight(70),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    image_containerrr: {
        height: responsiveHeight(60),
        width: responsiveWidth(93),
        backgroundColor: "#ffff",
        elevation: 10,
        borderRadius: 5,
    },
    img_con: {
        height: "100%",
        width: "100%",
        elevation: 10,
        borderRadius: 5,
    },
    down_content: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        padding: responsiveWidth(2)
    },
    edit_btn: {
        height: responsiveHeight(6.2),
        width: responsiveWidth(45),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 10,
        borderRadius: 7,
        borderWidth: 1,
        borderColor: "#e6e6e6",
        elevation: 2,
    },
    share_Content: {
        height: responsiveHeight(6.2),
        width: responsiveWidth(45),
        backgroundColor: "#25D366",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 10,
        borderWidth: 1,
        borderColor: "#25D366",
        borderRadius: 7,
        elevation: 2,
    },
    what_icons: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    edit_con: {
        color: "#25D366",
        fontSize: responsiveFontSize(2),
        fontWeight: "600"
    },
    share_com: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500"

    },
    edit_text: {
        color: "#25D366",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500"
    },
    make_absloute: {
        top: 450,
        left: 10,
        gap: 5,
        position: "absolute"
    },
    color_your: {
        color: "#fff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "bold"
    },
    make_box: {
        height: responsiveHeight(4),
        width: responsiveWidth(28),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        justifyContent: "space-evenly",
        borderRadius: 3,
        elevation: 10,
    },
    whats: {
        color: "#25D366",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2)
    },
    mobile_num: {
        color: "#25D366",
        fontWeight: "400",
        fontSize: responsiveFontSize(1.7)
    },
    insitu_name: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.6),
    },
    inside_div_container: {
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    inside_contenttt: {
        width: responsiveWidth(90),
        height: responsiveHeight(30),
        backgroundColor: "#ffff",
        gap: 20,

    },
    content_subbbb_dev: {
        gap: 10,
    },
    container_Sub: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    characterCountContainer: {
        marginTop: 5,
        alignItems: 'flex-end',
    },
    characterCount: {
        fontSize: 14,
        color: '#000',
    },
    input: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        height: responsiveHeight(4.3),
        width: "100%",
        backgroundColor: "#fff",
        borderBottomWidth: 1,
        borderColor: "#8c8c8c"
    },
    center_btn: {
        height: responsiveHeight(7),
        borderTopWidth: 1,
        borderColor: "#f2f2f2",
        width: responsiveWidth(90),
        marginTop: responsiveHeight(2),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center",
    },
    save_btn: {
        height: responsiveHeight(5.6),
        width: responsiveWidth(30),
        backgroundColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
    },
    save_text: {
        color: "#fff",
        fontWeight: "600",
        fontSize: responsiveFontSize(2)
    }
})
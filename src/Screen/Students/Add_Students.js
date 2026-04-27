import { Image, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/FontAwesome'
import Icon4 from 'react-native-vector-icons/Octicons'

import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'


const Add_Students = () => {
    const navigation = useNavigation()
    return (
        <View>
            <View style={styles.total_containerrrr}>
                <StatusBar backgroundColor={"#0177cb"} barStyle={"light-content"}>
                </StatusBar>
                <View style={styles.headercon}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon name="arrowleft" style={styles.arrow_iconsss} />
                        </View>
                    </Pressable>
                    <View><Text style={styles.settingcontent}>Add Students</Text></View>
                </View>
                <View style={styles.container_spacess}>
                    <View style={styles.containetrr}>
                        <View style={styles.inside_containerrr}>
                            <View>
                                <Icon3 name="whatsapp" style={styles.whatsapp_icon} />
                            </View>
                            <View>
                                <Text style={styles.to_large_content}>Add from whatsapp</Text>
                                <Text style={styles.normal_content}>whatsapp message will be sent to Students</Text>
                            </View>
                        </View>
                        <View>
                            <Icon2 name="keyboard-arrow-right" style={styles.arrowiconnn} />
                        </View>
                    </View>
                    <Pressable onPress={() => navigation.navigate('addStudentFromPhone')}>
                        <View style={styles.containetrr}>
                            <View style={styles.inside_containerrr}>
                                <View>
                                    <Icon4 name="device-mobile" style={styles.whatsapp_icon_con} />
                                </View>
                                <View>
                                    <Text style={styles.to_large_content}>Add from Phone Contacts</Text>
                                    <Text style={styles.normal_content}>SMS message will be sent to students</Text>
                                </View>
                            </View>
                            <View>
                                <Icon2 name="keyboard-arrow-right" style={styles.arrowiconnn} />
                            </View>
                        </View>
                    </Pressable>

                    <Pressable onPress={() => navigation.navigate('add_Manually')}>
                        <View style={styles.containetrr}>
                            <View style={styles.inside_containerrr}>
                                <View>
                                    <Icon name="pluscircleo" style={styles.whatsapp_icon_con} />
                                </View>
                                <View>
                                    <Text style={styles.to_large_content}>Add Manually</Text>
                                    <Text style={styles.normal_content}>SMS message will be sent to students</Text>
                                </View>
                            </View>
                            <View>
                                <Icon2 name="keyboard-arrow-right" style={styles.arrowiconnn} />
                            </View>
                        </View>
                    </Pressable>

                </View>

                <View style={styles.sub_text}>
                    <View style={styles.to_make_circle}>
                        <View style={styles.sub_contenttt}>
                            <Text style={styles.how_students}>How students get added</Text>
                            <Text style={styles.it_easy}>it's easy you can check how your students will see this</Text>
                        </View>
                        <View>
                            <Image source={require('../../../assets/images/graduation1.png')} style={styles.imges} />
                        </View>
                    </View>
                </View>
                <View style={styles.center_c}>
                    <View style={styles.dis_content}>
                        <View><Icon name="play" style={styles.help_vi} /></View>
                        <Text style={styles.help_vi}>Watch Help Video</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default Add_Students

const styles = StyleSheet.create({
    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffff"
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
        fontSize: responsiveFontSize(2.5),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: '500'
    },
    inside_containerrr: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 18,
    },
    whatsapp_icon: {
        fontSize: responsiveFontSize(2.5),
        color: "#25D366"
    },
    whatsapp_icon_con: {
        fontSize: responsiveFontSize(2.3),
        color: "#000"
    },
    to_large_content: {
        fontSize: responsiveFontSize(1.8),
        fontWeight: "600",
        color: "#000"
    },
    normal_content: {
        fontSize: responsiveFontSize(1.7),
        // fontWeight: "600",
        color: "#000"
    },
    arrowiconnn: {
        fontSize: responsiveFontSize(3.3),
        fontWeight: "600",
        color: "#000"
    },
    container_spacess: {
        marginTop: responsiveHeight(0.5),
        height: responsiveHeight(27),
        backgroundColor: "#ffff",
        justifyContent: "space-between"
    },
    containetrr: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(3),
        elevation: 1,
    },
    how_students: {
        fontSize: responsiveFontSize(1.8),
        fontWeight: "bold",
        color: "#000"
    },
    it_easy: {
        fontSize: responsiveFontSize(1.8),
        fontWeight: "300",
        color: "#000"
    },
    sub_contenttt: {
        width: responsiveWidth(73),
        padding: responsiveWidth(1.8),
        backgroundColor: "#ffff",
        height: "100%",
        borderTopLeftRadius: 5,
        borderBottomLeftRadius: 5,
        // borderRadius:5,
        borderRightWidth: 2,
        borderColor: "#e6e6e6"
    },
    sub_text: {
        height: responsiveHeight(20),
        alignItems: "center",

        justifyContent: "center",
        backgroundColor: "#ffff"
    },
    to_make_circle: {
        height: responsiveHeight(13),
        width: responsiveWidth(95),
        borderRadius: 10,
        backgroundColor: "#ffff",
        elevation: 8,
        display: "flex",
        flexDirection: "row",
        alignItems: "center"
    },
    imges: {
        width: responsiveWidth(20),
        height: responsiveHeight(10),
        resizeMode: "contain"
    },
    center_c: {
        alignItems: "center",
        justifyContent: "center"
    },
    dis_content: {
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        gap: 10,
    },
    help_vi: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9)
    }
})
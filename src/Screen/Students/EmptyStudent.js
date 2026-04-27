import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icom from 'react-native-vector-icons/AntDesign';
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import Icom3 from 'react-native-vector-icons/MaterialIcons';
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/FontAwesome'
import Icon1 from 'react-native-vector-icons/FontAwesome6'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Ionicons'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icom6 from 'react-native-vector-icons/Fontisto';
import Icom7 from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';

const EmptyStudent = () => {
    const navigation = useNavigation()
    return (
        <View>
            {/*  */}
            <View>
                <View style={styles.navpart2}>
                    <Text style={styles.watchvideo}>Watch Help Videos</Text>
                    <Text style={styles.learntouse}>Learn to use the app through our videos</Text>
                </View>
            </View>
            {/* body */}

            <View style={styles.bodyPart}>
                <View style={styles.SubContainer}>
                    <View style={styles.subpart1}>
                        <View style={styles.box1}>
                            <View>
                                <Text style={styles.batch}>I don't have any students ?</Text>
                            </View>
                            <View style={styles.middleLine}></View>

                            <View style={styles.videoo}>
                                <Icom name="play" style={styles.playicon} />
                                <Text style={styles.wtVideo}>watch Video</Text>
                            </View>
                        </View>
                        <View style={styles.box2}>
                            <View>
                                <Text style={styles.batch}>How to add Students ?</Text>
                            </View>
                            <View style={styles.middleLine}></View>

                            <View style={styles.videoo}>
                                <Icom name="play" style={styles.playicon} />
                                <Text style={styles.wtVideo}>watch Video</Text>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.SubContainer1}>
                    <View style={styles.textpart}>
                        <Text style={styles.firstbatch}>Invite your Students </Text>
                        <Text style={styles.createbatch}>
                            Invite Students to your app and organise them into batches
                        </Text>
                    </View>
                    <Pressable onPress={() => navigation.navigate('add_Students')}>
                        <View style={styles.btnContainer}>
                            <Text style={styles.batchtext}>Invite Students</Text>
                        </View>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

export default EmptyStudent

const styles = StyleSheet.create({
    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffff"
    },
    total_containerrrr: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    headerrrrrr: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        display: "flex",
        flexDirection: "row",
        padding: responsiveWidth(4),
        justifyContent: "space-between",
        alignItems: "center"
    },
    student_nameee: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    barssss: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    notibelll: {
        display: "flex",
        gap: 15,
        alignItems: "center",
        flexDirection: "row",
    },
    barssss1: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "bold"
    },
    barssss2: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.9),
        paddingTop: responsiveHeight(0.4),
        fontWeight: "bold"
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
        fontSize: responsiveFontSize(2.3),
        fontWeight: '500'
    },
    MainVideoPage: {
        height: '100%',
        width: '100%',
    },
    NavVideoPage: {
        height: responsiveHeight(16),
        flexDirection: 'column',
        padding: responsiveWidth(5),
        backgroundColor: '#fff',
    },
    navpart1: {
        borderWidth: 2,
        width: '100%',
        height: responsiveHeight(6),
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    navpart2: {
        marginTop: responsiveHeight(1),
        width: '100%',
        height: responsiveHeight(8),
        borderColor: '#8a8a5c',
        borderBottomWidth: 1,
        flexDirection: 'column',
        justifyContent: 'space-around',
        padding: responsiveWidth(1.5),
        paddingLeft: responsiveWidth(3),
    },
    nav1container: {
        flexDirection: "row",
        width: responsiveWidth(84),
        height: responsiveHeight(5),
        alignItems: "center",
        justifyContent: 'space-between'
    },
    watchvideo: {
        fontSize: responsiveFontSize(2),
        color: '#000'
    },
    learntouse: {
        fontSize: responsiveFontSize(1.5),
        color: '#000'
    },

    menuuicon: {
        fontSize: responsiveFontSize(4),
        color: '#e6faff'
    },
    bellicon: {
        color: '#e6faff',
        fontSize: responsiveFontSize(3),

    },
    container1: {
        flexDirection: 'row',
        alignItems: "center",
        gap: 10,
    },
    welcome: {
        fontWeight: '600',
        fontSize: responsiveFontSize(2.4),
        color: '#000'
    },
    namee: {
        fontWeight: '600',
        fontSize: responsiveFontSize(2.4),
        color: '#e6faff'
    },
    SubContainer: {

        width: '100%',
        height: responsiveHeight(25),
        borderColor: '#d6d6c2',
        borderBottomWidth: 1,
        padding: responsiveWidth(2),
        flexDirection: 'column',
    },
    SubContainer1: {
        width: '100%',
        height: responsiveHeight(40),
        padding: responsiveWidth(2),
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40
    },
    textpart: {
        gap: 10,
    },
    subpart1: {
        height: '100%',
        marginTop: responsiveHeight(2),
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    box1: {
        borderWidth: 1,
        width: responsiveWidth(43),
        height: responsiveHeight(20),
        borderRadius: 8,
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        backgroundColor: '#ff751a',
        borderColor: "#ff751a",
        padding: responsiveWidth(1.5)
    },
    box2: {
        borderWidth: 1,
        width: responsiveWidth(43),
        height: responsiveHeight(20),
        borderRadius: 8,
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        backgroundColor: '#ff751a',
        borderColor: "#ff751a",
        padding: responsiveWidth(1.5)
    },
    videoo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    middleLine: {
        borderWidth: 1,
        width: responsiveWidth(37),
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#fff',
        height: responsiveHeight(0.2),
        backgroundColor: '#FFF'
    },

    batch: {
        color: '#fff',
        fontWeight: "600",
        fontSize: responsiveFontSize(2.1)
    },
    playicon: {
        fontSize: responsiveFontSize(2),
        color: "#000"

    },
    wtVideo: {
        fontSize: responsiveFontSize(1.9),
        color: "#fff"
    },
    subpart2: {
        borderWidth: 2,
    },
    btnContainer: {
        marginTop: responsiveHeight(3),
        borderWidth: 2,
        width: responsiveWidth(80),
        height: responsiveHeight(6),
        justifyContent: 'center',
        borderRadius: 5,
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
    },
    batchtext: {
        textAlign: 'center',
        fontSize: responsiveFontSize(1.8),
        color: '#fff',
        fontWeight: "500"

    },
    firstbatch: {
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600",
        color: '#000',
        textAlign: "center",
    },
    createbatch: {
        fontSize: responsiveFontSize(1.7),
        color: "#000",
        textAlign: "center",
        fontWeight: "300"
    },
    bodyPart: {
        height: responsiveHeight(75),
        width: '100%',
        backgroundColor: '#fff'
    },
    SubContainer3: {
        height: responsiveHeight(18),
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        padding: responsiveWidth(3)
    },
    plusiconContainerr: {
        borderWidth: 2,
        width: responsiveWidth(10),
        height: responsiveHeight(5),
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        borderRadius: 100,
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    plusicon: {
        fontSize: responsiveFontSize(3),
        color: '#e6faff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    down_content: {
        height: responsiveHeight(9),
        width: responsiveWidth(100),
        elevation: 6,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(2),
        backgroundColor: "#fff"
    },
    icons_down: {
        color: "#000",
        fontSize: responsiveFontSize(2.8)
    },
    icons_down1: {
        color: "#0193FD",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2.8)
    },
    content_color1: {
        color: "#0193FD",
        fontWeight: "bold",
        fontSize: responsiveFontSize(1.8)
    },
    content_color: {
        color: "#000",
        fontSize: responsiveFontSize(1.8)
    },
    insdie_single: {
        display: "flex",
        flexDirection: "column",
        gap: 5,
        alignItems: "center"
    }
})
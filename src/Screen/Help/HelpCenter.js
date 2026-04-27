import { Image, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon1 from 'react-native-vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native'
const HelpCenter = () => {
    const navigation = useNavigation()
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
                    <View><Text style={styles.settingcontent}>Help Center</Text></View>
                </View>
                <View style={styles.content_style}>
                    <View style={styles.contentss}>
                        <Text style={styles.colorssss}>We are here to help you!</Text>
                        <Text style={styles.colorssss}>हम आपकी सहायता करने के लिए उपलब्ध हैं</Text>
                    </View>
                </View>
                <View style={styles.user_content}>
                    <View style={styles.tomake_circleee}>
                        <Text style={styles.text_Content}>Watch Help Videos</Text>
                        <Icon1 name="user" style={styles.usecontentttt} />
                    </View>
                    <View style={styles.tomake_circleee}>
                        <Text style={styles.text_Content}>How to use App ?</Text>
                        <Icon1 name="user" style={styles.usecontentttt} />
                    </View>
                </View>
                <View style={styles.carddddddd}>
                    <View style={styles.inside_card}>
                        <View style={styles.wi_five1}>
                            <View>
                                <Text style={styles.color_content}>We've discontinued our <Text style={styles.bold_connnn}>Help& Support</Text>
                                    Services.
                                </Text>
                            </View>
                            <View style={styles.flex_to_end}>
                                <Text style={styles.color_blackkk}>Kindly write to a !</Text>
                                <Text style={styles.color_blackkk}><Text style={styles.changeee}>lite@classplus.co </Text>for any questions</Text>
                            </View>
                        </View>
                        <View style={styles.wi_five}>
                            <Image source={require('../../../assets/images/helpcare1.png')} />
                        </View>

                    </View>
                </View>

            </View>

        </View>
    )
}

export default HelpCenter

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
        fontSize: responsiveFontSize(2.3),
        fontWeight: '500'
    },
    content_style: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        borderBottomWidth: 1,
        borderColor: "#cccccc",
        justifyContent: "center",
        paddingLeft: responsiveWidth(5)
    },
    user_content: {
        height: responsiveHeight(25),
        width: responsiveWidth(100),
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around"
    },
    tomake_circleee: {
        height: responsiveHeight(20),
        width: responsiveHeight(20),
        borderRadius: responsiveHeight(10),
        backgroundColor: "#d9d9d9",
        alignItems: "center",
        justifyContent: "center"
    },
    usecontentttt: {
        fontSize: responsiveFontSize(9),
        color: "#000"
    },
    contentss: {
        gap: 5,
    },
    text_Content: {
        color: "#fff",
        width: responsiveWidth(30),
        textAlign: "center",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "bold"
    },
    colorssss: {
        color: "#000",
        fontWeight: "500",
        fontSize: responsiveFontSize(1.9)
    },
    carddddddd: {
        height: responsiveHeight(40),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center"
    },
    inside_card: {
        width: responsiveWidth(95),
        height: responsiveHeight(30),
        backgroundColor: "#fff",
        // borderWidth: 1,
        // borderColor: "#cccccc",
        elevation: 5,
        borderRadius: 10,
        flexDirection: "row",
        justifyContent: "center",
        borderBottomWidth: 6,
        borderBottomColor: "#0193FD"
    },
    wi_five: {
        width: "50%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    wi_five1: {
        width: "50%",
        height: "100%",
        alignItems: "center",
        gap: 20,
        paddingTop: responsiveHeight(3),
        paddingLeft: responsiveWidth(1.3)
    },
    color_content: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "400"
    },
    bold_connnn: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2),
        fontWeight: "bold"
    },
    color_blackkk: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "300"
    },
    changeee: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "500"
    },
    flex_to_end: {
        paddingTop: responsiveHeight(1),
        justifyContent: "flex-end",
    }
})
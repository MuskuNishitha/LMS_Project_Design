import { Image, StatusBar, TextInput, StyleSheet, Text, View, Button, Pressable } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon1 from 'react-native-vector-icons/AntDesign'
import Slider from '@react-native-community/slider'
import { ProgressBar, Colors } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
const Attendence_Crieria = () => {
    const [progress, setProgress] = useState(0.7);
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
                    <View><Text style={styles.settingcontent}>Attendence Criteria</Text></View>
                </View>
                <View style={styles.side_conatainerrr}>
                    <View style={styles.side_contai}>
                        <View>
                            <Text style={styles.attendence}>Set Attendence Criteria</Text>
                        </View>
                        <View>
                            <Text style={styles.select_how}>Select how much a student should attend a class to mark them present automatically</Text>
                        </View>
                        <View style={styles.inside_cotent}>
                            <Text style={styles.color_per}>70 %</Text>
                        </View>
                        <View style={styles.content}>
                            <ProgressBar progress={progress} color="#0193FD" style={styles.widthcon} />
                            <View style={styles.discounnn}>
                                <Text style={styles.color_dissss}>0%</Text>
                                <Text style={styles.color_dissss}>100%</Text>
                            </View>
                        </View>
                        <View style={styles.to_downn_content}>
                            <View style={styles.conatinerrrrrrrrrr}>
                                <View style={styles.diss_conn}>
                                    <View style={styles.circleeeeee}></View>
                                    <Text style={styles.content_color}>Set attendance criteria will be applicable to upcoming classes only</Text>
                                </View>
                                <View style={styles.diss_conn}>
                                    <View style={styles.circleeeeee}></View>
                                    <Text style={styles.content_color}>Criteria is applicable across all batches</Text>
                                </View>
                                <View style={styles.diss_conn}>
                                    <View style={styles.circleeeeee}></View>
                                    <Text style={styles.content_color}>
                                        Works with Classplus Lite Live only
                                    </Text>
                                </View>
                            </View>
                            <View style={styles.make_center}>
                                <View style={styles.btn_createeee}>
                                    <Text style={styles.color_text}>Save Attendence Criteria</Text>
                                </View>
                            </View>
                        </View>


                    </View>
                </View>
            </View>
        </View>
    )
}

export default Attendence_Crieria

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
        gap: 25,
        paddingLeft: responsiveWidth(4)

    },
    arrow_iconsss: {
        color: "#fff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.4),
        fontWeight: '400'
    },
    side_conatainerrr: {
        height: responsiveHeight(95),
        width: responsiveWidth(100),
        alignItems: "center",
        paddingLeft: responsiveWidth(2),
        justifyContent: "center"
    },
    side_contai: {
        height: responsiveHeight(90),
        width: responsiveWidth(95),
        backgroundColor: "#fff"
    },
    attendence: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(1.9)
    },
    select_how: {
        color: "#000",
        marginTop: responsiveHeight(1),
        fontSize: responsiveFontSize(1.8),
        fontWeight: "400"
    },
    inside_cotent: {
        marginTop: responsiveHeight(2),
        width: responsiveWidth(90),
        alignItems: "center",
        justifyContent: "center"
    },
    color_per: {
        color: "#0193FD",
        fontWeight: "bold",
        fontSize: responsiveFontSize(6)
    },
    circleeeeee: {
        height: responsiveHeight(1),
        width: responsiveHeight(1),
        borderRadius: responsiveHeight(0.5),
        backgroundColor: "#a6a6a6"
    }
    ,
    content_color: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(1.8)
    },
    conatinerrrrrrrrrr: {
        display: "flex",
        paddingBottom: responsiveHeight(1),
        gap: 15,
        borderBottomWidth: 1,
        borderColor: "#cccccc"
    },
    content: {
        marginTop: responsiveHeight(4),
        height: responsiveHeight(26),
        alignItems: "center"
    },
    discounnn: {
        display: "flex",
        height: responsiveHeight(4),
        width: responsiveWidth(80),
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row"
    },
    color_dissss: {
        color: "#000",
        fontWeight: "500",
        fontSize: responsiveFontSize(1.8)
    },
    widthcon: {
        width: responsiveWidth(90)
    },
    to_downn_content: {
        height: responsiveHeight(38),
        justifyContent: "flex-end",
        gap: 30,

    },
    diss_conn: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    }
    ,
    make_center: {
        alignItems: "center",
        justifyContent: "center"
    },
    btn_createeee: {
        width: responsiveWidth(93),
        height: responsiveHeight(6.5),
        backgroundColor: "#0193FD",
        borderWidth: 1,
        borderColor: "#0193FD",
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    color_text: {
        color: "#ffff",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.1)
    },
})
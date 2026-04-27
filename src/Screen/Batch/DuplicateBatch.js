import { Image, StatusBar, TextInput, StyleSheet, Text, View, Pressable } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon1 from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/FontAwesome6'
import { useNavigation } from '@react-navigation/native'
const DuplicateBatch = () => {
    const navigation = useNavigation()
    const [batchname, setBatchName] = useState("Express Js duplicate")
    const [batchDate, setBatchDate] = useState("")
    return (
        <View>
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
                        <View><Text style={styles.settingcontent}>Duplicate Batch</Text></View>
                    </View>
                    <View style={styles.containerrr_totalll}>
                        <View style={styles.containerr_sub}>
                            <View style={styles.to_give_gap}>
                                <View style={styles.to_hgiveee}>
                                    <View>
                                        <Text style={styles.batch_namees}>Batch Name</Text>
                                    </View>
                                    <View style={styles.inputtt_containerr}>
                                        <TextInput placeholder='Enter Batch Name'
                                            placeholderTextColor={"#000"}
                                            style={styles.inpurr}
                                            value={batchname}
                                            onChangeText={setBatchName}
                                        />
                                    </View>
                                </View>
                                <View style={styles.to_hgiveee}>
                                    <View>
                                        <Text style={styles.batch_namees}>Batch Start Date</Text>
                                    </View>
                                    <View style={styles.input_date}>
                                        <TextInput placeholder='18 Oct 2024'
                                            keyboardType='numeric'
                                            placeholderTextColor={"#000"}
                                            value={batchDate}
                                            onChangeText={setBatchDate}
                                        />
                                        <Text style={styles.color_ch}>Change</Text>
                                    </View>

                                </View>

                                <View style={styles.make_center}>
                                    <View style={styles.btn_createeee}>
                                        <Text style={styles.color_text}>Create Batch</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.sub_center}>
                                <View style={styles.down_containerrr}>
                                    <View style={styles.to_give_such}>
                                        <View>
                                            <Image source={require('../../../assets/images/digital.png')} style={styles.dogitalll} />
                                        </View>
                                        <View>
                                            <Text style={styles.your_digital}>Your Digital Classroom</Text>
                                        </View>
                                        <View>
                                            <Text style={styles.sub_contenttt}>Conduct live Classes, assign Homework ,share study material and much more</Text>
                                        </View></View>
                                    <View style={styles.conatinerr_subbb}>
                                        <View>
                                            <Icon2 name='circle-info' style={styles.icons} />
                                        </View>
                                        <View style={styles.with_conn}>
                                            <Text style={styles.containerrr}>Conduct live Classes assign homework, Share Study material and much more</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>

                </View>
            </View>
        </View>
    )
}

export default DuplicateBatch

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
        fontSize: responsiveFontSize(2.3),
        fontWeight: '500'
    },
    containerrr_totalll: {
        width: responsiveWidth(100),
        height: responsiveHeight(95),
        alignItems: "center",
        justifyContent: "center"
    },
    containerr_sub: {
        height: responsiveHeight(90),
        width: responsiveWidth(93),
    },
    to_give_gap: {
        gap: responsiveHeight(4),
    },
    to_hgiveee: {
        gap: 10,
    },
    batch_namees: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(1.6)
    },
    input_date: {
        height: responsiveHeight(6),
        width: responsiveWidth(93),
        borderWidth: 1,
        borderRadius: 10,
        backgroundColor: "#ffff",
        flexDirection: "row",
        padding: responsiveWidth(1),
        justifyContent: "space-between",
        alignItems: "center"
    },
    inputtt_containerr: {
        width: responsiveWidth(93),
        height: responsiveHeight(6),
        borderWidth: 1,
        borderRadius: 10,
        backgroundColor: "#ffff"
    },
    inpurr: {
        color: "#000",
        borderRadius: 10,
        paddingLeft: responsiveWidth(3),
    },
    make_center: {
        alignItems: "center",
        justifyContent: "center"
    },
    btn_createeee: {
        width: responsiveWidth(90),
        height: responsiveHeight(6.5),
        backgroundColor: "#09BFFD",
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
    color_ch: {
        color: "#09BFFD",
        fontSize: responsiveFontSize(1.4),
        fontWeight: "bold"
    },
    sub_center: {
        width: responsiveWidth(93),
        alignItems: "center",
        justifyContent: "center"
    },
    down_containerrr: {
        paddingTop: responsiveHeight(3),
        marginTop: responsiveHeight(8),
        height: responsiveHeight(45),
        width: responsiveWidth(90),
        backgroundColor: "#ffff",
        elevation: 2,
        borderWidth: 1,
        borderColor: "#cccccc",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 10,
    },
    to_give_such: {
        gap: 15,
        alignItems: "center",
        justifyContent: "center"
    },
    your_digital: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.2)
    },

    sub_contenttt: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        textAlign: "center"
    },
    conatinerr_subbb: {
        marginTop: responsiveHeight(3),
        height: responsiveHeight(8),
        width: responsiveWidth(85),
        paddingLeft: responsiveWidth(2),
        backgroundColor: "#ccffee",
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    icons: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9)
    },
    with_conn: {
        width: responsiveWidth(75)
    },
    containerrr: {
        color: "#000",
        fontWeight: "400",
        paddingLeft: responsiveWidth(1),
        fontSize: responsiveFontSize(1.3)
    }
})
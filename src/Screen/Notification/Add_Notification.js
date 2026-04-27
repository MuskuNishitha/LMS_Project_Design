import { View, Text, StatusBar, StyleSheet, TextInput, Pressable } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon1 from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Entypo'
import { Checkbox } from 'react-native-paper'
import { Switch } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native'

const Add_Notification = () => {
    const [isChecked, setChecked] = useState(false);
    const [isSwitchOn, setIsSwitchOn] = React.useState(false);
    const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
    const navigation = useNavigation()
    return (
        <View style={styles.total_containerrrr}>
            <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
            </StatusBar>
            <View style={styles.headercon}>
                <Pressable onPress={() => navigation.goBack()}>
                    <View>
                        <Icon name="arrowleft" style={styles.arrow_iconsss} />
                    </View>
                </Pressable>
                <View><Text style={styles.settingcontent}>Notifications</Text></View>
            </View>


            <View>
                <View style={styles.total_sub_}>
                    <View style={styles.height_reci}>
                        <Text style={styles.color_re}>RECIPENTS</Text>
                    </View>
                    <View style={styles.Downcontainer}>
                        <View><Text style={styles.Tocontent}>To :</Text></View>
                        <Pressable onPress={() => navigation.navigate('selectRecipients')}>
                            <View>
                                <Icon1 name="pluscircleo" style={styles.icon_add} />
                            </View>
                        </Pressable>

                    </View>
                    <View style={styles.height_reci}>
                        <Text style={styles.color_re}>TITLE</Text>
                    </View>
                    <View style={styles.text_contaoner}>
                        <TextInput placeholder='Enter Notification title here'
                            placeholderTextColor={"#000"}
                            style={styles.text_inputt}
                        />
                    </View>

                    <View style={styles.Downcontainer}>
                        <View><Text style={styles.Tocontent}>TEXT</Text></View>
                        <View style={styles.make_circle}>
                            <Text style={styles.contenttt_circle}>0</Text>
                        </View>
                    </View>
                    <View style={styles.container_total_sub}>
                        <View style={styles.text_contaonerconteinerr}>
                            <TextInput
                                placeholder='Enter Notification Text here'
                                placeholderTextColor="#000"
                                style={styles.text_inputt_inputt}
                                multiline={true}
                                numberOfLines={4}
                            />


                        </View>
                        <View style={styles.contenttttt}>
                            <View style={styles.inside_contn}>
                                <Icon2
                                    name="share"
                                    style={styles.share_Con}
                                />
                                <Text style={styles.contan}>Add Image</Text>
                            </View>
                            <View style={styles.inside_contn}>
                                <Checkbox
                                    value={isChecked}
                                    onValueChange={setChecked}
                                />
                                <Text style={styles.send_sms}>Send SMS</Text>
                            </View>
                        </View>

                    </View>
                    <View style={styles.containerr_sub}>
                        <View style={styles.suidue}>
                            <View>
                                <Text style={styles.later_contenttt}>Schedule for later</Text>
                            </View>
                            <View>
                                <Switch value={isSwitchOn} onValueChange={onToggleSwitch} style={styles.widtgincre} color={'#0193FD'} />
                            </View>
                        </View>

                        <View style={styles.sub_date_input}>

                        </View>
                    </View>
                </View>
                <View style={styles.container_to_make_centert}>
                    <View style={styles.con_btn}>
                        <Text style={styles.send_content}>Send</Text>
                    </View>
                </View>




            </View>

        </View>
    )
}

export default Add_Notification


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
        gap: 20,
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
    total_sub_: {
        height: responsiveHeight(81),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    height_reci: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#efefef",
        paddingLeft: responsiveWidth(4),
        // alignItems: "center",
        justifyContent: "center"
    },
    color_re: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "500"
    },
    Downcontainer: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        justifyContent: "space-between",
        flexDirection: "row",
        alignItems: "center",
        padding: responsiveWidth(3.5),
        elevation: 1,
    },
    Tocontent: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "400"
    }
    ,

    make_circle: {
        height: responsiveHeight(3),
        width: responsiveHeight(3),
        borderRadius: responsiveHeight(1.5),
        borderColor: "#0193FD",
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    contenttt_circle: {
        color: "#000",
        textAlign: "center",
        fontWeight: "bold"
    },
    icon_add: {
        color: "#0193FD",
        fontSize: responsiveFontSize(3),
        fontWeight: "600"
    },
    text_contaoner: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        elevation: 1,
        paddingLeft: responsiveWidth(3)
    },
    container_total_sub: {
        height: responsiveHeight(20),
        width: responsiveWidth(100),
        // backgroundColor: "red"
    },
    text_contaonerconteinerr: {
        height: responsiveHeight(12),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        elevation: 1,
        paddingLeft: responsiveWidth(3)
    },
    contenttttt: {
        height: responsiveHeight(11),
        width: responsiveWidth(100),
        borderTopWidth: 1,
        borderColor: "#000",
        backgroundColor: "#ffff",
        alignItems: "center",
        display: "flex",
        justifyContent: "space-between",
        padding: responsiveWidth(7),
        flexDirection: "row"
    },
    inside_contn: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    send_sms: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500"
    },
    share_Con: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "600"
    },
    contan: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
    },
    text_inputt: {
        width: "100%",
        height: "100%",
        fontSize: responsiveFontSize(2),
        color: "#000",
        fontWeight: "400"
    },
    text_inputt_inputt: {
        width: "100%",
        height: "100%",
        fontSize: responsiveFontSize(2),
        color: "#000",
        fontWeight: "400",
    },
    containerr_sub: {
        height: responsiveHeight(20),
        width: responsiveWidth(100),
        backgroundColor: "#f2f2f2",
        alignItems: "center",
        justifyContent: "center"
    },
    sub_date_input: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        // backgroundColor: "red"
    },
    container_to_make_centert: {
        width: responsiveWidth(100),
        height: responsiveHeight(11),
        alignItems: "center",
        justifyContent: "center",
    },
    con_btn: {
        height: responsiveHeight(9),
        width: responsiveWidth(95),
        backgroundColor: "#0193FD",
        marginTop: responsiveHeight(2),
        borderWidth: 1,
        borderRadius: 10,
        borderColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    send_content: {
        color: "#fff",
        fontSize: responsiveFontSize(2.2),
        fontWeight: "600"
    },
    suidue: {
        height: responsiveHeight(10),
        width: responsiveWidth(100),
        // elevation: 1,
        backgroundColor: "#ffff",
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(5)
    },
    later_contenttt: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "600"
    },

})
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/Feather'
import { Checkbox, TextInput } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'

const Multiple_Batch_Notice = () => {
    const navigation = useNavigation()
    return (
        <View>
            <StatusBar backgroundColor={"#0193FD"}></StatusBar>
            <View style={styles.header_content}>
                <View style={styles.arrow_conr}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon name="arrowleft" style={styles.arrow_icon} />
                        </View>
                    </Pressable>
                    <View>
                        <Text style={styles.header_content_text}>Create Notice</Text>
                    </View>
                </View>
                <View>
                    <Text style={styles.send_content}>Send</Text>
                </View>
            </View>
            <View style={styles.togive_height}>
                <View><Text style={styles.sele}>SELECTED </Text></View>
                <View><Text style={styles.num_ber}>(0) </Text></View>
            </View>
            <View style={styles.Downcontainer}>
                <View><Text style={styles.Tocontent}>To :</Text></View>
                <View>
                    <Icon1 name="pluscircleo" style={styles.icon_add} />
                </View>
            </View>
            <View style={styles.type_message}>
                <View>
                    <Text style={styles.type_messag}>TYPE MESSAGE</Text>
                </View>
                <View style={styles.flex_con}>
                    <View><Text style={styles.sms_uni}>SMS Unit</Text></View>
                    <View><Text style={styles.units_container}>0</Text></View>
                </View>

            </View>

            <View style={styles.height_conatinerr}>

                <View style={styles.input_con}>
                    <TextInput
                        multiline={true}
                        placeholder='Type your message here...'
                        placeholderTextColor={"#000"}
                        numberOfLines={4}
                        style={styles.container_input}
                    />
                </View>

                <View style={styles.to_make_centerr}>
                    <View style={styles.to_flex_con}>
                        <View>
                            <Icon2 name="link" style={styles.icons_all} />
                        </View>
                        <View>
                            <Text style={styles.attach}>Add Attachment</Text>
                        </View>
                    </View>
                    <View style={styles.to_flex_con}>
                        <View><Checkbox.Item status="checked" color='#0193FD' /></View>
                        <View><Text style={styles.send_con}>Send SMS</Text></View>
                    </View>
                </View>

            </View>



        </View>
    )
}

export default Multiple_Batch_Notice

const styles = StyleSheet.create({


    header_content: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(2),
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
        fontSize: responsiveFontSize(1.8),
        fontWeight: "600"
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    togive_height: {
        height: responsiveHeight(5),
        width: responsiveWidth(100),
        backgroundColor: "#e6e6e6",
        display: "flex",
        flexDirection: "row",
        gap: 1,
        alignItems: "center",
        paddingLeft: responsiveWidth(3)
    },
    sele: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "400"
    },
    num_ber: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "400"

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
        textTransform: "uppercase",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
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
        fontSize: responsiveFontSize(2.3),
        fontWeight: "bold"
    },
    type_message: {
        height: responsiveHeight(6.5),
        width: responsiveWidth(100),
        backgroundColor: "#e6e6e6",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    },
    type_messag: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(1.9),
        textTransform: "uppercase"
    },
    flex_con: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
        justifyContent: "space-between",
        alignItems: "center"

    },
    sms_uni: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(1.9),
    },
    units_container: {
        color: "#0193FD",
        fontWeight: "bold",
        fontSize: responsiveFontSize(1.9),
    },
    height_conatinerr: {
        height: responsiveHeight(30),
        marginTop: responsiveHeight(1),
        width: responsiveWidth(100),
    },
    input_con: {
        height: responsiveHeight(20),
        width: responsiveWidth(100),
    },
    container_input: {
        color: "#000",
        height: responsiveHeight(20),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        borderColor: "#e6e6e6"
    },
    attach: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    to_make_centerr: {
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(2)
    },
    to_flex_con: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
        alignItems: "center"
    },
    to_changee: {
        color: "#0193FD"
    },
    send_con: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    icons_all: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
    }
})
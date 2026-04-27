import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'
const Edit_Your_Website = () => {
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
                        <Text style={styles.header_content_text}>Edit Your Website</Text>
                    </View>
                </View>
                <View>
                    <Icon name="eye" style={styles.send_content} />
                </View>
            </View>
            <View style={styles.down_content}>

                <Pressable onPress={() => navigation.navigate('my_Offering')}>

                    <View style={styles.tomake_flexx}>
                        <View style={styles.inside_cont}>
                            <View>
                                <Icon name="bars" style={styles.bar_chnages} />
                            </View>
                            <View>
                                <Text style={styles.text_color}>My Offering</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="arrow-forward-ios" style={styles.arrow_content} />
                        </View>
                    </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('profile')}>
                    <View style={styles.tomake_flexx}>
                        <View style={styles.inside_cont}>
                            <View>
                                <Icon2 name="user" style={styles.bar_chnages} />
                            </View>
                            <View>
                                <Text style={styles.text_color}>About Me</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="arrow-forward-ios" style={styles.arrow_content} />
                        </View>
                    </View>
                </Pressable>

            </View>
        </View >
    )
}

export default Edit_Your_Website

const styles = StyleSheet.create({

    header_content: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(3),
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
        fontSize: responsiveFontSize(2.4),
        fontWeight: "600"
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    down_content: {
        height: responsiveHeight(95),
        paddingTop: responsiveHeight(2),
        width: responsiveWidth(100),
        gap: 10,
        backgroundColor: "#ffff",
        alignItems: "center",
    },
    inside_cont: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        justifyContent: "center"
    },
    tomake_flexx: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(3),
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        elevation: 1,
    },
    bar_chnages: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.3)
    },
    text_color: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(2.1)
    },
    arrow_content: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.3)
    }

})
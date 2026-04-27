import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Octicons'
import Icon3 from 'react-native-vector-icons/Feather'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icon5 from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'

const Setting = () => {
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
                <View><Text style={styles.settingcontent}>Settings</Text></View>
            </View>
            <View style={styles.totallll_con}>
                <Pressable onPress={() => navigation.navigate('account_setting')}>
                    <View style={styles.containerr_sub}>
                        <View style={styles.conatinerrrr}>
                            <View>
                                <Icon2 name="device-mobile" style={styles.iconcolorr} />
                            </View>
                            <View>
                                <Text style={styles.account_contentttt}>Account Settings</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="keyboard-arrow-right" style={styles.side_arrow} />
                        </View>
                    </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('attendence_Crieria')}>
                    <View style={styles.containerr_sub}>
                        <View style={styles.conatinerrrr}>
                            <View>
                                <Icon5 name="calendar-clear-outline" style={styles.iconcolorr} />
                            </View>
                            <View>
                                <Text style={styles.account_contentttt}>Attendance Settings</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="keyboard-arrow-right" style={styles.side_arrow} />
                        </View>
                    </View>

                </Pressable>
                <Pressable onPress={() => navigation.navigate('helpCenter')}>
                    <View style={styles.containerr_sub}>
                        <View style={styles.conatinerrrr}>
                            <View>
                                <Icon name="questioncircleo" style={styles.iconcolorr} />
                            </View>
                            <View>
                                <Text style={styles.account_contentttt}>Help Center</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="keyboard-arrow-right" style={styles.side_arrow} />
                        </View>
                    </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('privacy_Policy')}>
                    <View style={styles.containerr_sub}>
                        <View style={styles.conatinerrrr}>
                            <View>
                                <Icon3 name="lock" style={styles.iconcolorr} />
                            </View>
                            <View>
                                <Text style={styles.account_contentttt}>Privacy Policy</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="keyboard-arrow-right" style={styles.side_arrow} />
                        </View>
                    </View>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('terms_of_Service')}>
                    <View style={styles.containerr_sub}>
                        <View style={styles.conatinerrrr}>
                            <View>
                                <Icon name="questioncircleo" style={styles.iconcolorr} />
                            </View>
                            <View>
                                <Text style={styles.account_contentttt}>Terms Of Service</Text>
                            </View>
                        </View>
                        <View>
                            <Icon1 name="keyboard-arrow-right" style={styles.side_arrow} />
                        </View>
                    </View>
                </Pressable>

            </View>
            <View style={styles.ToCenter}>
                <Text style={styles.sign_Out_Con}>Sign out</Text>
            </View>
        </View>
    )
}

export default Setting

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
    totallll_con: {
        height: responsiveHeight(79),
        width: responsiveWidth(100),
        display: "flex",
        flexDirection: "column",
        gap: 15,
        // backgroundColor: "red"
    },
    ToCenter: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center"
    },
    sign_Out_Con: {
        color: "red",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "500"
    },
    containerr_sub: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(4),
        flexDirection: "row",
        elevation: 2,
    },
    conatinerrrr: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 15,
        flexDirection: "row",
    },
    iconcolorr: {
        color: "#000",
        fontSize: responsiveFontSize(2.2),
    },
    account_contentttt: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
    },
    side_arrow: {
        color: "#000",
        fontSize: responsiveFontSize(3.2),
    }
})
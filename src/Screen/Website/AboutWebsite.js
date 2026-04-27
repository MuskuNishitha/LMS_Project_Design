import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/FontAwesome5'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'
import LinearGradient from 'react-native-linear-gradient'

const AboutWebsite = () => {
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
                    <View><Text style={styles.settingcontent}>Nishitha Classes</Text></View>
                </View>
                <View style={styles.coniner_subbb}>
                    <View>
                        <Text style={styles.more_than}>
                            More Than <Text style={styles.price}>10K</Text>teachers have
                        </Text>
                        <Text style={styles.more_than}>Conducated <Text style={styles.price}>7Min+</Text>
                            hours of live classes
                        </Text>
                    </View>
                    <View>
                        <Text style={styles.upgrade_to}>Upgrade to our Pro version to access all the features on web</Text>
                    </View>
                </View>

                <View style={styles.container_down}>
                    <View style={styles.contentt}>
                        <View>
                            <Icon1 name='devices' style={styles.icon_bluuuee} />
                        </View>
                        <View>
                            <Text style={styles.tech_online}>Teach online using any device</Text>
                        </View>
                    </View>
                    <View style={styles.contentt}>
                        <View>
                            <Icon2 name='user-friends' style={styles.icon_bluuuee1} />
                        </View>
                        <View>
                            <Text style={styles.tech_online}>Student and Teacher access</Text>
                        </View>
                    </View>
                    <View style={styles.contentt}>
                        <View>
                            <Icon2 name='book-open' style={styles.book_iconn} />
                        </View>
                        <View>
                            <Text style={styles.tech_online}>Share Study material and more</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.containerrrr}>
                    <Text style={styles.need_help}>Need Help ? Talk to us</Text>
                </View>
                <View style={styles.containerrrrrr_sub}>
                    <View style={styles.sub_cobtent}>
                        <LinearGradient
                            colors={['#ff9900', '#ff1a8c']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={{
                                flex: 1, width: '100%',
                                borderRadius: 10,
                                justifyContent: 'center', alignItems: 'center'
                            }}
                        >
                            <View>
                                <Text style={styles.upgrade}>

                                    Upgrade to ClassPlus Pro
                                </Text>
                            </View>
                        </LinearGradient>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default AboutWebsite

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
    coniner_subbb: {
        height: responsiveHeight(15),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        gap: 10,
        padding: responsiveWidth(2.5),
    },
    more_than: {
        color: "#000",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    price: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "600"
    },
    upgrade_to: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        textAlign: "left"
    },
    container_down: {
        paddingTop: responsiveHeight(2),
        padding: responsiveHeight(0.8),
        display: "flex",
        gap: 10,
    },
    contentt: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        height: responsiveHeight(8),
        backgroundColor: "#ffff",
        paddingLeft: responsiveWidth(3),
        borderColor: "#e6e6e6",
        gap: 25,
        borderWidth: 0.3,
    },
    icon_bluuuee: {
        color: "#0193FD",
        fontSize: responsiveFontSize(3)
    },
    icon_bluuuee1: {
        color: "#0033cc",
        fontSize: responsiveFontSize(3)
    },
    book_iconn: {
        color: "#ff6600",
        fontSize: responsiveFontSize(3)
    },
    tech_online: {
        color: "#000",
        fontSize: responsiveFontSize(2.1),
        // fontWeight: "500"
    },
    containerrrr: {
        height: responsiveHeight(10),
        width: responsiveWidth(100),
        // backgroundColor: "red",
        alignItems: "center",
        justifyContent: "center"
    },
    need_help: {
        color: "#000",
        textDecorationLine: "underline",
        fontSize: responsiveFontSize(2)
    },
    sub_cobtent: {
        height: responsiveHeight(6),
        width: responsiveWidth(90),
        borderRadius: 10,
    },
    upgrade: {
        color: "#fff",
        fontWeight: "600",
        fontSize: responsiveFontSize(2)
    },
    containerrrrrr_sub: {
        height: responsiveHeight(12),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center"
    }
})

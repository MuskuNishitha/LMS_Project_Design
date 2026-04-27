import { Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'
import Icon1 from 'react-native-vector-icons/FontAwesome'
const PosterDesign = () => {
    const navigation = useNavigation()

    const array = [
        {
            key: 1,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729666447/happyindependenceday_yfps5c.jpg"
        },
        {
            key: 2,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667080/eid-al-adha_ykhlji.jpg"
        },
        {
            key: 3,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667088/goodmorning_dkymk0.jpg"
        },
        {
            key: 4,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667099/goodmorning1_kd0def.jpg"
        },
        {
            key: 5,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667188/goodnight_pmfs4y.jpg"
        },
        {
            key: 6,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667181/goodmorning2_rt0wxx.jpg"
        },
        {
            key: 7,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667282/goodnight1_xynr34.jpg"
        },
        {
            key: 8,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667291/guru_purnima_yiq5sk.jpg"
        },
        {
            key: 9,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667302/happyfriendship_bfmxry.jpg"
        },
        {
            key: 10,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667364/happynagulapanchami_ov3dor.jpg"
        },
        {
            key: 11,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667371/happyonam_cfue5y.jpg"
        },
        {
            key: 12,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667384/happyrakshabandan_c05ojw.jpg"
        },
        {
            key: 13,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667391/happyteacherday_fiv0rm.jpg"
        },
        {
            key: 14,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667403/learnsomethingtoday_selhoq.jpg"
        },
        {
            key: 15,
            image: "https://res.cloudinary.com/dexterous-technology/image/upload/v1729667412/newbatch_bkagzq.png"
        },

    ]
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
                    <View><Text style={styles.settingcontent}>Select Poster Designs</Text></View>
                </View>
                <View>
                    <View style={styles.to_scroll_total}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.scrolling_conte}>
                                {
                                    array.map((data, index) => (
                                        <Pressable key={index} onPress={() => navigation.navigate('edit_Poster_design', data)}>
                                            <View style={styles.container_for_poster} >
                                                <Image
                                                    source={{ uri: data.image }}
                                                    style={styles.container} />
                                            </View>
                                            <View style={styles.make_absloute}>
                                                <View>
                                                    <Text style={styles.color_your}>Your Institute</Text>
                                                </View>
                                                <View style={styles.make_box}>
                                                    {/* <Text></Text> */}
                                                    <Icon1 name='whatsapp' style={styles.whats} />
                                                    <Text style={styles.mobile_num}>Mobile No.</Text>
                                                </View>
                                            </View>
                                        </Pressable>
                                    ))
                                }


                                <View style={styles.to_give_bottom}>

                                </View>
                                {/* <View style={styles.container_for_poster}>
                                            <Image
                                                source={{ uri: `https://res.cloudinary.com/dexterous-technology/image/upload/v1729666447/happyindependenceday_yfps5c.jpg`}}
                                                style={styles.container} />
                                        </View>
                                    */}
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default PosterDesign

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
    to_scroll_total: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    scrolling_conte: {
        marginTop: responsiveHeight(1),
        width: responsiveWidth(95),
        height: "100%",
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
    },
    container_for_poster: {
        height: responsiveHeight(26),
        width: responsiveWidth(46),
        backgroundColor: "#ffff",
        borderWidth: 1,
        borderRadius: 5,
        borderColor: "#cccccc"
    },
    container: {
        height: "100%",
        width: "100%",
        resizeMode: "cover",
        borderRadius: 5,

    },
    make_absloute: {
        top: 170,
        left: 10,
        gap: 5,
        position: "absolute"
    },
    color_your: {
        color: "#fff",
        fontSize: responsiveFontSize(1.5),
        fontWeight: "bold"
    },
    make_box: {
        height: responsiveHeight(3),
        width: responsiveWidth(20),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        justifyContent: "space-evenly",
        borderRadius: 3,
    },
    whats: {
        color: "#25D366",
        fontWeight: "bold",
        fontSize: responsiveFontSize(1.8)
    },
    mobile_num: {
        color: "#25D366",
        fontWeight: "400",
        fontSize: responsiveFontSize(1.2)
    },
    to_give_bottom: {
        height: responsiveHeight(10),
        width: responsiveWidth(100)
    }
})
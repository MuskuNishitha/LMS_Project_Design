import { Image, Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon1 from 'react-native-vector-icons/Entypo'
import Icon8 from 'react-native-vector-icons/AntDesign'
import Icon2 from 'react-native-vector-icons/FontAwesome5'
import Icon3 from 'react-native-vector-icons/FontAwesome'
import Icon5 from 'react-native-vector-icons/FontAwesome5'
import Icon6 from 'react-native-vector-icons/FontAwesome6'
import Icom3 from 'react-native-vector-icons/Feather';
import Icon4 from 'react-native-vector-icons/MaterialCommunityIcons'
import Icon7 from 'react-native-vector-icons/MaterialIcons'
import Icom4 from 'react-native-vector-icons/Octicons';
import { useNavigation } from '@react-navigation/native'

const GetYourOwnApp = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);
    const toggleSection = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);

    };
    const navigation = useNavigation()
    return (
        <View>
            <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"} />
            <View style={styles.container_to_Scroll}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.to_make_Centerrrr}>
                        <View style={styles.swipperr_content}>
                            <Image source={require('../../../assets/images/education.jpeg')}
                                style={styles.content_imgg}
                            />
                        </View>

                        <View style={styles.center_makeee}>
                            <View style={{ backgroundColor: "#ffff" }}>
                                <View>
                                    <Text style={styles.get_your_app}>Get Your Own Teaching App (Growth Plan)</Text>
                                </View>
                                <View style={styles.conatinerr}>
                                    <View style={styles.inner_con}>
                                        <View style={styles.flex_price}>
                                            <View>
                                                <Text style={styles.price}>₹14,999</Text>
                                            </View>
                                            <View style={styles.orange_box}></View>
                                        </View>
                                        <View style={styles.apply}>
                                            <Icon name='brightness-percent' style={styles.percent} />
                                            <Text style={styles.apply_text}>Apply Coupon</Text>
                                        </View>
                                    </View>

                                </View>
                            </View>
                            <View style={styles.content_featuree}>
                                <View>
                                    <Text style={styles.feture_text}>Features Highlights</Text>
                                </View>
                                <View style={styles.pages_gap_to}>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Get an android app in your own name in Google Play store</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Personal success manager to help grow your coaching</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Web access</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Sell Your Courses & Study Material</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Live class and recordings - Get 500 live hours free with this</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Study Material manager</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Marketing panel - Get 10,000 SMS free with this</Text>
                                    </View>
                                    <View style={styles.dot_content_sub}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.get_an}>Homework managements</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.color_whitee}>
                                <View style={styles.icon_text}>
                                    <Icon1 name='info-with-circle' style={styles.icon_Content} />
                                    <Text style={styles.detailss}>Detailed Description</Text>
                                </View>
                                <View style={styles.contenttnttt}>
                                    <View style={styles.gap_containerr}>
                                        <View style={styles.conatiner_img}>
                                            <View style={styles.gap_containerrr}>
                                                <View>
                                                    <Text style={styles.brand_app}>Your Branded App</Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.keep_you}>To keep your existing brand identity intact</Text>
                                                </View>
                                            </View>
                                            <View style={styles.container_box}>
                                                <Icon2 name="crown" style={styles.icon_} />
                                            </View>

                                        </View>
                                        <View style={styles.conatiner_img}>
                                            <View style={styles.gap_containerrr}>
                                                <View>
                                                    <Text style={styles.brand_app}>Live Video Lectures</Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.keep_you}>Switch to online + offline teaching for better reach</Text>
                                                </View>
                                            </View>
                                            <View style={styles.container_box}>
                                                <Icon3 name="video-camera" style={styles.icon_} />
                                            </View>

                                        </View>
                                        <View style={styles.conatiner_img}>
                                            <View style={styles.gap_containerrr}>
                                                <View>
                                                    <Text style={styles.brand_app}>Content Security</Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.keep_you}>Relax! Your content is secure on your app</Text>
                                                </View>
                                            </View>
                                            <View style={styles.container_box}>
                                                <Icon1 name="shield" style={styles.icon_} />
                                            </View>

                                        </View>
                                        <View style={styles.conatiner_img}>
                                            <View style={styles.gap_containerrr}>
                                                <View>
                                                    <Text style={styles.brand_app}>Fee Collection</Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.keep_you}>Hassle-free fee payment & collection</Text>
                                                </View>
                                            </View>
                                            <View style={styles.container_box}>
                                                <Icon2 name="money-bill-wave" style={styles.icon_} />
                                            </View>

                                        </View>
                                        <View style={styles.conatiner_img}>
                                            <View style={styles.gap_containerrr}>
                                                <View>
                                                    <Text style={styles.brand_app}>AI Powered Leads</Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.keep_you}>Insights on who is interested in your courses</Text>
                                                </View>
                                            </View>
                                            <View style={styles.container_box}>
                                                <Icon4 name="robot" style={styles.icon_} />
                                            </View>

                                        </View>
                                        <View style={styles.conatiner_img}>
                                            <View style={styles.gap_containerrr}>
                                                <View>
                                                    <Text style={styles.brand_app}>Sell Courses                                                    </Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.keep_you}>Upload & sell your courses and earn 10X</Text>
                                                </View>
                                            </View>
                                            <View style={styles.container_box}>
                                                <Icon5 name="play-circle" style={styles.icon_} />
                                            </View>
                                        </View>

                                    </View>
                                </View>

                            </View>
                            <View style={styles.large_content}>
                                <View style={styles.flex_growing}>
                                    <View style={styles.circle_con}>
                                        <Icon6 name='arrow-trend-up' style={styles.trends_up} />
                                    </View>
                                    <Text style={styles.we_aree}>We are growing</Text>
                                </View>
                                <View style={styles.flex_containerrrrrrr}>

                                    <View style={styles.flex_containerrr}>
                                        <View >
                                            <Icon4
                                                name='office-building'
                                                style={styles.icon_textx}
                                            />
                                        </View>
                                        <View>
                                            <View>
                                                <Text style={styles.price_bolddd}>3,000+</Text>
                                            </View>
                                            <View>
                                                <Text style={styles.cities_name}>Cities Covered</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={styles.flex_containerrr}>
                                        <View >
                                            <Icon7
                                                name='computer'
                                                style={styles.icon_textx}
                                            />
                                        </View>
                                        <View>
                                            <View>
                                                <Text style={styles.price_bolddd}>1 Lakh+</Text>
                                            </View>
                                            <View>
                                                <Text style={styles.cities_name}>Educators</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={styles.flex_containerrr}>
                                        <View >
                                            <Icon4
                                                name='account'
                                                style={styles.icon_textx}
                                            />
                                        </View>
                                        <View>
                                            <View>
                                                <Text style={styles.price_bolddd}>30 Million+</Text>
                                            </View>
                                            <View>
                                                <Text style={styles.cities_name}>Students</Text>
                                            </View>
                                        </View>
                                    </View>

                                </View>
                            </View>
                            <View style={styles.img_backgroun}>
                                <View style={styles.imgcon}>
                                    <Icon1 name='info-with-circle' style={styles.icon_Content} />
                                    <View>
                                        <Text style={styles.imp}>Important</Text>
                                    </View>
                                </View>
                                <View style={styles.img_paraaa}>
                                    <View style={styles.flex_content}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.imp_contentt}>App validity is 1 year, after which you will have to renew it.</Text>
                                    </View>
                                    <View style={styles.flex_content}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.imp_contentt}>
                                            Fees management and enquiry management are not included in this pack. You can separately get them via your success manager.
                                        </Text>
                                    </View>
                                    <View style={styles.flex_content}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.imp_contentt}>
                                            Your success manager will call you soon after you make the purchase to guide you with everything else.
                                        </Text>
                                    </View>
                                    <View style={styles.flex_content}>
                                        <Icon1 name='dot-single' style={styles.dot_styleeee} />
                                        <Text style={styles.imp_contentt}>
                                            Online mock test panel (Costs ₹5000/year) will be provided for free for 3 months.
                                        </Text>
                                    </View>
                                </View>

                            </View>
                            <View style={styles.img_questionnnn}>
                                <View style={styles.circle_faq}>
                                    <View style={styles.circle_con}>
                                        <Icon3 name='question' style={styles.trends_up} />
                                    </View>
                                    <View>
                                        <Text style={styles.faqsss}>FAQs</Text>
                                    </View>
                                </View>
                                <View>
                                    <SafeAreaView style={styles.container}>
                                        <View style={styles.item}>
                                            <TouchableOpacity
                                                onPress={() => toggleSection(0)}
                                                style={styles.header}
                                            >
                                                <View style={styles.to_flexxxx}>
                                                    <View>
                                                        <Text style={styles.question_content}>How many students can be added to my application?</Text>
                                                    </View>
                                                    <View style={styles.to_flex_container}>
                                                        {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                        <View style={styles.circle_madee}>
                                                            <Icon8
                                                                name={expandedIndex === 0 ? "minus" : "plus"}
                                                                style={styles.down_arrow}
                                                            />
                                                        </View>

                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                            {expandedIndex === 0 && (
                                                <View style={styles.container_expand}>

                                                    <View>
                                                        <Text style={styles.text_connn}>You can add as many students as you want. We have teachers teaching lacs of students seamlessly via their apps.</Text>
                                                    </View>
                                                </View>
                                            )}
                                        </View>
                                        <View style={styles.item}>
                                            <TouchableOpacity
                                                onPress={() => toggleSection(1)}
                                                style={styles.header}
                                            >
                                                <View style={styles.to_flexxxx}>
                                                    <View>
                                                        <Text style={styles.question_content}>
                                                            What if I face any problem with my app?</Text>
                                                    </View>
                                                    <View style={styles.to_flex_container}>
                                                        {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                        <View style={styles.circle_madee}>
                                                            <Icon8
                                                                name={expandedIndex === 1 ? "minus" : "plus"}
                                                                style={styles.down_arrow}
                                                            />
                                                        </View>

                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                            {expandedIndex === 1 && (
                                                <View style={styles.container_expand}>

                                                    <View>
                                                        <Text style={styles.text_connn}>
                                                            Don't Worry. You will get a personal success manager who will address all your concerns and will even help you to grow your insititute.

                                                        </Text>
                                                    </View>
                                                </View>
                                            )}
                                        </View>
                                        <View style={styles.item}>
                                            <TouchableOpacity
                                                onPress={() => toggleSection(2)}
                                                style={styles.header}
                                            >
                                                <View style={styles.to_flexxxx}>
                                                    <View>
                                                        <Text style={styles.question_content}>
                                                            Is my data protected?
                                                        </Text>
                                                    </View>
                                                    <View style={styles.to_flex_container}>
                                                        {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                        <View style={styles.circle_madee}>
                                                            <Icon8
                                                                name={expandedIndex === 2 ? "minus" : "plus"}
                                                                style={styles.down_arrow}
                                                            />
                                                        </View>

                                                    </View>
                                                </View>
                                            </TouchableOpacity>
                                            {expandedIndex === 2 && (
                                                <View style={styles.container_expand}>

                                                    <View>
                                                        <Text style={styles.text_connn}>
                                                            Yes. We take utmost care of your data and jave implemented Various security measeures. Your Data is only your and we don't share it with anymore
                                                        </Text>
                                                    </View>
                                                </View>
                                            )}
                                        </View>
                                    </SafeAreaView>
                                </View>

                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View >
            <View style={styles.conatiner_Down}>
                <View style={styles.call_us}>
                    <Text style={styles.call_us_Con}>Call Us</Text>
                </View>
                <View style={styles.buy_now}>
                    <Text style={styles.buy_conn}>Buy Now</Text>
                </View>
            </View>
        </View >
    )
}
export default GetYourOwnApp

const styles = StyleSheet.create({
    container_to_Scroll: {
        height: responsiveHeight(93),
        width: responsiveWidth(100),
        backgroundColor: "#e6e6e6"
    },
    swipperr_content: {
        height: responsiveHeight(35),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    content_imgg: {
        width: responsiveWidth(95),
        height: responsiveHeight(33),
        borderRadius:10,
    },
    to_make_Centerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#e6e6e6",
        alignItems: "center",
        justifyContent: "center"
    },
    center_makeee: {
        padding: responsiveWidth(3),
        gap: 10,
        backgroundColor: "#e6e6e6",
    },
    to_give_paddinggggg: {
        width: responsiveWidth(100),
        height: "100%",
        backgroundColor: "#d9d9d9"
    },
    get_your_app: {
        color: "#000",
        fontWeight: "bold",
        padding:responsiveWidth(1.4),
        fontSize: responsiveFontSize(2.8)
    },
    conatinerr: {
        marginTop: responsiveHeight(2),
        height: responsiveHeight(13),
        backgroundColor: "#ffff",
        borderTopWidth: 1,
        borderStyle: "dotted",
        borderColor: "#000",
        elevation: 2,
        alignItems: "center"
    },
    inner_con: {
        height: "100%",
        width: "100%",
        borderBottomWidth: 1,
        borderStyle: "dashed",
        borderColor: "#000",
        gap: 15,
        paddingLeft: responsiveWidth(2),
        justifyContent: "center"
    },
    flex_price: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    apply: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    apply_text: {
        color: "#ff6600",
        fontSize: responsiveFontSize(2)
    },
    percent: {
        color: "#ff6600",
        fontSize: responsiveFontSize(2)
    },
    price: {
        color: "#000",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "600"
    },
    orange_box: {
        height: responsiveHeight(3),
        width: responsiveWidth(15),
        backgroundColor: "#ff661a",
        borderRadius: 3,
    },
    conatiner_Down: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around"
    },
    call_us: {
        width: responsiveWidth(45),
        height: responsiveHeight(6),
        borderWidth: 1,
        borderRadius: 5,
        borderColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center",
    },
    buy_now: {
        width: responsiveWidth(45),
        height: responsiveHeight(6),
        borderWidth: 1,
        borderRadius: 5,
        borderColor: "#0193FD",
        backgroundColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center",
        // elevation: 5,
    },
    call_us_Con: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9)
    },
    buy_conn: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.9)
    },
    content_featuree: {
        padding: responsiveWidth(1.3),
        backgroundColor: "#ffff"
    },
    feture_text: {
        color: "#000",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    pages_gap_to: {
        display: "flex",
        padding: responsiveHeight(1.6),
        gap: 13,
    },
    dot_content_sub: {
        display: "flex",
        flexDirection: "row"
    },
    dot_styleeee: {
        color: "#808080",
        fontSize: responsiveFontSize(2.1)
    },
    text_connn: {
        color: "#000",
        fontSize: responsiveFontSize(1.7),
        // textAlign: "center",
    },
    get_an: {
        color: "#808080",
        fontSize: responsiveFontSize(1.9)
    },
    color_whitee: {
        backgroundColor: "#ffff",
        padding: responsiveWidth(1.5)
    },
    contenttnttt: {
        alignItems: "center",
        paddingBottom: responsiveHeight(1)
    },
    icon_text: {
        display: "flex",
        flexDirection: "row", alignItems: "center",
        gap: 6,
    },
    icon_Content: {
        color: "#009933",
        fontSize: responsiveFontSize(2.2)
    },
    detailss: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.3)
    },
    gap_containerr: {
        gap: 8,
        paddingTop: responsiveHeight(2.3)
    },
    conatiner_img: {
        height: responsiveHeight(12),
        width: responsiveWidth(95),
        backgroundColor: "#ffff",
        borderWidth: 1,
        borderColor: "#e6e6e6",
        borderRadius: 10,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(1.5)
    },
    gap_containerrr: {
        width: responsiveWidth(75),
        gap: 10,
    },
    brand_app: {
        color: "#000",
        fontSize: responsiveFontSize(2.1),
        fontWeight: "500"
    },
    keep_you: {
        color: "#000",
        fontSize: responsiveFontSize(1.7),
    },
    container_box: {
        marginTop: responsiveHeight(3),
        height: responsiveHeight(6),
        width: responsiveWidth(13),
        backgroundColor: "#0193FD",
        borderRadius: 6,
        alignItems: "center",
        justifyContent: "center"
    },
    icon_: {
        color: "#ffff",
        fontSize: responsiveFontSize(3)
    },
    circle_con: {
        height: responsiveHeight(2.5),
        width: responsiveHeight(2.5),
        borderRadius: responsiveHeight(1.25),
        backgroundColor: "#ff471a",
        alignItems: "center",
        justifyContent: "center"
    },
    flex_growing: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 3,
        backgroundColor: "#ffff"
    },
    large_content: {
        padding: responsiveHeight(1.5),
        backgroundColor: "#ffff"
    },
    img_backgroun: {
        padding: responsiveHeight(1.5),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    img_questionnnn: {
        padding: responsiveHeight(2),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        // height: responsiveHeight(30),

    },
    trends_up: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.8)
    },
    we_aree: {
        color: "#000",
        fontSize: responsiveFontSize(2.2),
        fontWeight: "500"
    },
    tomake_box: {
        height: responsiveHeight(6),
        width: responsiveWidth(13),
        backgroundColor: "#ffff",
        borderRadius: 6,
        alignItems: "center",
        justifyContent: "center"
    },
    icon_textx: {
        fontSize: responsiveFontSize(6),
        color: "#0193FD",
        fontWeight: "bold"
    },
    flex_containerrr: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
        alignItems: "center"
    },
    price_bolddd: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(3)
    },
    cities_name: {
        color: "#000",
        // fontWeight:"600",
        fontSize: responsiveFontSize(1.9)
    },
    flex_containerrrrrrr: {
        paddingTop: responsiveHeight(2),
        display: "flex",
        justifyContent: "center",
        gap: 20,
    },
    contaimer_weare: {
        // height:responsiveHeight(100)
        // width:responsiveHeight(50),
        // alignItems:"center",
        paddingTop: responsiveHeight(2),
        backgroundColor: "#ffff",
        justifyContent: "center",
        gap: 15,
    },
    imgcon: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    imp: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
    },
    imp_contentt: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    flex_content: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center"
    },
    img_paraaa: {
        paddingTop: responsiveHeight(2),
        display: "flex",
        gap: 20,
    },
    faqsss: {
        color: "#000",
        fontSize: responsiveFontSize(2.3)
    },
    circle_faq: {
        display: "flex",
        flexDirection: "row",
        gap: 8,
    },
    container: {
        marginTop: responsiveHeight(1.4)
    },
    item: {
        // marginBottom: 10,
        // borderWidth: 1,
        // width: responsiveWidth(100),
        // borderColor: '#ccc',
        borderRadius: 5,
    },
    basic_info: {
        height: responsiveHeight(50),
        width: responsiveWidth(100),
        padding: responsiveWidth(3),
        gap: 20,
        backgroundColor: "#ffff",
        borderWidth: 1,
        borderColor: "#d9d9d9"
    },
    header: {
        backgroundColor: '#f0f0f0',
        // padding: 15,
        height: responsiveHeight(7.5),
        backgroundColor: "#fff",
        justifyContent: "center",
        borderRadius: 5,
    },
    title: {
        fontWeight: 'bold',
        color: "#000"
    },
    content: {
        padding: 15,
        color: "#000",
        backgroundColor: '#fff',
    },
    content_color: {
        color: "#000",
    },
    about_contentt: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    down_arrow: {
        color: "#000",
        fontSize: responsiveFontSize(2.2),
        fontWeight: "500"
    },
    circle_madee: {
        height: responsiveHeight(2.5),
        width: responsiveHeight(2.5),
        borderRadius: responsiveHeight(1.3),
        backgroundColor: "#e6e6e6",
        alignItems: "center",
        justifyContent: "center"
    },
    make_circle: {
        height: responsiveHeight(3),
        width: responsiveHeight(3),
        borderRadius: responsiveHeight(1.5),
        backgroundColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    to_flexxxx: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(1)
    },
    question_content: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500"
    },
    inside_flex: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
        justifyContent: "center"
    },
    numbberrr: {
        color: "#ffff",
        fontWeight: "bold"
    },
    to_flex_container: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    to_flex: {
        alignItems: "center",
        flexDirection: "row",
        gap: 2,
    },
    iconnnn: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9)
    },
    edit_Con: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9)
    },
    container_expand: {
        // height: responsiveHeight(8.),
        width: responsiveWidth(85),
        backgroundColor: "#ffff",
        // padding: responsiveWidth(2),
        display: "flex",
        flexDirection: "row",
        // alignItems:"center",
        justifyContent: "center"
    },
    colorrrr: {
        color: "#a6a6a6",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.1)
    },
    color_content: {
        color: "#a6a6a6",
        fontSize: responsiveFontSize(1.9)
    },
    tigive_underline: {
        width: responsiveWidth(60),
        height: responsiveHeight(4),
        borderBottomWidth: 1,
        borderStyle: "dashed",
        borderColor: "#a6a6a6"

    },
    to_make_flex: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 20,
    },
    make_to_: {
        height: responsiveHeight(18),
        width: responsiveWidth(90),
        paddingTop: responsiveHeight(2),
    },
    to_flexx_containerr: {
        display: "flex",
        paddingTop: responsiveHeight(1),
        flexDirection: "row",
        gap: 20,
        alignItems: "center"
    },
    to_flexx_containerrrr: {
        display: "flex",
        paddingTop: responsiveHeight(2.6),
        flexDirection: "row",
        gap: 20,
        alignItems: "center"
    },
    for_icnon: {
        color: "#a6a6a6",
        fontSize: responsiveFontSize(2)
    },

    insitname: {
        color: "#a6a6a6",
        fontSize: responsiveFontSize(1.8)
    },
    name_of_ins: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    social_media: {
        height: responsiveHeight(43),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        gap: 35,
        borderWidth: 1,
        borderColor: "#d9d9d9",
        padding: responsiveWidth(5)
    },
    containerrrr: {
        height: responsiveHeight(40),
        width: responsiveWidth(100),
        alignItems: "center",
        backgroundColor: "#fff",
        paddingTop: responsiveHeight(1),
        borderWidth: 1,
        borderColor: "#d9d9d9",
    },
    sub_width: {
        marginTop: responsiveHeight(1),
        height: responsiveHeight(8),
        width: responsiveWidth(80),
        borderBottomWidth: 1,
        borderColor: "#cccccc",
        borderStyle: "dotted"
    },
    sub_width1: {
        marginTop: responsiveHeight(1),
        height: responsiveHeight(8),
        width: responsiveWidth(80),
        gap: 10,
        // borderBottomWidth: 1,
        // borderColor: "#cccccc",
        // borderStyle: "dotted"
    },

    content_colorr: {
        color: "#a6a6a6",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    }
})
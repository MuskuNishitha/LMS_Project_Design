import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useRef } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/FontAwesome'
import Icon1 from 'react-native-vector-icons/FontAwesome6'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Ionicons'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native'
import { Image } from 'react-native'
import Icom from 'react-native-vector-icons/AntDesign';
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import Icom3 from 'react-native-vector-icons/MaterialIcons';
import Icom6 from 'react-native-vector-icons/Fontisto';
import Icom7 from 'react-native-vector-icons/MaterialCommunityIcons';

const MainPage = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.total_containerrrr}>
            <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
            </StatusBar>
            <View style={styles.headerrrrrr}>
                <Pressable onPress={() => navigation.navigate('menuPage')}>
                    <View>
                        <Icon name="bars" style={styles.barssss} />
                    </View>
                </Pressable>
                <View>
                    <Text style={styles.student_nameee}>Nishitha Classes</Text>
                </View>
                <View style={styles.notibelll}>
                    <Pressable onPress={() => navigation.navigate('notification')}>
                        <View>
                            <Icom6 name="bell-alt" style={styles.barssss1} />
                        </View>
                    </Pressable>
                    <Pressable onPress={() => navigation.navigate('helpCenter')}>
                        <View>
                            <Icom7 name="message-text" style={styles.barssss2} />
                        </View>
                    </Pressable>
                </View>
            </View>
            <View style={styles.total_container}>
                <ScrollView>
                    <View style={styles.inside_container}>
                        <View style={styles.subHomePagee}>
                            <View style={styles.subpart1}>
                                <Text style={styles.continue}>Continue Watching</Text>
                                <View style={styles.cards}>
                                    <View style={styles.cardz}>
                                        <View style={styles.ImgePart}>
                                            <Image source={require('../../../assets/images/uxdesign.png')} style={styles.imggg} />
                                        </View>
                                        <View style={styles.infoPart}>
                                            <View style={styles.Contentt}>
                                                <Text style={styles.designText}>UI/UX Design Essentials</Text>
                                                <Text style={styles.Tech}>Tech Innovations University</Text>
                                            </View>
                                            <View style={styles.ratingg}>
                                                <Icom1 name="star" style={styles.staricon} />
                                                <Text style={styles.numb}>4.9</Text>
                                            </View>
                                            <View style={styles.percentage}>
                                                <View style={styles.percentageBar}>
                                                </View>
                                                <Text style={styles.Completed}>79% Completed</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View style={styles.cardz}>
                                        <View style={styles.ImgePart}>
                                            <Image source={require('../../../assets/images/graphic.png')} style={styles.imggg} />

                                        </View>
                                        <View style={styles.infoPart}>
                                            <View style={styles.Contentt}>
                                                <Text style={styles.designText}>Graphic Design Fundamentals</Text>
                                                <Text style={styles.Tech}>Creative Arts Institute</Text>
                                            </View>
                                            <View style={styles.ratingg}>
                                                <Icom1 name="star" style={styles.staricon} />
                                                <Text style={styles.numb}>4.7</Text>
                                            </View>
                                            <View style={styles.percentage}>
                                                <View style={styles.percentageBar}>

                                                </View>
                                                <Text style={styles.Completed}>35% Completed</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.subpart2}>
                                <View style={styles.Headingpart}>
                                    <Text style={styles.continue}>Categories</Text>
                                    <Text style={styles.seeall}>See All</Text>
                                </View>
                                <View style={styles.typess}>
                                    <View style={styles.typeContainer}><Text style={styles.typeText}>Graphic Design</Text></View>
                                    <View style={styles.typeContainer}><Text style={styles.typeText}>User Interface</Text></View>
                                    <View style={styles.typeContainer}><Text style={styles.typeText}>User Experience</Text></View>
                                </View>
                            </View>
                            <View style={styles.subpart3}>
                                <View style={styles.Headingpart}>
                                    <Text style={styles.continue}>Suggestions for You</Text>
                                    <Text style={styles.seeall}>See All</Text>
                                </View>
                                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                                    <View style={styles.carddds}>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech1.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Typography and Layout Design</Text>
                                                <Text style={styles.collegename}>Visual Communication College</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.9</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech2.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Branding and Identity Design</Text>
                                                <Text style={styles.collegename}>Innovation and Design School</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.4</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech5.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Web Design Fundamentals</Text>
                                                <Text style={styles.collegename}>Web Development University</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.9</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech1.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Typography and Layout Design</Text>
                                                <Text style={styles.collegename}>Visual Communication College</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.9</Text>
                                                </View>
                                            </View>
                                        </View>
                                    </View>
                                </ScrollView>
                            </View>

                            <View style={styles.subpart4}>
                                <View style={styles.Headingpart}>
                                    <Text style={styles.continue}>Top Courses</Text>
                                    <Text style={styles.seeall}>See All</Text>
                                </View>
                                <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                                    <View style={styles.carddds}>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech4.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Video Editing and design Courses</Text>
                                                <Text style={styles.collegename}>Visual Communication College</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.9</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech3.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>New Technologies with AI courses</Text>
                                                <Text style={styles.collegename}>New Technologies University</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.4</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech6.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Other plannings and design Courses</Text>
                                                <Text style={styles.collegename}>Web Development University</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.9</Text>
                                                </View>
                                            </View>
                                        </View>
                                        <View style={styles.Cardd}>
                                            <View style={styles.imggCont}>
                                                <Image source={require('../../../assets/images/tech1.png')} style={styles.imaggg} />
                                            </View>
                                            <View style={styles.textCont}>
                                                <Text style={styles.typeofCourse}>Typography and Layout Design</Text>
                                                <Text style={styles.collegename}>Visual Communication College</Text>
                                                <View style={styles.ratingg}>
                                                    <Icom1 name="star" style={styles.staricon} />
                                                    <Text style={styles.numb}>4.9</Text>
                                                </View>
                                            </View>
                                        </View>
                                    </View>
                                </ScrollView>
                            </View>
                            <View style={{marginBottom:responsiveWidth(6)}}>

                            </View>
                        </View>
                    </View>
                </ScrollView>
            </View>
        </View>
    )
}

export default MainPage

const styles = StyleSheet.create({
    total_containerrrr: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    headerrrrrr: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        display: "flex",
        flexDirection: "row",
        padding: responsiveWidth(4),
        justifyContent: "space-between",
        alignItems: "center"
    },
    student_nameee: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    barssss: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    notibelll: {
        display: "flex",
        gap: 15,
        alignItems: "center",
        flexDirection: "row",
        justifyContent: "center",
    },
    barssss1: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "bold"
    },
    barssss2: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.9),
        paddingTop: responsiveHeight(0.4),
        fontWeight: "bold"
    },
    total_container: {
        height: responsiveHeight(90),
        width: responsiveWidth(100),
        backgroundColor: "#e6e6e6"
    },
    inside_container: {
        height: "100%",
        width: "100%",
    },
    down_content: {
        height: responsiveHeight(9),
        width: responsiveWidth(100),
        elevation: 6,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(2),
        backgroundColor: "#fff"
    },
    icons_down: {
        color: "#000",
        fontSize: responsiveFontSize(2.8)
    },
    content_color: {
        color: "#000",
        fontSize: responsiveFontSize(1.8)
    },
    insdie_single: {
        display: "flex",
        flexDirection: "column",
        gap: 5,
        alignItems: "center"
    },
    subHomePagee: {
        width: '100%',
        padding: responsiveWidth(5),
        backgroundColor: '#fff'
    },
    continue: {
        fontSize: responsiveFontSize(2.2),
        fontWeight: '600',
        color: '#00a3ff'
    },
    cards: {
        flexDirection: 'column',
        gap: 10,
        height: responsiveHeight(25),
        marginTop: responsiveHeight(1),
    },
    cardz: {
        borderWidth: 1,
        height: responsiveHeight(11),
        width: responsiveWidth(90),
        borderRadius: 8,
        elevation: 3,
        backgroundColor: '#fff',
        borderColor: '#e6e6e6',
        flexDirection: 'row',
        padding: responsiveWidth(2),
        justifyContent: 'space-between',
        alignItems: "center"
    },
    ImgePart: {
        height: responsiveHeight(7.9),
        width: responsiveWidth(20),
        borderRadius: 5,
        alignItems: 'center'
    },
    imggg: {
        borderWidth: 2,
        height: responsiveHeight(7.9),
        width: responsiveWidth(20),
        borderRadius: 5,
    },
    infoPart: {
        height: responsiveHeight(7.9),
        width: responsiveWidth(55),
        flexDirection: 'column',
        justifyContent: 'space-around',
        gap: 4,
    },

    designText: {
        fontSize: responsiveFontSize(1.8),
        fontWeight: '600',
        color: '#1aa3ff'
    },
    Tech: {
        fontSize: responsiveFontSize(1.2),
        color: '#00e6e6'
    },
    ratingg: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 3
    },
    staricon: {
        fontSize: responsiveFontSize(1.5),
        color: '#1aa3ff'
    },
    numb: {
        fontSize: responsiveFontSize(1),
        color: '#1aa3ff'
    },
    percentageBar: {
        width: responsiveWidth(51),
        borderWidth: 1,
        borderRadius: 4,
        height: responsiveHeight(0.7),
        borderColor: '#1aa3ff',
        backgroundColor: '#1aa3ff',
    },
    percentageBar1: {
        width: responsiveWidth(42),
        borderWidth: 1,
        borderRadius: 3,
        height: responsiveHeight(0.9),
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',

    },
    percentage: {
        flexDirection: 'column',
    },
    Completed: {
        fontSize: responsiveFontSize(1),
        marginLeft: responsiveWidth(36),
        color: '#000'
    },
    subpart2: {
        flexDirection: 'column',
    },
    Headingpart: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    seeall: {
        fontSize: responsiveFontSize(1.2),
        textDecorationLine: 'underline',
        fontWeight: '500'
    },
    typess: {
        height: responsiveHeight(8),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignContent: 'center'
    },
    typeContainer: {
        alignContent: 'center',
        justifyContent: 'center',
    },
    typeText: {
        borderWidth: 1,
        fontSize: responsiveFontSize(1.6),
        padding: responsiveWidth(2.2),
        borderRadius: 20,
        fontWeight: '400',
        borderColor: '#00a3ff',
        color: '#00e6e6'
    },
    subpart3: {
        flexDirection: 'column',
        gap: 7,
        height: responsiveHeight(27)
    },
    subpart4: {
        flexDirection: 'column',
        gap: 7,
        marginTop: responsiveHeight(0.7),
        height: responsiveHeight(27)
    },
    carddds: {
        flexDirection: 'row',
        justifyContent: "space-between",
        borderRadius: 10,
        gap: 15,
    },
    Cardd: {
        height: responsiveHeight(22),
        width: responsiveWidth(34),
        borderRadius: 8,
        flexDirection: "column",
    },
    imggCont: {
        height: responsiveHeight(14),
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    imaggg: {
        borderColor: 'blue',
        height: responsiveHeight(13.5),
        width: '100%',
        borderRadius: 8,
    },
    textCont: {
        flexDirection: 'column',
        justifyContent: "space-between"
    },
    typeofCourse: {
        fontSize: responsiveFontSize(1.45),
        fontWeight: '600',
        color: '#00a3ff'
    },
    collegename: {
        fontSize: responsiveFontSize(1)
    },
    icons_down1: {
        color: "#0193FD",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2.8)
    },
    content_color1: {
        color: "#0193FD",
        fontWeight: "bold",
        fontSize: responsiveFontSize(1.8)
    },
})
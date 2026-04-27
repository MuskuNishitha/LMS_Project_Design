import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icom from 'react-native-vector-icons/AntDesign';
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import Icom3 from 'react-native-vector-icons/MaterialIcons';
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import {
    responsiveFontSize,
    responsiveHeight,
    responsiveScreenFontSize,
    responsiveWidth
} from 'react-native-responsive-dimensions'

const HomePage = () => {

    return (
        <View>
            <View style={styles.MainHomePagee}>
                <View style={styles.NavHomePagee}>
                    <View style={styles.navpart1}>
                        <View style={styles.nav1container}>

                            <View style={styles.container1}>

                                <Icom1 name="menu" style={styles.menuuicon} />

                                <Text style={styles.welcome}>Welcome <Text style={styles.namee}>Name</Text></Text>
                            </View>
                            <View>
                                <Icom2 name="bell" style={styles.bellicon} />
                            </View>
                        </View>

                    </View>
                    <View style={styles.navpart2}>
                        <View style={styles.nav2container}>
                            <Text style={styles.searchtext}>search</Text>
                            <Icom name="search1" style={styles.searchhicon} />
                        </View>

                    </View>

                </View>
                <ScrollView>
                    <View style={styles.subHomePagee}>
                        <View style={styles.subpart1}>
                            <Text style={styles.continue}>Continue Watching</Text>
                            <View style={styles.cards}>
                                <View style={styles.cardz}>
                                    <View style={styles.ImgePart}>
                                        <Image source={require('../../../assets/images/uxdesign.png')} style={styles.imggg} />
                                        {/* style={styles.imggg} */}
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
                                                {/* <View style={styles.percentageBar1}></View> */}
                                            </View>
                                            <Text style={styles.Completed}>79% Completed</Text>
                                        </View>
                                    </View>
                                </View>
                                <View style={styles.cardz}>
                                    <View style={styles.ImgePart}>
                                        <Image source={require('../../../assets/images/graphic.png')} style={styles.imggg} />
                                        {/* style={styles.imggg} */}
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
                                                {/* <View style={styles.percentageBar1}></View> */}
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
                                </View>
                            </ScrollView>
                        </View>
                        {/*  */}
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
                                </View>
                            </ScrollView>
                        </View>
                    </View>
                </ScrollView>
                <View style={styles.footerPart}>
                    <View style={styles.footerContainer}>
                        <Icom3 name="computer" style={styles.footerricon} />
                        <Icom4 name="home" style={styles.footerricon} />
                        <Icom4 name="users" style={styles.footerricon} />
                        <Icom4 name="layers" style={styles.footerricon} />
                        <Icom5 name="message-text" style={styles.footerricon} />
                    </View>
                </View>
            </View>
        </View>
    )
}

export default HomePage

const styles = StyleSheet.create({
    MainHomePagee: {
        height: '100%',
        width: '100%',
    },
    NavHomePagee: {
        height: responsiveHeight(14),
        flexDirection: 'column',
        gap: 10,
        padding: responsiveWidth(5),
        backgroundColor: '#fff'
    },
    navpart1: {
        borderWidth: 2,
        width: '100%',
        height: responsiveHeight(6),
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    navpart2: {
        borderWidth: 1.5,
        width: '100%',
        height: responsiveHeight(4),
        borderRadius: 15,
        borderColor: '#d6d6c2',
        alignItems: 'center',
        justifyContent: 'center'
    },
    searchhicon: {
        fontSize: responsiveScreenFontSize(2)
    },
    nav1container: {
        flexDirection: "row",
        width: responsiveWidth(84),
        height: responsiveHeight(5),
        alignItems: "center",
        justifyContent: 'space-between'
    },
    nav2container: {
        flexDirection: "row",
        width: responsiveWidth(80),
        alignItems: "center",
        justifyContent: 'space-between'
    },
    searchtext: {
        fontWeight: '400'
    },
    menuuicon: {
        fontSize: responsiveScreenFontSize(4),
        color: '#e6faff'
    },
    bellicon: {
        color: '#e6faff',
        fontSize: responsiveScreenFontSize(3),
    },
    container1: {
        flexDirection: 'row',
        alignItems: "center",
        gap: 10,
    },
    welcome: {
        fontWeight: '600',
        fontSize: responsiveFontSize(2.4),
        color: '#000'
    },
    namee: {
        fontWeight: '600',
        fontSize: responsiveFontSize(2.4),
        color: '#e6faff'
    },
    subHomePagee: {
        height: responsiveHeight(120),
        width: '100%',
        padding: responsiveWidth(5),
        backgroundColor: '#fff'
    },
    continue: {
        fontSize: responsiveScreenFontSize(2.2),
        fontWeight: '600',
        color: '#00a3ff'
    },
    cards: {
        flexDirection: 'column',
        gap: 5,
        height: responsiveHeight(24),
        padding: responsiveWidth(2)
    },
    cardz: {
        borderWidth: 1,
        height: responsiveHeight(10),
        borderRadius: 8,
        elevation: 5,
        backgroundColor: '#fff',
        borderColor: '#d6d6c2',
        flexDirection: 'row',
        padding: responsiveWidth(2),
        justifyContent: 'space-between'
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
        gap: 8,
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
        // backgroundColor:'#e0e0d1',
        // borderColor:'#e0e0d1',
        borderColor: '#1aa3ff',
        backgroundColor: '#1aa3ff',
        // alignItems:'center'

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
        // borderWidth:2,
        flexDirection: 'column',

    },
    Completed: {
        fontSize: responsiveFontSize(1),
        marginLeft: responsiveWidth(36),
        color: '#000'
    },
    subpart2: {
        // borderWidth:2,
        flexDirection: 'column',
        // gap:5,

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
        // borderWidth:2,
        height: responsiveHeight(8),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignContent: 'center'
    },
    typeContainer: {
        // borderWidth:1,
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
        // borderWidth:2,
        flexDirection: 'column',
        gap: 7,
        // marginTop:responsiveHeight(0.7),
        height: responsiveHeight(27)
    },
    subpart4: {
        // borderWidth:2,
        flexDirection: 'column',
        gap: 7,
        marginTop: responsiveHeight(0.7),
        height: responsiveHeight(27)
    },
    carddds: {
        // borderWidth:1,
        width: responsiveWidth(108),
        // backgroundColor:'yellow',
        flexDirection: 'row',
        justifyContent: "space-between",
        borderRadius: 10,
    },
    Cardd: {
        // borderWidth:2,
        height: responsiveHeight(22),
        width: responsiveWidth(34),
        borderRadius: 8,
        flexDirection: "column",
        // gap:2,

    },
    imggCont: {
        // borderWidth:2,
        // borderColor:'blue',
        height: responsiveHeight(14),
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    imaggg: {
        // borderWidth:2,
        borderColor: 'blue',
        height: responsiveHeight(13.5),
        width: '100%',
        borderRadius: 8,
    },
    textCont: {
        // borderWidth:2,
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
    // footer part
    footerPart: {
        // borderWidth:2,
        height: responsiveHeight(8),
        backgroundColor: '#00bdff',
        justifyContent: 'center',
        alignItems: 'center'
        // bottom:10
    },
    footerContainer: {
        // borderWidth:2,
        width: responsiveWidth(99),
        height: responsiveHeight(6),
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    footerricon: {
        fontSize: responsiveFontSize(2.7),
        color: '#fff',
        // borderWidth:2,
        padding: responsiveWidth(1),
        textAlign: 'center'
    },
})
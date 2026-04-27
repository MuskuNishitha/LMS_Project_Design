import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icom from 'react-native-vector-icons/AntDesign';
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import Icom3 from 'react-native-vector-icons/MaterialIcons';
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import { responsiveFontSize, responsiveHeight, responsiveScreenFontSize, responsiveWidth } from 'react-native-responsive-dimensions'

const VideosPage = () => {
    return (
        <View>
            <View style={styles.MainVideoPage}>
                {/* nav */}
                <View style={styles.NavVideoPage}>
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
                        <Text style={styles.watchvideo}>Watch Help Videos</Text>
                        <Text style={styles.learntouse}>Learn to use the app through our videos</Text>
                    </View>

                </View>
                {/* body */}
                <View style={styles.bodyPart}>
                    <View style={styles.SubContainer}>
                        <View style={styles.subpart1}>
                            <View style={styles.box1}>
                                <View>
                                    <Text style={styles.batch}>What is batch?</Text>
                                </View>
                                <View style={styles.middleLine}></View>

                                <View style={styles.videoo}>
                                    <Icom name="play" style={styles.playicon} />
                                    <Text style={styles.wtVideo}>watch Video</Text>
                                </View>
                            </View>
                            <View style={styles.box2}>
                                <View>
                                    <Text style={styles.batch}>What is batch?</Text>
                                </View>
                                <View style={styles.middleLine}></View>

                                <View style={styles.videoo}>
                                    <Icom name="play" style={styles.playicon} />
                                    <Text style={styles.wtVideo}>watch Video</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={styles.SubContainer1}>
                        <View style={styles.textpart}>
                            <Text style={styles.firstbatch}>Create your first batch</Text>
                            <Text style={styles.createbatch}>Tap to create new batch</Text>
                        </View>
                        <View style={styles.btnContainer}>
                            <Text style={styles.batchtext}>Create batch</Text>
                        </View>
                    </View>
                    <View style={styles.SubContainer3}>
                        <View style={styles.plusiconContainerr}>
                            <Icom1 name="plus" style={styles.plusicon} />
                        </View>
                    </View>
                </View>

                <View>

                </View>
                {/* footer */}
                <View style={styles.footerpart}>
                    <View style={styles.footercontainer}>
                        <View style={styles.iconnn}>
                            <Icom3 name="computer" style={styles.footerriconn} />
                        </View>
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

export default VideosPage

const styles = StyleSheet.create({
    MainVideoPage: {
        // borderWidth:2,
        height: '100%',
        width: '100%',
        // backgroundColor:'yellow'
    },
    NavVideoPage: {

        height: responsiveHeight(16),
        flexDirection: 'column',
        // gap:5,
        padding: responsiveWidth(5),
        backgroundColor: '#fff',
        // borderWidth:2
    },
    navpart1: {
        borderWidth: 2,
        width: '100%',
        height: responsiveHeight(6),
        // backgroundColor:'#09BFFD',
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    navpart2: {
        // borderWidth:1.5,
        width: '100%',
        height: responsiveHeight(7),
        borderColor: '#8a8a5c',
        borderBottomWidth: 1,
        flexDirection: 'column',
        justifyContent: 'space-around',
        padding: responsiveWidth(1)
    },
    nav1container: {
        flexDirection: "row",
        width: responsiveWidth(84),
        height: responsiveHeight(5),
        alignItems: "center",
        justifyContent: 'space-between'
    },
    watchvideo: {
        // borderWidth:1,
        fontSize: responsiveFontSize(2),
        color: '#000'
    },
    learntouse: {
        fontSize: responsiveFontSize(1.5),
        color: '#000'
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
    SubContainer: {
        // borderWidth:1,
        width: '100%',
        height: responsiveHeight(17),
        borderColor: '#d6d6c2',
        borderBottomWidth: 1,
        padding: responsiveWidth(2),
        flexDirection: 'column',
        // alignItems:'center'
    },
    SubContainer1: {
        // borderWidth:1,
        width: '100%',
        height: responsiveHeight(28),
        // borderColor:'#d6d6c2', 
        // borderBottomWidth:1, 
        padding: responsiveWidth(2),
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40
    },
    subpart1: {
        // borderWidth:1,
        height: '100%',
        flexDirection: 'row',
        justifyContent: 'space-evenly'
    },
    box1: {
        borderWidth: 1,
        width: responsiveWidth(43),
        height: responsiveHeight(14),
        borderRadius: 8,
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        backgroundColor: '#ff751a',
        borderColor: "#ff751a",
        padding: responsiveWidth(1.5)
    },
    box2: {
        borderWidth: 1,
        width: responsiveWidth(43),
        height: responsiveHeight(14),
        borderRadius: 8,
        flexDirection: 'column',
        justifyContent: 'space-evenly',
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        padding: responsiveWidth(1.5)
    },
    videoo: {
        // borderWidth:2,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    middleLine: {
        borderWidth: 1,
        width: responsiveWidth(37),
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#fff',
        height: responsiveHeight(0.2),
        backgroundColor: '#FFF'
    },

    batch: {
        // borderWidth:2,
        // paddingLeft:responsiveWidth(2),
        color: '#fff'
    },
    playicon: {
        fontSize: responsiveFontSize(2)
    },
    wtVideo: {
        fontSize: responsiveFontSize(1.5),
        color: "#fff"
    },
    subpart2: {
        borderWidth: 2,
    },
    btnContainer: {
        borderWidth: 2,
        width: responsiveWidth(80),
        height: responsiveHeight(5),
        justifyContent: 'center',
        borderRadius: 5,
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
    },
    batchtext: {
        textAlign: 'center',
        // padding: responsiveWidth(0.7),
        fontSize: responsiveFontSize(1.8),
        color: '#fff',
        fontWeight: "500"

    },
    firstbatch: {
        fontSize: responsiveFontSize(2),
        color: '#000'
    },
    createbatch: {
        fontSize: responsiveFontSize(1.8),
        color: "#000"
    },
    bodyPart: {
        // borderWidth:1,
        height: responsiveHeight(76),
        width: '100%',
        backgroundColor: '#fff'
    },
    SubContainer3: {
        // borderWidth:2,
        height: responsiveHeight(30),
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        padding: responsiveWidth(3)
    },
    plusiconContainerr: {
        borderWidth: 2,
        width: responsiveWidth(10),
        height: responsiveHeight(5),
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        borderRadius: 100,
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        alignItems: 'center',
        justifyContent: 'center'
        // padding:responsiveWidth(5)
    },
    plusicon: {
        fontSize: responsiveScreenFontSize(3),
        color: '#e6faff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    // footer
    footerpart: {
        // borderWidth:2,
        height: responsiveHeight(8),
        backgroundColor: '#00bdff',
        justifyContent: 'center',
        alignItems: 'center'
        // bottom:10
    },
    footercontainer: {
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
    footerriconn: {
        fontSize: responsiveFontSize(2.8),
        color: '#00bdff',
        borderWidth: 1,
        // padding:responsiveWidth(1),
        textAlign: 'center',
        width: responsiveWidth(10),
        backgroundColor: '#fff',
        borderColor: '#fff'
    },



})
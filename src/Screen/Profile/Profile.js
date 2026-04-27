import { Pressable, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import Icom1 from 'react-native-vector-icons/AntDesign';
import Icom2 from 'react-native-vector-icons/EvilIcons';
import Icom3 from 'react-native-vector-icons/Feather';
import Icom4 from 'react-native-vector-icons/Octicons';
import Icom5 from 'react-native-vector-icons/FontAwesome6';
import Icom6 from 'react-native-vector-icons/MaterialIcons';
import Icom7 from 'react-native-vector-icons/FontAwesome';
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';

const Profile = () => {
    const [expandedIndex, setExpandedIndex] = useState(0);
    const navigation = useNavigation()
    const profileImage = useRef()

    const toggleSection = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };
    return (
        <View>
            <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
            </StatusBar>
            <Pressable onPress={() => navigation.goBack()}>
                <View style={styles.top_content}>
                    <Icom1 name="arrowleft" style={styles.arrow_con} />
                </View>
            </Pressable>

            <View style={styles.MainStudentInfoPage}>
                {/* nav */}
                <View>
                    <View style={styles.NavStudentInfoPage}>
                        <View style={styles.iconandstudname}>
                            <View>
                                <View style={styles.usericonpart}>
                                    <Icom1 name="user" style={styles.userricon} />
                                    <Pressable onPress={() => profileImage.current.open()}>
                                        <View style={styles.editiconpart}>
                                            <Icom2 name="pencil" style={styles.editticon} />
                                        </View>
                                    </Pressable>
                                </View>

                            </View>
                            <Text style={styles.studnameheading}>Student Name</Text>
                        </View>
                    </View>
                    <View style={styles.infoContainer}>
                        <Text style={styles.infooo}>INFO</Text>
                    </View>
                    <View style={styles.scorll_content}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.scroll_inside}>
                                <SafeAreaView style={styles.container}>
                                    <View style={styles.item}>
                                        <TouchableOpacity
                                            onPress={() => toggleSection(0)}
                                            style={styles.header}
                                        >
                                            <View style={styles.to_flexxxx}>
                                                <View style={styles.inside_flex}>
                                                    <View style={styles.make_circle}><Text style={styles.numbberrr}>1</Text></View>
                                                    <View><Text style={styles.about_contentt}>About</Text></View>
                                                </View>




                                                <View style={styles.to_flex_container}>
                                                    <Pressable onPress={() => navigation.navigate('editProfileAbout')}>
                                                        {
                                                            expandedIndex === 0 ? (<>
                                                                <View style={styles.to_flex}>
                                                                    <Icom3 name='edit' style={styles.iconnnn} />
                                                                    <Text style={styles.edit_Con}>Edit</Text>
                                                                </View>
                                                            </>) : (<></>)
                                                        }
                                                    </Pressable>
                                                    {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                    <Icom3
                                                        name={expandedIndex === 0 ? "chevron-up" : "chevron-down"}
                                                        style={styles.down_arrow}
                                                    />


                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        {expandedIndex === 0 && (
                                            <View style={styles.container_expand}>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom3 name="user" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>About</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.make_to_}>

                                                    <View style={styles.to_flexx_containerr}>
                                                        <View>
                                                            <Icom4 name="home" style={styles.for_icnon} />
                                                        </View>
                                                        <View style={styles.flex_content}>
                                                            <View>
                                                                <Text style={styles.insitname}>Institute Name</Text>
                                                            </View>
                                                            <View>
                                                                <Text style={styles.name_of_ins}>Nishitha Classes</Text>
                                                            </View>
                                                        </View>
                                                    </View>
                                                    <View style={styles.to_flexx_containerrrr}>
                                                        <View>
                                                            <Icom4 name="home" style={styles.for_icnon} />
                                                        </View>
                                                        <View style={styles.flex_content}>
                                                            <View>
                                                                <Text style={styles.insitname}>What do you teach ?</Text>
                                                            </View>
                                                            <View>
                                                                <Text style={styles.name_of_ins}>Select Category</Text>
                                                            </View>
                                                        </View>
                                                    </View>
                                                </View>
                                            </View>
                                        )}
                                    </View>

                                    {/* Accordion Item #2 */}
                                    <View style={styles.item}>
                                        <TouchableOpacity
                                            onPress={() => toggleSection(1)}
                                            style={styles.header}
                                        >
                                            <View style={styles.to_flexxxx}>
                                                <View style={styles.inside_flex}>
                                                    <View style={styles.make_circle}><Text style={styles.numbberrr}>2</Text></View>
                                                    <View><Text style={styles.about_contentt}>Basic Information</Text></View>
                                                </View>
                                                <View style={styles.to_flex_container}>
                                                    <Pressable onPress={() => navigation.navigate('editProfileBasicInfirmation')}>
                                                        {
                                                            expandedIndex === 1 ? (<>
                                                                <View style={styles.to_flex}>
                                                                    <Icom3 name='edit' style={styles.iconnnn} />
                                                                    <Text style={styles.edit_Con}>Edit</Text>
                                                                </View>
                                                            </>) : (<></>)
                                                        }
                                                    </Pressable>
                                                    {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                    <Icom3
                                                        name={expandedIndex === 1 ? "chevron-up" : "chevron-down"}
                                                        style={styles.down_arrow}
                                                    />

                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        {expandedIndex === 1 && (
                                            <View style={styles.basic_info}>
                                                <View style={styles.to_flexx_containerr}>
                                                    <View>
                                                        <Icom3 name="user" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.flex_content}>
                                                        <View>
                                                            <Text style={styles.insitname}>Name</Text>
                                                        </View>
                                                        <View>
                                                            <Text style={styles.name_of_ins}>Nishitha Reddy</Text>
                                                        </View>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom3 name="user" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>State</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom1 name="mail" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Email</Text>
                                                    </View>
                                                </View>

                                                <View style={styles.to_flexx_containerr}>
                                                    <View>
                                                        <Icom3 name="user" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.flex_content}>
                                                        <View>
                                                            <Text style={styles.insitname}>Mobile</Text>
                                                        </View>
                                                        <View>
                                                            <Text style={styles.name_of_ins}>+91 7416264657</Text>
                                                        </View>
                                                    </View>
                                                </View>
                                                <View style={styles.to_flexx_containerr}>
                                                    <View>
                                                        <Icom5 name="bag-shopping" style={styles.for_icnon} />
                                                    </View>
                                                    <View style={styles.flex_content}>
                                                        <View>
                                                            <Text style={styles.insitname}>Years Of teaching experience</Text>
                                                        </View>
                                                        <View>
                                                            <Text style={styles.name_of_ins}>0</Text>
                                                        </View>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom6 name="date-range" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Date of Birth</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        )}
                                    </View>

                                    {/* Accordion Item #3 */}
                                    <View style={styles.item}>
                                        <TouchableOpacity
                                            onPress={() => toggleSection(2)}
                                            style={styles.header}
                                        >
                                            <View style={styles.to_flexxxx}>
                                                <View style={styles.inside_flex}>
                                                    <View style={styles.make_circle}><Text style={styles.numbberrr}>3</Text></View>
                                                    <View><Text style={styles.about_contentt}>Tax Details</Text></View>
                                                </View>
                                                <View style={styles.to_flex_container}>
                                                    {/* nishi */}
                                                    <Pressable onPress={() => navigation.navigate('editProfileTaxDetails')}>
                                                        {
                                                            expandedIndex === 2 ? (<>
                                                                <View style={styles.to_flex}>
                                                                    <Icom3 name='edit' style={styles.iconnnn} />
                                                                    <Text style={styles.edit_Con}>Edit</Text>
                                                                </View>
                                                            </>) : (<></>)
                                                        }
                                                    </Pressable>
                                                    <Icom3
                                                        name={expandedIndex === 2 ? "chevron-up" : "chevron-down"}
                                                        style={styles.down_arrow}
                                                    />
                                                    {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        {expandedIndex === 2 && (
                                            <View style={styles.containerrrr}>
                                                <View style={styles.sub_width}>
                                                    <Text style={styles.content_colorr}>Billing Details</Text>
                                                </View>
                                                <View style={styles.sub_width}>
                                                    <Text style={styles.content_colorr}>GSTIN</Text>
                                                </View>
                                                <View style={styles.sub_width1}>
                                                    <Text style={styles.content_colorr}>Tax(in %)</Text>
                                                    <Text style={styles.content_colorr}>0</Text>

                                                </View>
                                                <View style={styles.sub_width}>
                                                    <Text style={styles.content_colorr}>Address</Text>
                                                </View>

                                            </View>
                                        )}
                                    </View>
                                    <View style={styles.item}>
                                        <TouchableOpacity
                                            onPress={() => toggleSection(3)}
                                            style={styles.header}
                                        >
                                            <View style={styles.to_flexxxx}>
                                                <View style={styles.inside_flex}>
                                                    <View style={styles.make_circle}><Text style={styles.numbberrr}>4</Text></View>
                                                    <View><Text style={styles.about_contentt}>Social Media Links</Text></View>
                                                </View>
                                                <View style={styles.to_flex_container}>
                                                    <Pressable onPress={() => navigation.navigate('editProfileSocialMediaLinks')}>
                                                        {
                                                            expandedIndex === 3 ? (<>
                                                                <View style={styles.to_flex}>
                                                                    <Icom3 name='edit' style={styles.iconnnn} />
                                                                    <Text style={styles.edit_Con}>Edit</Text>
                                                                </View>
                                                            </>) : (<></>)
                                                        }
                                                    </Pressable>
                                                    {/* <Icom3 name="chevron-down" style={styles.down_arrow} /> */}
                                                    <Icom3
                                                        name={expandedIndex === 0 ? "chevron-up" : "chevron-down"}
                                                        style={styles.down_arrow}
                                                    />
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        {expandedIndex === 3 && (
                                            <View style={styles.social_media}>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom7 name="facebook-f" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Facebook</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom7 name="telegram" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Telegram Chat</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom7 name="telegram" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Telegram Group</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom1 name="instagram" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Instagram</Text>
                                                    </View>
                                                </View>
                                                <View style={styles.to_make_flex}>
                                                    <View>
                                                        <Icom7 name="map-marker" style={styles.colorrrr} />
                                                    </View>
                                                    <View style={styles.tigive_underline}>
                                                        <Text style={styles.color_content}>Google Maps</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        )}
                                    </View>
                                </SafeAreaView>
                            </View>
                        </ScrollView>
                    </View>

                    <RBSheet
                        ref={profileImage}
                        height={130}
                        openDuration={350}
                        draggable={true}
                        customStyles={{
                            wrapper: {
                                backgroundColor: 'rgba(0,0,0,.6)',
                            },
                            draggableIcon: {
                                backgroundColor: '#EFEEF3',
                            },
                            container: {
                                borderTopLeftRadius: 16,
                                borderTopRightRadius: 16,
                            },
                        }}
                        customAvoidingViewProps={{
                            enabled: false,
                        }}>
                        <View style={{ height: '100%' }}>
                            <View style={styles.container_uploard}>
                                <Icom1 name='upload' style={styles.uploard} />
                                <Text style={styles.uploard_con}>Upload Photo</Text>
                            </View>
                            <View>
                                <Text style={styles.cancel_text}>Cancel</Text>
                            </View>
                        </View>
                    </RBSheet>

                </View>

            </View>
        </View>
    )
}

export default Profile

const styles = StyleSheet.create({
    MainStudentInfoPage: {
        height: '100%',
        width: '100%',
        backgroundColor: '#f2f2f2',
        flexDirection: 'column',
        gap: 10
    },
    top_content: {
        height: responsiveHeight(6),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        justifyContent: "center",
        padding: responsiveWidth(4)
    },
    arrow_con: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.5),
    },
    container_uploard: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        borderBottomWidth: 1,
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        paddingLeft: responsiveWidth(5),
        borderColor: "#e6e6e6"
    },
    uploard: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
    },
    uploard_con: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
    },
    cancel_text: {
        color: "#ff1a1a",
        fontSize: responsiveFontSize(2),
        textTransform: "uppercase",
        textAlign: "center",
        paddingTop: responsiveHeight(1)
    },
    NavStudentInfoPage: {
        borderWidth: 2,
        height: responsiveHeight(18),
        backgroundColor: '#0193FD',
        borderColor: '#0193FD',
        alignItems: 'center',
        justifyContent: 'center'
    },
    iconandstudname: {
        // borderWidth:2,
        width: '100%',
        height: responsiveHeight(16),
        flexDirection: 'row',
        gap: 25,
        alignItems: 'center',
        padding: responsiveWidth(2)
        // height:'100%'
    },
    usericonpart: {
        borderWidth: 2,
        height: responsiveHeight(12),
        width: responsiveWidth(25),
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#d9d9d9',
        borderColor: '#d9d9d9'
    },
    editiconpart: {
        borderWidth: 2,
        height: responsiveHeight(4),
        width: responsiveWidth(8),
        borderRadius: 100,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: responsiveWidth(18),
        backgroundColor: '#fff',
        borderColor: '#fff'
        // marginTop:responsiveHeight(3)
        // marginBottom:responsiveHeight(2)
    },
    userricon: {
        fontSize: responsiveFontSize(7),
        color: '#000',
        // borderWidth:2,
        alignItems: 'center',
        marginTop: responsiveHeight(3.5)
    },
    editticon: {
        color: '#0066ff',
        fontSize: responsiveFontSize(3),
        alignItems: 'center',
        justifyContent: 'center',
        // borderWidth:2,
        marginBottom: responsiveHeight(0.6)
    },
    studnameheading: {
        // borderWidth:2,
        fontSize: responsiveFontSize(2.8),
        fontWeight: '400',
        color: '#fff'
    },
    infoContainer: {
        height: responsiveHeight(6),
        justifyContent: 'flex-end',
        backgroundColor: '#fff',
    },
    scorll_content: {
        height: responsiveHeight(75),
        width: responsiveWidth(100),
    },
    scroll_inside: {
        height: "100%",
        width: "100%"
    },
    infooo: {
        borderBottomWidth: 3,
        borderColor: '#00bdff',
        height: responsiveHeight(3.8),
        fontWeight: "600",
        fontSize: responsiveFontSize(2),
        width: responsiveWidth(22),
        textAlign: 'center',
        color: '#000'
    },

    // --------------------


    container: {
        marginTop: responsiveHeight(1.4)
    },
    item: {
        marginBottom: 10,
        borderWidth: 1,
        width: responsiveWidth(100),
        borderColor: '#ccc',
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
        fontSize: responsiveFontSize(2.7),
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
        padding: responsiveWidth(3)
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
        height: responsiveHeight(30),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        padding: responsiveWidth(4)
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
    flex_content: {
        display: "flex",
        gap: 10,
        // alignItems:"center"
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
import { Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/FontAwesome'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icon5 from 'react-native-vector-icons/Octicons'
import { useNavigation } from '@react-navigation/native'
import { Picker } from '@react-native-picker/picker'
import RBSheet from 'react-native-raw-bottom-sheet'
import ChatIcon from 'react-native-vector-icons/Ionicons'
import PhotosIcon from 'react-native-vector-icons/Foundation'
import GroupIcon from 'react-native-vector-icons/MaterialIcons'
import BatchNoticeIcon from 'react-native-vector-icons/AntDesign'
import BoardCastIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import FileIcon from 'react-native-vector-icons/Octicons'

const ClassplusContent = () => {
    const addContent = useRef()
    const dots = useRef()
    const navigation = useNavigation()
    const [selectedValue, setSelectedValue] = useState('');
    const [visible, setVisible] = useState(false)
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
                        <Text style={styles.header_content_text}>ClassPlus Content</Text>
                    </View>
                </View>
                <Pressable onPress={() => navigation.navigate('myLibrarySearch')}>
                    <View>
                        <Icon3 name="search" style={styles.send_content} />
                    </View>
                </Pressable>
            </View>
            <View style={styles.container_sub}>
                <View style={styles.total_cont}>
                    <Text style={styles.total_content_text}>Total</Text>
                    <Text style={styles.number_of}>[4]</Text>
                </View>
                <Pressable onPress={() => setVisible(!visible)}>
                    <View>
                        <View style={styles.total_cont}>
                            <Text style={styles.recent}>Recent</Text>
                            <Icon4 name="chevron-down" style={styles.down_arrow} />
                        </View>
                    </View>
                </Pressable>
            </View>
            <View style={styles.top_content_to_scroll}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Pressable onPress={() => navigation.navigate('classplusContent')}>
                        <View style={styles.sub_text}>
                            <View style={styles.container_file}>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>State Board</Text>
                                        <Text style={styles.date}>22, Apr</Text>
                                    </View>
                                </View>
                                <Pressable onPress={() => dots.current.open()}>
                                    <View>
                                        <Icon4 name="dots-three-vertical" style={styles.dots_color} />
                                    </View>
                                </Pressable>
                            </View>
                            <View style={styles.container_file}>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>ICSE School Academics</Text>
                                        <Text style={styles.date}>23, Mar</Text>
                                    </View>
                                </View>
                                <Pressable onPress={() => dots.current.open()}>
                                    <View>
                                        <Icon4 name="dots-three-vertical" style={styles.dots_color} />
                                    </View>
                                </Pressable>
                            </View>
                            <View style={styles.container_file}>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>CBSE School Academics</Text>
                                        <Text style={styles.date}>13, Mar</Text>
                                    </View>
                                </View>
                                <Pressable onPress={() => dots.current.open()}>
                                    <View>
                                        <Icon4 name="dots-three-vertical" style={styles.dots_color} />
                                    </View>
                                </Pressable>
                            </View>
                            <View style={styles.container_file}>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>Competitive Exams</Text>
                                        <Text style={styles.date}>08, Mar</Text>
                                    </View>
                                </View>
                                <Pressable onPress={() => dots.current.open()}>
                                    <View>
                                        <Icon4 name="dots-three-vertical" style={styles.dots_color} />
                                    </View>
                                </Pressable>
                            </View>
                            {
                                visible === true ?
                                    (<>
                                        <View style={styles.to_end_to_flex}>
                                            <View style={styles.content_share}>
                                                <View>
                                                    <Text style={styles.name_content}>Name</Text>
                                                </View>
                                                <View>
                                                    <Text style={styles.recent_contenttt}>Recent</Text>
                                                </View>
                                            </View>
                                        </View>
                                    </>) :
                                    (<></>)
                            }
                        </View>
                    </Pressable>
                </ScrollView>
            </View>
            <View style={styles.down_cottonsntent_bu}>
                <Pressable onPress={() => navigation.navigate('share_in_Batch')}>
                    <View style={styles.btn_container1}>
                        <Text style={styles.share_in}>Share in Batch</Text>
                    </View>
                </Pressable>
            </View>

            <RBSheet
                ref={addContent}
                height={300}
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
                    <View style={styles.height_for_ccc_}>
                        <View style={styles.height_for_cc}>
                            <Pressable onPress={() => navigation.navigate('createFloder')}>
                                <View style={styles.containerrr}>
                                    <View>
                                        <FileIcon name='file-directory' style={styles.icons_chat} />
                                    </View>
                                    <View><Text style={styles.conversation}>Create Floder</Text></View>
                                </View>
                            </Pressable>
                            <Pressable >
                                <View style={styles.containerrr}>
                                    <View>
                                        <PhotosIcon name='photo' style={styles.icons_chat} />
                                    </View>
                                    <View><Text style={styles.conversation}>Upload Photos</Text></View>
                                </View>
                            </Pressable>
                            <Pressable  >
                                <View style={styles.containerrr}>
                                    <View>
                                        <BatchNoticeIcon name='file1' style={styles.icons_chat} />
                                    </View>
                                    <View><Text style={styles.conversation}>Upload Documents</Text></View>
                                </View>
                            </Pressable>
                            <Pressable onPress={() => navigation.navigate('add_Link')}>
                                <View style={styles.containerrr}>
                                    <View>
                                        <Icon4 name='link' style={styles.icons_chat} />
                                    </View>
                                    <View><Text style={styles.conversation}>Add Link</Text></View>
                                </View>
                            </Pressable>
                            <Pressable onPress={() => navigation.navigate('add_Link')}>
                                <View style={styles.containerrr}>
                                    <View>
                                        <Icon2 name='youtube' style={styles.icons_chat} />
                                    </View>
                                    <View><Text style={styles.conversation}>Add Youtube Video</Text></View>
                                </View>
                            </Pressable>
                        </View>
                    </View>

                </View>
            </RBSheet>
            <RBSheet
                ref={dots}
                height={150}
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
                <View style={{ height: "100%" }}>
                    <View style={styles.container_flex}>

                        <View style={styles.container_centerrr}>
                            <View style={styles.container_height}>
                                <View style={styles.contain1}>
                                    <Icon5 name="file-directory" style={styles.file_icon1} />
                                </View>
                                <View>
                                    <Text style={styles.contemt_app1}>ClassPlus Content</Text>
                                </View>
                            </View>
                            <View style={styles.to_flex}>
                                <View>
                                    <Icon name="pluscircleo" style={styles.add_cion} />
                                </View>
                                <View><Text style={styles.contentss}>Share in Batch</Text></View>
                            </View>
                        </View>
                    </View>
                </View>
            </RBSheet>
        </View>
    )
}

export default ClassplusContent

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
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    container_sub: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#fff",
        elevation: 3,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    },
    total_content_text: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    number_of: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    center_content: {
        height: responsiveHeight(28),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center"
    },
    box_Content: {
        height: responsiveHeight(25),
        width: responsiveWidth(95),
        borderWidth: 4,
        backgroundColor: "#ffff",
        borderRadius: 10,
        padding: responsiveHeight(3),
        borderColor: "#e6e6e6",
        // elevation: ,
    },
    to_givegap: {
        gap: 30,
    },
    to_give_dpace: {
        gap: 10,
    },
    height_for_ccc_: {
        height: "100%",
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        // borderBottomWidth: 1,
        // borderColor: "#e6e6e6"
    },
    height_for_cc: {
        marginTop: responsiveHeight(1.5),

        display: "flex",
        gap: 10,
        paddingLeft: responsiveWidth(6)
    }
    ,
    cancel_content: {
        color: "#ff0000",
        textTransform: "uppercase",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500",
        textAlign: "center"
    },
    containerrr: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        // justifyContent:"space-around",
        justifyContent: "flex-start",
        gap: 15,
        height: responsiveHeight(5),
    },
    icons_chat: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.4)
    },
    conversation: {
        fontSize: responsiveFontSize(1.8),
        color: "#000",
        fontWeight: "400"
    },
    bold_content: {
        fontSize: responsiveFontSize(2.1),
        color: "#000",
        fontWeight: "bold"
    },
    ready_content: {
        fontSize: responsiveFontSize(1.9),
        color: "#000",
        fontWeight: "400"
    },
    greencolor: {
        fontSize: responsiveFontSize(2.1),
        color: "#00cc44"
    },
    containerr: {
        width: "100%",
        height: responsiveHeight(11),
        alignItems: "center",
        justifyContent: "center",
        marginTop: responsiveHeight(-2.3),
        paddingLeft: responsiveWidth(73),
    },
    content: {
        height: responsiveHeight(10),
        width: responsiveWidth(21)
    },
    recent: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    down_arrow: {
        color: "#000",
        fontSize: responsiveFontSize(2.4)
    },
    top_content_to_scroll: {
        height: responsiveHeight(78),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    sub_text: {
        height: "100%",
        width: "100%",
        gap: 5,
    },
    container_file: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        // borderWidth: 1,
        // elevation: 1,
        borderColor: "#e6e6e6",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    },
    inside_content: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 10,
    },
    contain: {
        borderWidth: 2,
        borderColor: "#e6e6e6",
        height: responsiveHeight(6),
        width: responsiveWidth(12),
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    container_flex: {
        alignItems: "center",
        justifyContent: "center"
    },
    container_centerrr: {
        height: "100%",
        width: responsiveWidth(90),
        // backgroundColor: "red"
    },
    container_height: {
        height: responsiveHeight(8),
        width: "100%",
        // backgroundColor: "yellow",ss
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 1,
        borderColor: "#e6e6e6",
        gap: 10,
    },
    contain1: {
        borderWidth: 2,
        borderColor: "#e6e6e6",
        height: responsiveHeight(6),
        width: responsiveWidth(12),
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    file_icon: {
        color: "#0193FD",
        fontSize: responsiveFontSize(3)
    },
    file_icon1: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2.3)
    },
    name_content: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    recent_contenttt: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    content_share: {
        top: -300,
        left: 230,
        display: "flex",
        position: "absolute",
        gap: 10,
        padding: responsiveWidth(2),
        height: responsiveWidth(21),
        width: responsiveWidth(45),
        backgroundColor: "#ffff",
        elevation: 25,
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#e6e6e6'
    },
    down_cottonsntent_bu: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        elevation: 5,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center"
    },
    dots_color: {
        color: "#000",
        fontSize: responsiveFontSize(2)
    },
    contemt_app: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    contemt_app1: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "400"
    },
    to_flex: {
        height: responsiveHeight(5),
        width: "100%",
        paddingLeft: responsiveWidth(3),
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
    },
    add_cion: {
        color: "#000",
        fontSize: responsiveFontSize(2)
    },
    contentss: {
        color: "#000",
        fontSize: responsiveFontSize(1.8)
    },
    date: {
        color: "#000",
        fontSize: responsiveFontSize(1.7),
        fontWeight: "400"
    },
    appname: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500"
    },
    btn_container1: {
        height: responsiveHeight(6),
        width: responsiveWidth(90),
        backgroundColor: "#ffff",
        borderRadius: 5,
        borderWidth: 2,
        borderColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    btn_container2: {
        height: responsiveHeight(6),
        width: responsiveWidth(45),
        backgroundColor: "#0193FD",
        borderRadius: 5,
        borderWidth: 1,
        borderColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    share_in: {
        color: "#0193FD",
        fontWeight: "700",
        fontSize: responsiveFontSize(1.8)
    },
    share_in2: {
        color: "#fff",
        fontWeight: "700",
        fontSize: responsiveFontSize(1.8)
    },
})
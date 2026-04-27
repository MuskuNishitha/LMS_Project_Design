import { Image, Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/FontAwesome'
import Icon1 from 'react-native-vector-icons/FontAwesome6'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Ionicons'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import RBSheet from 'react-native-raw-bottom-sheet'
import ChatIcon from 'react-native-vector-icons/Ionicons'
import GroupIcon from 'react-native-vector-icons/MaterialIcons'
import BatchNoticeIcon from 'react-native-vector-icons/AntDesign'
import BoardCastIcon from 'react-native-vector-icons/MaterialCommunityIcons'
import { useNavigation } from '@react-navigation/native'
import Icom6 from 'react-native-vector-icons/Fontisto';
import Icom7 from 'react-native-vector-icons/MaterialCommunityIcons';

const ChatPage = () => {
    const Chat = useRef()
    const [isRBSheetOpen, setIsRBSheetOpen] = useState(false);
    const navigation = useNavigation()
    const toggleRBSheet = () => {
        if (isRBSheetOpen) {
            Chat.current.close();
            setIsRBSheetOpen(false);
        } else {
            Chat.current.open();
            setIsRBSheetOpen(true);
        }
    };
    return (
        <View>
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
                    <View style={styles.to_make_centerrrr}>
                        <View style={styles.search_container}>
                            <View>
                                <Icon name="search" style={styles.searicon} />
                            </View>
                            <View>
                                <TextInput
                                    placeholder='Search By Name'
                                    style={styles.searchinputtt}
                                    placeholderTextColor={"#000"}
                                />
                            </View>
                        </View>
                    </View>
                    <View style={styles.subContainerofConversation}>
                        <View style={styles.converPart1}>
                            <View style={styles.msgPart}>
                                <Image source={require('../../../assets/images/msgiconn.png')} style={styles.msglogo} />
                            </View>
                            <View style={styles.converText}>
                                <Text style={styles.thicktext}>No conversation yet</Text>
                                <Text style={styles.thintext}>Tap on the + icon to start a new Conversation</Text>
                            </View>
                        </View>
                        <Pressable style={styles.converPart2}
                            onPress={() => Chat.current.open()}
                        >
                            <View>
                                <View style={styles.plusiconContainerr}>
                                    <Icom1 name="plus" style={styles.plusicon} />
                                </View>
                            </View>
                        </Pressable>
                    </View>
                </View>
                {/* <View style={styles.down_content}>
                    <Pressable onPress={() => navigation.navigate('batches')}>
                        <View style={styles.insdie_single}>
                            <View>
                                <Icon2 name="shopping-bag" style={styles.icons_down} />
                            </View>
                            <View>
                                <Text style={styles.content_color}>Batches</Text>
                            </View>
                        </View>
                    </Pressable>
                    <Pressable onPress={() => navigation.navigate('mainPage')}>
                        <View style={styles.insdie_single}>
                            <View>
                                <Icon4 name="home" style={styles.icons_down} />
                            </View>
                            <View>
                                <Text style={styles.content_color}>Home</Text>
                            </View>
                        </View>
                    </Pressable>
                    <Pressable onPress={() => navigation.navigate('students')}>
                        <View style={styles.insdie_single}>
                            <View>
                                <Icon2 name="users" style={styles.icons_down} />
                            </View>
                            <View>
                                <Text style={styles.content_color}>Students</Text>
                            </View>
                        </View>
                    </Pressable>

                    <Pressable onPress={() => navigation.navigate('layers')}>
                        <View style={styles.insdie_single}>
                            <View>
                                <Icom4 name="layers" style={styles.icons_down} />
                            </View>
                            <View>
                                <Text style={styles.content_color}>Grow</Text>
                            </View>
                        </View>
                    </Pressable>
                    <Pressable onPress={() => navigation.navigate('chatPage')}>
                        <View style={styles.insdie_single}>
                            <View>
                                <Icom5 name="message-text" style={styles.icons_down1} />
                            </View>
                            <View>
                                <Text style={styles.content_color1}>Chats</Text>
                            </View>
                        </View>
                    </Pressable>
                </View> */}
                <RBSheet
                    ref={Chat}
                    height={300}
                    onClose={() => setIsRBSheetOpen(false)}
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
                                <Pressable onPress={() => {
                                    navigation.navigate('startConversation')
                                    Chat.current.close()
                                }
                                }>
                                    <View style={styles.containerrr}>
                                        <View>
                                            <ChatIcon name='chatbox-ellipses-outline' style={styles.icons_chat} />
                                        </View>
                                        <View><Text style={styles.conversation}>Start a Conversation</Text></View>
                                    </View>
                                </Pressable>
                                <Pressable onPress={() => {
                                    Chat.current.close()
                                    navigation.navigate('newGroupChat')
                                }}>
                                    <View style={styles.containerrr}>
                                        <View>
                                            <GroupIcon name='group' style={styles.icons_chat} />
                                        </View>
                                        <View><Text style={styles.conversation}>New Group Chat</Text></View>
                                    </View>
                                </Pressable>
                                <Pressable onPress={() => {
                                    navigation.navigate('start_A_BroadCast')
                                    Chat.current.close()
                                }}>
                                    <View style={styles.containerrr}>
                                        <View>
                                            <BoardCastIcon name='vibrate' style={styles.icons_chat} />
                                        </View>
                                        <View><Text style={styles.conversation}>Start a broadcast</Text></View>
                                    </View>
                                </Pressable>
                                <Pressable onPress={() => {
                                    navigation.navigate('multiple_Batch_Notice')
                                    Chat.current.close()
                                }

                                }>
                                    <View style={styles.containerrr}>
                                        <View>
                                            <BatchNoticeIcon name='notification' style={styles.icons_chat} />
                                        </View>
                                        <View><Text style={styles.conversation}>Multiple batch notice</Text></View>
                                    </View>
                                </Pressable>
                            </View>
                        </View>
                        <Pressable onPress={() => Chat.current.close()}>
                            <View style={styles.container_Sub}>
                                <Text style={styles.cancel_content}>Cancel</Text>
                            </View>
                        </Pressable>
                    </View>
                </RBSheet>

            </View >
        </View>
    )
}

export default ChatPage

const styles = StyleSheet.create({
    total_containerrrr: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"

        // 09BFFD
        //0193FD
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
        backgroundColor: "#e6e6e6",
    },
    to_make_centerrrr: {
        height: responsiveHeight(9),
        justifyContent: "center",
        alignItems: "center"
    },
    search_container: {
        height: responsiveHeight(6),
        width: responsiveWidth(93),
        backgroundColor: "#ffff",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: responsiveWidth(2),
        borderRadius: 10,
    },
    searicon: {
        color: "#000",
        fontSize: responsiveFontSize(2.3)
    },
    searchinputtt: {
        width: responsiveWidth(80),
        height: "100%",
        fontSize: responsiveFontSize(1.9),
        paddingLeft: responsiveWidth(2),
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
    // body code
    subContainerofConversation: {
        alignItems: "center",
        justifyContent: "center",
        display: "flex",
        width: '100%'
    },
    converPart1: {
        height: responsiveHeight(62),
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: 35,

    },
    msglogo: {
        width: responsiveWidth(30),
        height: responsiveHeight(23)
    },
    msgPart: {
        // height: responsiveHeight(15),
        // width: responsiveWidth(32),
        // borderRadius: 100,
        height: responsiveHeight(25),
        width: responsiveHeight(25),
        borderRadius: responsiveHeight(15),
        backgroundColor: '#fff',
        justifyContent: "center",
        borderColor: '#fff',
        alignItems: 'center'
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
    converText: {
        // borderWidth:2,
        width: responsiveWidth(55),
        alignItems: 'center',
        gap: 5,
    },
    thicktext: {
        // borderWidth:2,
        fontSize: responsiveFontSize(2.6),
        color: '#000',
        fontWeight: '600'
    },
    thintext: {
        textAlign: 'center',
        color: '#808080',
        fontSize: responsiveFontSize(1.8),
    },
    converPart2: {
        marginTop: responsiveHeight(4),
        height: responsiveHeight(10),
        alignItems: "flex-end",
        justifyContent: "flex-start",
        width: "100%",
        padding: responsiveWidth(3)
    },
    plusiconContainerr: {
        borderWidth: 2,
        width: responsiveHeight(7),
        height: responsiveHeight(7),
        elevation: 7,
        justifyContent: 'flex-end',
        alignItems: 'flex-end',
        borderRadius: responsiveHeight(3.5),
        backgroundColor: '#00bdff',
        borderColor: '#00bdff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    plusicon: {
        fontSize: responsiveFontSize(2.9),
        color: '#e6faff',
        alignItems: 'center',
        justifyContent: 'center'
    },
    containerrr: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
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
    height_for_ccc_: {
        height: responsiveHeight(25),
        width: responsiveWidth(100),
        borderBottomWidth: 1,
        borderColor: "#e6e6e6"
    },
    height_for_cc: {
        marginTop: responsiveHeight(1.5),

        display: "flex",
        gap: 10,
        paddingLeft: responsiveWidth(6)
    }
    ,
    container_Sub: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        // backgroundColor: "yellow",
        alignItems: "center",
        justifyContent: "center"
    },
    cancel_content: {
        color: "#ff0000",
        textTransform: "uppercase",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500",
        textAlign: "center"
    }

})
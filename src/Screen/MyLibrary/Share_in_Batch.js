import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon4 from 'react-native-vector-icons/Entypo'
import Icon5 from 'react-native-vector-icons/Octicons'
import Icon6 from 'react-native-vector-icons/MaterialIcons'
import { Checkbox } from 'react-native-paper'
const Share_in_Batch = () => {
    const navigation = useNavigation()
    const [visible, setVisible] = useState(false)
    const [checked, setChecked] = React.useState(false);
    const [checkedOne, setCheckedOne] = React.useState(false);
    const [checkedTwo, setCheckedTwo] = React.useState(false);
    const [checkedThree, setCheckedThree] = React.useState(false);
    const [showBtn, setShowBtn] = useState(false)
    useEffect(() => {
        if (checked === false && checkedOne === false && checkedTwo === false && checkedThree === false) {
            setShowBtn(false)
        } else if (checked === true || checkedOne === true || checkedTwo === true || checkedThree === true) {
            setShowBtn(true)
        } else {
            setShowBtn(false)
        }
    }, [checked, checkedOne, checkedThree, checkedTwo])
    return (
        <View>
            <StatusBar backgroundColor={"#1a75ff"} barStyle={"light-content"}>
            </StatusBar>
            <View style={styles.header_content}>
                <Pressable onPress={() => navigation.goBack()}>
                    <View>
                        <Icon name="arrowleft" style={styles.arrow_iconsss} />
                    </View>
                </Pressable>
                <View><Text style={styles.settingcontent}>Share in Batch</Text></View>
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
                    <View style={styles.sub_text}>
                        <View style={styles.container_file}>
                            <View style={styles.dis_content}>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShowBtn(true)
                                        }}
                                    />
                                </View>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>State Board</Text>
                                        <Text style={styles.date}>22, April 2021</Text>
                                    </View>
                                </View>
                            </View>
                            <Pressable onPress={() => dots.current.open()}>
                                <View>
                                    <Icon6 name="arrow-forward-ios" style={styles.dots_color} />
                                </View>
                            </Pressable>
                        </View>
                        <View style={styles.container_file}>
                            <View style={styles.dis_content}>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checkedOne ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setCheckedOne(!checkedOne);
                                            setShowBtn(true)
                                        }}
                                    />
                                </View>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>ICSE School Academics</Text>
                                        <Text style={styles.date}>22, March 2021</Text>
                                    </View>
                                </View>
                            </View>
                            <Pressable onPress={() => dots.current.open()}>
                                <View>
                                    <Icon6 name="arrow-forward-ios" style={styles.dots_color} />
                                </View>
                            </Pressable>
                        </View>
                        <View style={styles.container_file}>
                            <View style={styles.dis_content}>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checkedTwo ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setCheckedTwo(!checkedTwo);
                                            setShowBtn(true)
                                        }}
                                    />
                                </View>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>State Board</Text>
                                        <Text style={styles.date}>12,March 2021</Text>
                                    </View>
                                </View>
                            </View>
                            <Pressable onPress={() => dots.current.open()}>
                                <View>
                                    <Icon6 name="arrow-forward-ios" style={styles.dots_color} />
                                </View>
                            </Pressable>
                        </View>
                        <View style={styles.container_file}>
                            <View style={styles.dis_content}>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checkedThree ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setCheckedThree(!checkedThree);
                                            setShowBtn(true)
                                        }}
                                    />
                                </View>
                                <View style={styles.inside_content}>
                                    <View style={styles.contain}>
                                        <Icon5 name="file-directory" style={styles.file_icon} />
                                    </View>
                                    <View>
                                        <Text style={styles.contemt_app}>Competitive Exams</Text>
                                        <Text style={styles.date}>08, March 2021</Text>
                                    </View>
                                </View>
                            </View>
                            <Pressable onPress={() => dots.current.open()}>
                                <View>
                                    <Icon6 name="arrow-forward-ios" style={styles.dots_color} />
                                </View>
                            </Pressable>
                        </View>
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
                </ScrollView>
            </View>

            {
                showBtn === false ?
                    (<>
                        <View style={styles.down_cottonsntent_bu}>
                            <View style={styles.btn_container1}>
                                <Text style={styles.share_in}>Add</Text>
                            </View>
                        </View>
                    </>)
                    : (<>
                        <View style={styles.down_cottonsntent_bu1}>
                            <View style={styles.btn_container2}>
                                <Text style={styles.share_in1}>Add</Text>
                            </View>
                        </View>
                    </>)
            }

        </View>
    )
}

export default Share_in_Batch

const styles = StyleSheet.create({
    header_content: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: responsiveWidth(4),
        gap: 15,
    },
    arrow_iconsss: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        paddingLeft: responsiveWidth(2),
        fontSize: responsiveFontSize(2.4),
        // fontWeight: '500'
    },
    total_cont: {
        display: "flex",
        flexDirection: "row",
        gap: 5,
        alignItems: "center"
    },
    recent: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    down_arrow: {
        color: "#000",
        fontSize: responsiveFontSize(2.4)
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
    name_content: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    recent_contenttt: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    top_content_to_scroll: {
        height: responsiveHeight(78),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    file_icon: {
        color: "#0193FD",
        fontSize: responsiveFontSize(3)
    },
    contemt_app: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    date: {
        color: "#000",
        fontSize: responsiveFontSize(1.7),
        fontWeight: "400"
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
    down_cottonsntent_bu1: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        elevation: 5,
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center"
    },
    btn_container1: {
        height: responsiveHeight(6),
        width: responsiveWidth(90),
        backgroundColor: "#d9d9d9",
        borderRadius: 5,
        borderWidth: 2,
        borderColor: "#d9d9d9",
        alignItems: "center",
        justifyContent: "center"
    },
    btn_container2: {
        height: responsiveHeight(6),
        width: responsiveWidth(90),
        backgroundColor: "#0193FD",
        borderRadius: 5,
        borderWidth: 2,
        borderColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    share_in: {
        color: "#f2f2f2",
        fontWeight: "500",
        fontSize: responsiveFontSize(1.8),
        textTransform: "uppercase"
    },
    share_in1: {
        color: "#ffff",
        fontWeight: "500",
        fontSize: responsiveFontSize(1.8),
        textTransform: "uppercase"
    },
    dots_color: {
        color: "#000",
        fontSize: responsiveFontSize(2.4),
        fontWeight: "600"
    },
    dis_content: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
        alignItems: "center"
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
})
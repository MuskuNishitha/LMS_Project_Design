import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'
import { Checkbox } from 'react-native-paper'
import Icon3 from 'react-native-vector-icons/Entypo'
const Add_To_Batches_Students = () => {
    const navigation = useNavigation()
    const [show_Btn, setShow_Btn] = useState(false)
    const [checked, setChecked] = React.useState(false);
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
                        <Text style={styles.header_content_text}>Add to batches</Text>
                    </View>
                </View>
                <View>
                    <Text style={styles.send_content}>Select All</Text>
                </View>
            </View>
            {
                checked ? (<>
                    <View style={styles.to_move_content}>
                        <View style={styles.to_flex_container_batch}>
                            <Text style={styles.text_number}>Students</Text>
                            <Text style={styles.batches_text}>(10)</Text>
                        </View>
                    </View>
                    <View style={styles.heightcontainerr}>
                        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                            <View style={styles.inside_container_scroll}>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle}>
                                            <Text style={styles.contact_letterstrat}>N</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Nishuuu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle1}>
                                            <Text style={styles.contact_letterstrat}>D</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Deekshu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle}>
                                            <Text style={styles.contact_letterstrat}>N</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Nishuuu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle1}>
                                            <Text style={styles.contact_letterstrat}>D</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Deekshu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle}>
                                            <Text style={styles.contact_letterstrat}>N</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Nishuuu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle1}>
                                            <Text style={styles.contact_letterstrat}>D</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Deekshu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle}>
                                            <Text style={styles.contact_letterstrat}>N</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Nishuuu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle1}>
                                            <Text style={styles.contact_letterstrat}>D</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Deekshu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle}>
                                            <Text style={styles.contact_letterstrat}>N</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Nishuuu</Text>
                                    </View>
                                </View>
                                <View style={styles.height_cont}>
                                    <View>
                                        <View style={styles.conatctCircle1}>
                                            <Text style={styles.contact_letterstrat}>D</Text>
                                        </View>
                                        <View style={styles.icon_acc}>
                                            <Icon3 name='cross' style={styles.cross_text} />
                                        </View>
                                    </View>
                                    <View>
                                        <Text style={styles.name_user_text}>Deekshu</Text>
                                    </View>
                                </View>
                                <View style={{ width: responsiveWidth(2) }}>
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                </>) : (<>
                </>)
            }
            <View style={styles.batches}>
                <View style={styles.to_flex_container_batch}>
                    <Text style={styles.text_number}>Students</Text>
                    <Text style={styles.batches_text}>(2)</Text>
                </View>
                <Pressable onPress={() => setShow_Btn(!show_Btn)}>
                    <View>
                        <Icon name="barchart" style={styles.bar_Chat} />
                    </View>
                </Pressable>
            </View>
            {
                show_Btn ? (<>
                    <View style={checked ? styles.top_to_move : styles.container_to_flex}>
                        <View style={styles.containerr_sub}>
                            <View>
                                <Text style={styles.batch_name}>Recently Joined</Text>
                            </View>
                            <View>
                                <Text style={styles.recetly_created}>Name(A-Z)</Text>
                            </View>

                        </View>
                    </View>
                </>) : (<></>)
            }


            <View style={checked ? styles.scroll_content_total : styles.scroll_content_total1}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <View style={styles.container_sub_content}>

                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle}>
                                    <Text style={styles.startin_name}>N</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Nishuu</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon3 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle1}>
                                    <Text style={styles.startin_name}>N</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Nikitha</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon3 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle2}>
                                    <Text style={styles.startin_name}>A</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Anusha</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon3 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle}>
                                    <Text style={styles.startin_name}>N</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Nipun</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon1 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle1}>
                                    <Text style={styles.startin_name}>D</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Deekshu</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon1 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle2}>
                                    <Text style={styles.startin_name}>T</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Thri</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle}>
                                    <Text style={styles.startin_name}>N</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Nipun</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon1 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle1}>
                                    <Text style={styles.startin_name}>D</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Deekshu</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                                {/* <Icon1 name="dots-three-vertical" style={styles.doots} /> */}
                            </View>
                        </View>
                        <View style={styles.oner_person}>
                            <View style={styles.conatier_flexxx}>
                                <View style={styles.color_circle2}>
                                    <Text style={styles.startin_name}>T</Text>
                                </View>
                                <View>
                                    <View><Text style={styles.content_namee}>Thri</Text></View>
                                    <View><Text style={styles.status_not}>Not in Any Batch</Text></View>
                                </View>
                            </View>
                            <View>
                                <Checkbox
                                    color='#0193FD'
                                    status={checked ? 'checked' : 'unchecked'}
                                    onPress={() => {
                                        setChecked(!checked);
                                    }}
                                />
                            </View>
                        </View>

                    </View>
                </ScrollView>
            </View>
            <View style={styles.down_Content}>
                <Pressable onPress={() => navigation.navigate('createNewBatch')}>
                    <View style={styles.batch_btn}>
                        <Text style={styles.text_Adddd}>New Batch</Text>
                    </View>
                </Pressable>
                <Pressable>
                    {
                        checked ? (<>
                            <Pressable onPress={() => navigation.navigate('add_To_Batches')}>
                                <View style={styles.batch_content_two}>
                                    <Text style={styles.invite_studenttt}>Existing  batch</Text>
                                </View>
                            </Pressable>
                        </>) : (<>
                            <View style={styles.batch_content}>
                                <Text style={styles.invite_studenttt}>Existing  batch</Text>
                            </View>
                        </>)
                    }


                </Pressable>

            </View>


        </View>
    )
}

export default Add_To_Batches_Students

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
        fontSize: responsiveFontSize(1.8),
        // fontWeight: "600"
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(2.4),
        // fontWeight: "600"
    },
    batches: {
        height: responsiveHeight(5),
        width: responsiveWidth(100),
        backgroundColor: "#e6e6e6",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(2)
    },
    to_move_content: {
        padding: responsiveWidth(2)
    },
    to_flex_container_batch: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 2,
    },
    text_number: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        textTransform: "uppercase"
    },
    inside_containerrr: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 18,
    },
    batches_text: {
        color: "#000",
        fontSize: responsiveFontSize(1.8),
        textTransform: "uppercase"
    },
    bar_Chat: {
        color: "#000",
        fontSize: responsiveFontSize(2.7)
    },
    container_to_flex: {
        width: responsiveWidth(100),
        display: "flex",
        alignItems: "flex-end",
        position: "absolute",
        top: responsiveHeight(12.5),
        zIndex: 999,
    },
    top_to_move: {
        width: responsiveWidth(100),
        display: "flex",
        alignItems: "flex-end",
        position: "absolute",
        top: responsiveHeight(28),
        zIndex: 999,
    },
    recetly_created: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    scroll_content_total: {
        height: responsiveHeight(63),
        width: responsiveWidth(100),
    },
    scroll_content_total1: {
        height: responsiveHeight(79),
        width: responsiveWidth(100),
    },
    container_sub_content: {
        height: "100%",
        width: "100%",
        gap: 10,
    },
    oner_person: {
        height: responsiveHeight(9),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(2),
        elevation: 2,
    },
    conatier_flexxx: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
        alignItems: "center"
    },
    color_circle: {
        height: responsiveHeight(5),
        width: responsiveHeight(5),
        backgroundColor: "#009900",
        borderRadius: responsiveHeight(2.5),
        alignItems: "center",
        justifyContent: "center",
        elevation: 3,
    },
    color_circle1: {
        height: responsiveHeight(5),
        width: responsiveHeight(5),
        backgroundColor: "#ff3333",
        borderRadius: responsiveHeight(2.5),
        alignItems: "center",
        justifyContent: "center",
        elevation: 3,
    },
    color_circle2: {
        height: responsiveHeight(5),
        width: responsiveHeight(5),
        backgroundColor: "#6666ff",
        borderRadius: responsiveHeight(2.5),
        alignItems: "center",
        justifyContent: "center",
        elevation: 3,
    },
    container_sub: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        backgroundColor: "#6666ff",
        borderRadius: responsiveHeight(3),
        alignItems: "center",
        justifyContent: "center",
        elevation: 3,
    },
    star_lett: {
        color: "#ffff",
        textAlign: "center",
        fontWeight: "400",
        fontSize: responsiveFontSize(2.3)
    },
    startin_name: {
        color: "#ffff",
        textAlign: "center",
        fontWeight: "400",
        fontSize: responsiveFontSize(2.3)
    },
    star_na: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(2.2)
    },
    content_namee: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    status_not: {
        color: "#000",
        fontSize: responsiveFontSize(1.5)
    },
    any_batch: {
        color: "#ff0000",
        fontSize: responsiveFontSize(1.6)
    },
    doots: {
        color: "#000",
        fontSize: responsiveFontSize(2.4)
    },
    down_Content: {
        height: responsiveHeight(9),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        gap: 10,
        justifyContent: "center",
        alignItems: "center"
    },

    batch_btn: {
        height: responsiveHeight(6.5),
        width: responsiveWidth(46),
        borderWidth: 1,
        borderBottomWidth: 3,
        borderColor: "#0193FD",
        alignItems: "center",
        backgroundColor: "#ffff",
        justifyContent: "center",
        borderRadius: 5,
    },
    batch_content: {
        height: responsiveHeight(6.8),
        width: responsiveWidth(46),
        borderWidth: 1,
        borderColor: "#e6e6e6",
        alignItems: "center",
        backgroundColor: "#e6e6e6",
        justifyContent: "center",
        borderRadius: 5,
    },
    batch_content_two: {
        height: responsiveHeight(6.8),
        width: responsiveWidth(46),
        borderWidth: 1,
        borderColor: "#0197FD",
        alignItems: "center",
        backgroundColor: "#0197FD",
        justifyContent: "center",
        borderRadius: 5,
    },
    text_Adddd: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2),
        fontWeight: "600"
    },
    invite_studenttt: {
        color: "#ffff",
        fontSize: responsiveFontSize(2),
        fontWeight: "600"
    },
    containerr_sub: {
        height: responsiveHeight(10),
        width: responsiveWidth(38),
        backgroundColor: "#ffff",
        justifyContent: "center",
        gap: 10,
        padding: responsiveWidth(2.4),
        elevation: 10,
    },
    batch_name: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    heightcontainerr: {
        height: responsiveHeight(11),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    inside_container_scroll: {
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
        paddingLeft: responsiveWidth(1.2)
    },
    height_cont: {
        height: responsiveHeight(9),
        width: responsiveWidth(15),
        backgroundColor: "#ffff",
        alignItems: "center",
        gap: 2,
    },
    conatctCircle: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        borderRadius: responsiveHeight(3),
        backgroundColor: "#4BB543",
        alignItems: "center",
        position: "relative",
        justifyContent: "center"
    },
    conatctCircle1: {
        height: responsiveHeight(6),
        width: responsiveHeight(6),
        borderRadius: responsiveHeight(3),
        backgroundColor: "#ff80aa",
        alignItems: "center",
        position: "relative",
        justifyContent: "center"
    },
    contact_letterstrat: {
        color: "#fff",
        fontWeight: "600",
        fontSize: responsiveFontSize(1.9)
    },
    cross_text: {
        color: "#ffff",
        fontWeight: "600",
        fontSize: responsiveFontSize(1.8)
    },
    icon_acc: {
        position: "absolute",
        height: responsiveHeight(1.9),
        width: responsiveHeight(1.9),
        backgroundColor: "#b3b3b3",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: responsiveHeight(0.85),
        top: responsiveHeight(4.1),
        left: responsiveWidth(7)

    },
    name_user_text: {
        color: "#000",
        fontSize: responsiveFontSize(1.7),
    }
})
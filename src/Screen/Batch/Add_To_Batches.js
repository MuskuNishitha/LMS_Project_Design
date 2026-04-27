import { Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icom from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import IconSearch from 'react-native-vector-icons/FontAwesome'
import { Checkbox } from 'react-native-paper';
const Add_To_Batches = () => {
    const navigation = useNavigation()
    const [show_Btn, setShow_Btn] = useState(false)
    const [checked, setChecked] = React.useState(false);
    const [show_down_btn, setShow_Down_Btn] = useState(false)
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
                    <View><Text style={styles.settingcontent}>Add to batches</Text></View>
                </View>
                <View>
                    <View style={styles.to_make_centerrrr}>
                        <View style={styles.search_container}>
                            <View>
                                <IconSearch name="search" style={styles.searicon} />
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
                </View>
                {show_Btn ? (<>
                    <View style={styles.container_to_flex}>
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
                <View style={styles.above_contaoner}>
                    <View style={styles.batches}>
                        <View style={styles.to_flex_container_batch}>
                            <Text style={styles.text_number}>Batches</Text>
                            <Text style={styles.batches_text}>(5)</Text>
                        </View>
                        <Pressable onPress={() => setShow_Btn(!show_Btn)}>
                            <View>
                                <Icon name="barchart" style={styles.bar_Chat} />
                            </View>
                        </Pressable>
                    </View>
                </View>
                <View style={styles.down_Contettt_scroll}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.inside_container_sub}>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>Express Js</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>Node Js</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>MongoDb</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>Java</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>SQL</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>HTML</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                            <View style={styles.width_containerrr}>
                                <View style={styles.express_content}>
                                    <Text style={styles.expreesss}>CSS</Text>
                                    <Text style={styles.number_of_studentttt}>0 Students</Text>
                                </View>
                                <View>
                                    <Checkbox
                                        color='#0193FD'
                                        status={checked ? 'checked' : 'unchecked'}
                                        onPress={() => {
                                            setChecked(!checked);
                                            setShow_Down_Btn(true)
                                        }}
                                    />
                                </View>
                            </View>
                        </View>
                    </ScrollView>
                </View>
                <View style={styles.add_btn_content}>



                    {
                        show_down_btn ? (<>
                            <View style={styles.add_btn_content_insideee_blue}>
                                <Text style={styles.inside_content_blue}>Done</Text>
                            </View>

                        </>) : (<>
                            <View style={styles.add_btn_content_insideee}>
                                <Text style={styles.inside_content}>Add</Text>
                            </View>

                        </>)
                    }


                </View>


            </View>
        </View>
    )
}

export default Add_To_Batches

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
    },
    to_make_centerrrr: {
        height: responsiveHeight(8),
        justifyContent: "center",
        alignItems: "center",
    },
    search_container: {
        height: responsiveHeight(6),
        width: responsiveWidth(97),
        backgroundColor: "#ffff",
        elevation: 3,
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: responsiveWidth(2),
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#e6e6e6"
    },
    searicon: {
        color: "#000",
        fontSize: responsiveFontSize(2.3)
    },
    searchinputtt: {
        width: responsiveWidth(80),
        height: "100%",
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        paddingLeft: responsiveWidth(2),
    },
    inside_container: {
        height: "100%",
        width: "100%",
    },
    batches: {
        height: responsiveHeight(5),
        width: responsiveWidth(100),
        backgroundColor: "#f2f2f2",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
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
        top: responsiveHeight(19.5),
        zIndex: 999,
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
    recetly_created: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    down_Contettt_scroll: {
        height: responsiveHeight(73),
        width: responsiveWidth(100),
        backgroundColor: "#e6e6e6"
    },
    inside_container_sub: {
        height: "100%",
        width: "100%",
        gap: 8,
    },
    add_btn_content: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    add_btn_content_insideee: {
        width: responsiveWidth(94),
        height: responsiveHeight(6.2),
        backgroundColor: "#b3b3b3",
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    add_btn_content_insideee_blue: {
        width: responsiveWidth(94),
        height: responsiveHeight(6.2),
        backgroundColor: "#0193FD",
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    inside_content: {
        color: "#f2f2f2",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    inside_content_blue: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
    width_containerrr: {
        width: responsiveWidth(100),
        height: responsiveHeight(12.5),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    },
    express_content: {
        display: "flex",
        gap: 20,
        paddingLeft: responsiveWidth(2)
    },
    expreesss: {
        color: "#000",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600",
        textTransform: "capitalize"
    },
    number_of_studentttt: {
        color: "#b3b3b3",
        fontSize: responsiveFontSize(2),
    }
})
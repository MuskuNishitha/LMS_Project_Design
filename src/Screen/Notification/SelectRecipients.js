import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import { useNavigation } from '@react-navigation/native'

import { RadioButton } from 'react-native-paper';
const SelectRecipients = () => {
    const navigation = useNavigation()
    const [checked, setChecked] = useState('first');
    const [checkednew, setCheckedNew] = useState('second');

    return (
        <View>
            <StatusBar backgroundColor={"#0193FD"}></StatusBar>
            <View style={styles.total_containerrrr}>
                <View style={styles.header_content}>
                    <View style={styles.arrow_conr}>
                        <Pressable onPress={() => navigation.goBack()}>
                            <View>
                                <Icon name="arrowleft" style={styles.arrow_icon} />
                            </View>
                        </Pressable>
                        <View>
                            <Text style={styles.header_content_text}>Select Recipients</Text>
                        </View>
                    </View>
                    <View>
                        <Text style={styles.send_content} >CLEAR</Text>
                    </View>
                </View>
                <View style={styles.sub_container}>
                    <View style={styles.app_down}>
                        <Text style={styles.down_loading}>App Downloads</Text>
                    </View>
                    <View style={styles.containerrr_top}>
                        <View>
                            <Text style={styles.all_Down}>All App Downloads</Text>
                        </View>
                        <View>
                            <RadioButton
                                value="first"
                                status={checked === 'first' ? 'checked' : 'unchecked'}
                                color='#0193FD'
                                onPress={() => setChecked('first')}
                            />
                        </View>
                    </View>
                    <View style={styles.containerrr_top}>
                        <View>
                            <Text style={styles.all_Down}>All New App Downloads</Text>
                        </View>
                        <View>
                            <RadioButton
                                value="second"
                                status={checkednew === 'second' ? 'checked' : 'unchecked'}
                                color='#0193FD'
                                onPress={() => setChecked('second')}
                            />
                        </View>
                    </View>
                </View>
                <View style={styles.footercontent}>
                    <View style={styles.content_btn}>
                        <Text style={styles.done_content}>DONE</Text>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default SelectRecipients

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
    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#e6e6e6"
    },
    sub_container: {
        height: responsiveHeight(83),
        width: responsiveWidth(100),
    },
    app_down: {
        height: responsiveHeight(6),
        width: responsiveWidth(100),
        padding: responsiveWidth(3),
        justifyContent: "center"
    },
    down_loading: {
        color: "#000",
        textTransform: "uppercase",
        fontSize: responsiveFontSize(2)
    },
    containerrr_top: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        elevation: 2,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    },
    all_Down: {
        color: "#000",
        fontSize: responsiveFontSize(2)
    },
    footercontent: {
        height: responsiveHeight(9),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    done_content: {
        color: "#fff",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.1)
    },
    content_btn: {
        height: responsiveHeight(8),
        width: responsiveWidth(95),
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0193FD"
    },
    arrow_conr: {
        display: "flex",
        flexDirection: "row",
        gap: 30,
        alignItems: "center",
    },
    arrow_icon: {
        color: "#ffff",
        alignItems: "center",
        fontSize: responsiveFontSize(2.9)
    },
    send_content: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: "600"
    },
})
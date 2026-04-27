import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from '@react-navigation/native'
const WhatDoYouTeach = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.enter_content}>
            <View>
                <StatusBar backgroundColor={"#0193FD"}></StatusBar>
            </View>
            <View style={styles.content_header}>
                <Pressable onPress={()=>navigation.goBack()}>
                    <View >
                        <Icon name="arrow-back-ios" style={styles.arrow} />
                    </View>
                </Pressable>
            </View>
            <View style={styles.content_sub}>
                <Text style={styles.teach_color}>What do you teach ?</Text>
                <Text style={styles.tech_in_hindhi}>आप क्या पढ़ाते हैं ?</Text>
            </View>
        </View>
    )
}

export default WhatDoYouTeach

const styles = StyleSheet.create({
    enter_content: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffff"
    },
    content_header: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        justifyContent: "center"
    },
    arrow: {
        fontSize: responsiveFontSize(2.8),
        fontWeight: "800",
        color: "#000",
        paddingLeft: responsiveWidth(4.5)
    },
    content_sub: {
        height: responsiveHeight(30),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        gap: 20,
        justifyContent: "center"
    },
    teach_color: {
        color: "#000",
        fontSize: responsiveFontSize(2.3)
    },
    tech_in_hindhi: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    }
})
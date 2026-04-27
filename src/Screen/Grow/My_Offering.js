import { Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'

const My_Offering = () => {
    const heading_Content = "Start learning Online in 60 Seconds"
    const [text, setText] = useState(heading_Content);

    const sub_heading_content = "Videos +PDFs +Tests +Doubts +Assigments +Notes +Guidence by your favorite teacher"
    const [textSub, setTextSub] = useState(sub_heading_content);
    const navigation = useNavigation()
    const maxLength = 300;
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
                    <View><Text style={styles.settingcontent}>Edit My Offering</Text></View>
                </View>

                <View style={styles.to_make_center_all}>
                    <View style={styles.sub_container}>
                        <View><Text style={styles.heading_text}>Heading Text</Text></View>
                        <TextInput
                            style={styles.textArea}
                            multiline
                            placeholder="Type something..."
                            placeholderTextColor={"#000"}
                            maxLength={maxLength}
                            onChangeText={(value) => setText(value)}
                            value={text}
                        />
                        <View style={styles.characterCountContainer}>
                            <Text style={styles.characterCount}>
                                {text.length}/{maxLength}
                            </Text>
                        </View>

                    </View>
                    <View style={styles.sub_container}>
                        <View><Text style={styles.heading_text}>Sub Heading Text</Text></View>
                        <TextInput
                            style={styles.textArea}
                            multiline
                            placeholder="Type something..."
                            placeholderTextColor={"#000"}
                            maxLength={maxLength}
                            onChangeText={(value) => setTextSub(value)}
                            value={textSub}
                        />
                        <View style={styles.characterCountContainer}>
                            <Text style={styles.characterCount}>
                                {textSub.length}/{maxLength}
                            </Text>
                        </View>

                    </View>
                </View>
                <View style={styles.down_btn}>
                    <View style={styles.inside_btn}>
                        <Text style={styles.save_content}>Save & Preview </Text>
                    </View>

                </View>
            </View>
        </View>
    )
}

export default My_Offering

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
        gap: 20,
        paddingLeft: responsiveWidth(5)

    },
    arrow_iconsss: {
        color: "#fff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.2),
        fontWeight: '400',
        paddingLeft: responsiveWidth(2),
    },
    textArea: {
        textAlignVertical: 'bottom',
        height: responsiveHeight(6),
        borderBottomWidth: 1,
        borderColor: "#000",
        fontWeight: "400",
        color: "#000",
        backgroundColor: "#fff"
    },
    characterCountContainer: {
        marginTop: 5,
        alignItems: 'flex-end',
    },
    characterCount: {
        fontSize: 14,
        color: '#000',
    },
    to_make_center_all: {
        padding: responsiveHeight(3),
        height: responsiveHeight(85),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        gap: 15,
    },
    sub_container: {
        width: responsiveWidth(95),
        height: responsiveHeight(10),
        backgroundColor: "#ffff",
        gap: 5,
    },
    heading_text: {
        color: "#808080",
        fontSize: responsiveFontSize(1.7),
        fontWeight: "400"
    },
    down_btn: {
        height: responsiveHeight(8),
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center"
    },
    inside_btn: {
        width: responsiveWidth(95),
        height: responsiveHeight(7),
        borderRadius: 10,
        backgroundColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    save_content: {
        color: "#fff",
        fontWeight: "600",
        fontSize: responsiveFontSize(2)
    }

})
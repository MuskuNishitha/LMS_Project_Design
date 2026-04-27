import { Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icom from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';

const Add_Description = () => {
    const navigation = useNavigation()
    const [description, setDescription] = useState('');
    const maxLength = 120;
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
                    <View><Text style={styles.settingcontent}>Notifications</Text></View>
                </View>
                <View style={styles.content_subb}>
                    <View style={styles.flex_descriptionnnn}>
                        <Text style={styles.des_conn}>Description(Options)</Text>
                        <Text style={styles.descript_Con}>
                            {
                                description.length + "/" + maxLength
                            }
                        </Text>
                    </View>
                    <View style={styles.input_pack}>
                        <TextInput
                            value={description}
                            onChangeText={setDescription}
                            style={styles.textArea}
                            multiline={true}
                            numberOfLines={4}
                        />
                    </View>
                </View>
                <View style={styles.center_container}>
                    <View style={styles.container_subb}>
                        <Icom name='exclamationcircleo' style={styles.color_imgg} />
                        <Text style={styles.color_change_text}>Students  Will be notified as soon as you share this in a batch</Text>
                    </View>
                    {
                        description !== "" ? (<>
                            <View style={styles.containerrr}>
                                <Text style={styles.skip_now}>Continue</Text>
                            </View>
                        </>) : (<>
                            <View style={styles.containerrr}>
                                <Text style={styles.skip_now}>Skip Now</Text>
                            </View>
                        </>)
                    }
                </View>
            </View>
        </View>
    )
}

export default Add_Description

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
        fontWeight: '500'
    },
    textArea: {
        height: responsiveHeight(25),
        justifyContent: "flex-start",
        padding: 10,
        borderColor: '#ddd',
        borderWidth: 1,
        borderRadius: 8,
        fontSize: responsiveFontSize(1.9),
        textAlignVertical: 'top',
        color: "#000"
    },
    des_conn: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    descript_Con: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    flex_descriptionnnn: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(3)
    },
    input_pack: {
        padding: responsiveWidth(3)
    },
    content_subb: {
        height: responsiveHeight(73),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    containerrr: {
        height: responsiveHeight(7),
        width: responsiveWidth(95),
        backgroundColor: "#0193FD",
        borderWidth: 1,
        borderRadius: 10,
        borderColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center"
    },
    skip_now: {
        color: "#ffff",
        fontWeight: "600",
        fontSize: responsiveFontSize(1.9)
    },

    center_container: {
        paddingTop: responsiveHeight(1.4),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    container_subb: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        height: responsiveHeight(8),
        width: responsiveWidth(93),
        backgroundColor: "#e6ffe6",
        borderRadius: 5,
        paddingLeft: responsiveWidth(1)
    },
    color_imgg: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    color_change_text: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        textAlign: "justify",
        width: responsiveWidth(80)
    }
})
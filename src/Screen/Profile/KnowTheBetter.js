import { Button, Modal, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native'
const KnowTheBetter = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation()
    return (
        <View>
            <View style={styles.bgc_color_total}>
                <StatusBar barStyle={"light-content"} backgroundColor={"#0193FD"} />
                <View style={styles.padding_content}>
                    <View style={styles.sub_container_height}>
                        <View style={styles.to_give_Content}>
                            <Text style={styles.large_contenttt}>We want to get to know your better!</Text>
                            <Text style={styles.normal_Content}>Help us by filling in the information .it will take just a few seconds</Text>
                        </View>
                    </View>
                    <View style={styles.container_sub}>
                        <Pressable onPress={() => navigation.navigate('whatDoYouTeach')}>
                            <View style={styles.continu_btn}>
                                <Text style={styles.continuess_text}>Continue</Text>
                            </View>
                        </Pressable>
                        <Pressable onPress={() => setModalVisible(true)}>
                            <View>
                                <Text style={styles.later_Content}>I will do this later</Text>
                            </View>
                        </Pressable>
                    </View>
                </View>
                <View style={styles.container}>
                    <Button title="Show Modal" onPress={() => setModalVisible(true)} />
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={modalVisible}
                        onRequestClose={() => {
                            setModalVisible(!modalVisible);
                        }}
                    >
                        <View style={styles.overlay} />
                        <View style={styles.modalView}>
                            <Pressable onPress={() => setModalVisible(false)} style={styles.conteinrrrr}>
                                <View >
                                    <Icon name='cross' style={styles.cross} />
                                </View>
                            </Pressable>
                            <View style={styles.sub_containrr}>
                                <View style={styles.skippin_content}>
                                    <Text style={styles.account_setup}>Skipping Account Setup ?</Text>
                                    <Text style={styles.sub_text}>You can find this information in the profile section of the app</Text>
                                </View>
                                <Pressable onPress={() => navigation.navigate('profile')}>
                                    <View style={styles.btn_sub_Con}>
                                        <Text style={styles.continue}>Continue</Text>
                                    </View>
                                </Pressable>
                            </View>
                        </View>
                    </Modal>
                </View>
            </View>
        </View>
    )
}

export default KnowTheBetter

const styles = StyleSheet.create({
    bgc_color_total: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    padding_content: {
        height: "100%",
        width: responsiveWidth(92),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    to_give_Content: {
        gap: 15,
        width: responsiveWidth(90),
    },
    sub_container_height: {
        height: responsiveHeight(86),
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    large_contenttt: {
        fontSize: responsiveFontSize(2.4),
        fontWeight: "600",
        color: "#0193FD",
        textAlign: "center"
    },
    normal_Content: {
        fontSize: responsiveFontSize(2),
        fontWeight: "400",
        color: "#000",
        textAlign: "center",
    },
    continu_btn: {
        height: responsiveHeight(7),
        width: responsiveWidth(90),
        backgroundColor: "#0193FD",
        alignItems: "center",
        borderRadius: 5,
        justifyContent: "center"
    },
    continuess_text: {
        color: "#ffff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    later_Content: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    container_sub: {
        gap: 5,
        alignItems: "center"
    },

    //MODEL CSS

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
    },
    conteinrrrr: {
        width: "100%",
        height: responsiveHeight(9),
        display: "flex",
        alignItems: "flex-end",
        backgroundColor: "#ffff",
        borderRadius: 10,
    },
    cross: {
        color: "#000",
        fontSize: responsiveFontSize(3.4),
        marginRight: responsiveWidth(1),
        marginTop: responsiveWidth(1)
    },
    modalView: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        marginLeft: -170,
        marginTop: -180,
        width: responsiveWidth(80),
        height: responsiveHeight(36),
        backgroundColor: 'white',
        borderRadius: 10,
        alignItems: 'center',
        elevation: 5,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        color: "#000"
    },
    skippin_content: {
        gap: 11,
    },
    sub_containrr: {
        height: responsiveHeight(25),
        width: "100%",
        backgroundColor: "#fff",
        gap: 25,
        alignItems: "center",
        justifyContent: "center"
    },
    account_setup: {
        color: "#000",
        textAlign: "center",
        fontWeight: "400",
        fontSize: responsiveFontSize(2.2)
    },
    sub_text: {
        color: "#808080",
        textAlign: "center",
        fontSize: responsiveFontSize(1.7)
    },
    continue: {
        color: "#fff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "500"
    },
    btn_sub_Con: {
        height: responsiveHeight(5),
        width: responsiveWidth(70),
        backgroundColor: "#0193FD",
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center"
    }
})
import { Modal, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Feather'
import Icon2 from 'react-native-vector-icons/MaterialIcons'
import Icon3 from 'react-native-vector-icons/Octicons'
import Icon5 from 'react-native-vector-icons/Feather'
import Icon7 from 'react-native-vector-icons/Entypo'
import Icon4 from 'react-native-vector-icons/MaterialCommunityIcons'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'
import { Button } from 'react-native'
import Icon6 from 'react-native-vector-icons/Entypo'
const BatchSetting = () => {
    const [modalVisible, setModalVisible] = useState(false);
    const [modalVisibleArchive,
        setModalVisibleArchive] = useState(false);

    const navigation = useNavigation()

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
                    <View><Text style={styles.settingcontent}>Batch Settings</Text></View>
                </View>

                <View>
                    <View>
                        <View style={styles.ower_tetttt}>
                            <Text style={styles.owener_text}>Owner</Text>
                        </View>
                        <View style={styles.profile_details}>
                            <View style={styles.circle_useer}>
                                <Icon1 name='user' style={styles.use_cion} />
                            </View>
                            <View>
                                <Text style={styles.name_text}>Nishitha Reddy</Text>
                                <Text style={styles.number_Content}>7416264657</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.tomake_spacee}>
                        <View>
                            <Pressable onPress={() => navigation.navigate('editBatchDetails')}>
                                <View style={styles.flex_direction}>
                                    <View style={styles.inner_edit} >
                                        <View>
                                            <Icon1 name='edit' style={styles.editicon} />
                                        </View>
                                        <View>
                                            <Text style={styles.edit_content}>Edit batch details</Text>
                                        </View>
                                    </View>
                                    <View>
                                        <Icon2 name='arrow-forward-ios' style={styles.arrow_content} />
                                    </View>
                                </View>
                            </Pressable>
                            <Pressable onPress={() => navigation.navigate('duplicateBatch')}>
                                <View style={styles.flex_direction}>
                                    <View style={styles.inner_edit} >
                                        <View>
                                            <Icon4 name='content-copy' style={styles.editicon} />
                                        </View>
                                        <View>
                                            <Text style={styles.edit_content}>Duplicate this batch</Text>
                                        </View>
                                    </View>
                                    <View>
                                        <Icon2 name='arrow-forward-ios' style={styles.arrow_content} />
                                    </View>
                                </View>
                            </Pressable>
                            <Pressable onPress={() => navigation.navigate('batchTabSeeting')}>
                                <View style={styles.flex_direction}>
                                    <View style={styles.inner_edit} >
                                        <View>
                                            <Icon3 name='arrow-switch' style={styles.editicon} />
                                        </View>
                                        <View>
                                            <Text style={styles.edit_content}>Reorder Tabs</Text>
                                        </View>
                                    </View>
                                    <View>
                                        <Icon2 name='arrow-forward-ios' style={styles.arrow_content} />
                                    </View>
                                </View>
                            </Pressable>

                            <Pressable onPress={() => setModalVisibleArchive(true)}>
                                <View style={styles.flex_direction}>
                                    <View style={styles.inner_edit} >
                                        <View>
                                            <Icon5 name='archive' style={styles.editicondelete} />
                                        </View>
                                        <View>
                                            <Text style={styles.edit_contentdele}>Archive this batch</Text>
                                        </View>
                                    </View>
                                </View>
                            </Pressable>
                            <Pressable onPress={() => setModalVisible(true)}>
                                <View style={styles.flex_direction}>
                                    <View style={styles.inner_edit} >
                                        <View>
                                            <Icon4 name='delete-outline' style={styles.editicondelete} />
                                        </View>
                                        <View>
                                            <Text style={styles.edit_contentdele}>Delete this batch</Text>
                                        </View>
                                    </View>
                                </View>

                            </Pressable>
                        </View>
                    </View>
                </View>
                {/* for delete model */}
                <View style={styles.container}>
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
                            <View style={styles.inside_container}>
                                <View style={styles.height_content}>
                                    <View
                                        style={styles.delet_Containerr}
                                    >
                                        <Icon7 name='cross' style={styles.cross_color} />
                                    </View>
                                </View>
                                <View style={styles.sub_containrr}>
                                    <View style={styles.skippin_content}>
                                        <Text style={styles.account_setup}>Delete Batch</Text>
                                        <Text style={styles.sub_text}>Are your sure? All the batch data including students ,attendence announcements etc will be deleted.</Text>
                                    </View>
                                    <View style={styles.container_delete}>
                                        <Pressable onPress={() => setModalVisible(false)}>
                                            <View>
                                                <Text style={styles.cancel_content}>CANCEL</Text>
                                            </View>
                                        </Pressable>
                                        <View>
                                            <Text style={styles.delete_text}>YES, DELETE</Text>
                                        </View>
                                    </View>

                                </View>
                            </View>

                        </View>
                    </Modal>
                </View>
                {/* for achieve modal */}

                <View style={styles.container}>
                    <Modal
                        animationType="slide"
                        transparent={true}
                        visible={modalVisibleArchive}
                        onRequestClose={() => {
                            setModalVisibleArchive(!modalVisibleArchive);
                        }}
                    >
                        <View style={styles.overlay} />
                        <View style={styles.modalView}>
                            <View style={styles.inside_container}>
                                <View style={styles.height_content}>
                                    <View
                                        style={styles.delet_Containerr}
                                    >
                                        <Icon1 name='archive' style={styles.cross_color} />
                                    </View>
                                </View>
                                <View style={styles.sub_containrr}>
                                    <View style={styles.skippin_content}>
                                        <Text style={styles.account_setup}>Archive Confirmation</Text>
                                        <Text style={styles.sub_text}>You are about to archive this batch. it will get removed from batch listfor all users. Are you sure you want to proceed ? </Text>
                                    </View>
                                    <View style={styles.container_delete}>
                                        <Pressable onPress={() => setModalVisibleArchive(false)}>
                                            <View>
                                                <Text style={styles.cancel_content}>CANCEL</Text>
                                            </View>
                                        </Pressable>
                                        <View>
                                            <Text style={styles.delete_text}>YES, DELETE</Text>
                                        </View>
                                    </View>

                                </View>
                            </View>

                        </View>
                    </Modal>
                </View>
            </View>
        </View>
    )
}

export default BatchSetting

const styles = StyleSheet.create({
    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#e6e6e6"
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
        // fontWeight: '500'
    },
    owener_text: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        textTransform: "uppercase"
    },
    use_cion: {
        color: "#000",
        fontSize: responsiveFontSize(3),
        textTransform: "uppercase"
    },
    circle_useer: {
        height: responsiveHeight(5),
        width: responsiveHeight(5),
        borderRadius: responsiveHeight(2.5),
        backgroundColor: "#b3b3b3",
        alignItems: "center",
        justifyContent: "center"
    },
    name_text: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        fontWeight: "500"
    },
    number_Content: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    ower_tetttt: {
        padding: responsiveWidth(1.9)
    },
    profile_details: {
        height: responsiveHeight(8.5),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        alignItems: "center",
        flexDirection: "row",
        gap: 13,
        paddingLeft: responsiveWidth(2)
    },
    editicon: {
        color: "#0193FD",
        fontSize: responsiveFontSize(2.1)
    },
    editicondelete: {
        color: "#ff0000",
        fontSize: responsiveFontSize(2.1)
    },
    arrow_content: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9)

    },
    edit_content: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    edit_contentdele: {
        color: "#ff0000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    flex_direction: {
        height: responsiveHeight(8.3),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: responsiveWidth(3.5),
        borderWidth: 0.4,
        borderColor: "#cccccc"
    },
    inner_edit: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },
    tomake_spacee: {
        height: responsiveHeight(49),
        alignItems: "center",
        justifyContent: "center"
    },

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
        height: "100%",
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    inside_container: {
        height: responsiveHeight(34),
        width: responsiveWidth(90),
        backgroundColor: "#ffff",
        borderRadius: 10,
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
        height: responsiveHeight(23),
        width: "100%",
        backgroundColor: "#ffff",
        gap: 25,
        alignItems: "center",
        justifyContent: "center"
    },
    account_setup: {
        color: "#000",
        textAlign: "center",
        fontWeight: "500",
        fontSize: responsiveFontSize(2.4)
    },
    sub_text: {
        color: "#808080",
        textAlign: "center",
        fontSize: responsiveFontSize(1.9)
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
    },
    container_delete: {
        display: "flex",
        flexDirection: "row",
        gap: 50,
        alignItems: "center",
        justifyContent: "space-between"
    },
    cancel_content: {
        color: "#ff0000",
        fontWeight: "500",
        textTransform: "uppercase",
        fontSize: responsiveFontSize(1.9)
    },
    delete_text: {
        color: "#0193FD",
        fontWeight: "500",
        textTransform: "uppercase",
        fontSize: responsiveFontSize(1.9)
    },
    height_content: {
        height: responsiveHeight(9),
        width: "100%",
        borderRadius: 10,
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    delet_Containerr: {
        height: responsiveHeight(7),
        width: responsiveHeight(7),
        borderRadius: responsiveHeight(3.5),
        backgroundColor: "#ff0000",
        alignItems: "center",
        justifyContent: "center"

    },
    cross_color: {
        color: "#ffff",
        fontSize: responsiveFontSize(4.5)
    }
})
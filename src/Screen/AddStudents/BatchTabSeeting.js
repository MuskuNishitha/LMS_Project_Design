import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/MaterialIcons'
import Icon2 from 'react-native-vector-icons/Feather'
import Icon3 from 'react-native-vector-icons/Entypo'

import { useNavigation } from '@react-navigation/native'
import { Switch } from 'react-native-paper'
const BatchTabSeeting = () => {
    const navigation = useNavigation()
    const [isSwitchOn, setIsSwitchOn] = React.useState(true);
    const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn)
    const [isSwitchOnLive, setIsSwitchOnLive] = React.useState(true);
    const onToggleSwitchLive = () => setIsSwitchOnLive(!isSwitchOnLive)
    const [isSwitchOnFee, setIsSwitchOnFee] = React.useState(true);
    const onToggleSwitchFee = () => setIsSwitchOnFee(!isSwitchOnFee)
    const [isSwitchOnStudent, setIsSwitchOnStudent] = React.useState(true);
    const onToggleSwitchStudent = () => setIsSwitchOnStudent(!isSwitchOnStudent)
    const [isSwitchOnTest, setIsSwitchOnTest] = React.useState(true);
    const onToggleSwitchTest = () => setIsSwitchOnTest(!isSwitchOnTest)
    const [isSwitchOnNotice, setIsSwitchOnNotice] = React.useState(true);
    const onToggleSwitchNotice = () => setIsSwitchOnNotice(!isSwitchOnNotice)
    const [isSwitchOnHomeWork, setIsSwitchOnHomework] = React.useState(true);
    const onToggleSwitchHomeWork = () => setIsSwitchOnHomework(!isSwitchOnHomeWork)
    const [isSwitchOnStudyMat, setIsSwitchOnStudyMat] = React.useState(true);
    const onToggleSwitchStudyMat = () => setIsSwitchOnStudyMat(!isSwitchOnStudyMat)
    return (
        <View style={styles.total_containerrrrrrrr}>
            <StatusBar backgroundColor={"#0193FD"}></StatusBar>
            <View style={styles.header_content}>
                <View style={styles.arrow_conr}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon3 name="cross" style={styles.arrow_icon} />
                        </View>
                    </Pressable>
                    <View>
                        <Text style={styles.header_content_text}>Batch Tabs Settings</Text>
                    </View>
                </View>
                <View>
                    <Text style={styles.send_content}>Save</Text>
                </View>
            </View>
            <View style={styles.content_tobe_center} >
                <Text style={styles.content_blackk}>Note : The Tabs order is the order in which your students will see info on your batch .Tap and hold the tab card to reorder.</Text>
            </View>


            <View>
                <View style={styles.over_vieww}>
                    <Text style={styles.over}>OverView</Text>
                    <Icon name='lock' style={styles.icons_sub} />
                </View>

                <View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>Study material</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOn} onValueChange={onToggleSwitch}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>Live classes</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnLive} onValueChange={onToggleSwitchLive}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>Fees</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnFee} onValueChange={onToggleSwitchFee}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>Students</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnStudent} onValueChange={onToggleSwitchStudent}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>TESTS</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnTest} onValueChange={onToggleSwitchTest}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>Notice board</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnNotice} onValueChange={onToggleSwitchNotice}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>HomeWork</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnHomeWork} onValueChange={onToggleSwitchHomeWork}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                    <View style={styles.container_heighttt}>
                        <View>
                            <Text style={styles.contenttttt}>Study material</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnStudyMat} onValueChange={onToggleSwitchStudyMat}
                                color='#0193FD'
                            />
                        </View>
                    </View>
                </View>

            </View>
        </View>
    )
}

export default BatchTabSeeting
const styles = StyleSheet.create({
    total_containerrrrrrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#d9d9d9"
    },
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
        fontSize: responsiveFontSize(3)
    },
    send_content: {
        color: "#ffff",
        fontSize: responsiveFontSize(2),
        // fontWeight: "600",
        textTransform: "uppercase",
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
    },
    content_tobe_center: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center",
        padding: responsiveWidth(2),
    },
    content_blackk: {
        color: "#000",
        textAlign: "center",
        fontSize: responsiveFontSize(1.5)
    },
    over_vieww: {
        height: responsiveHeight(6),
        width: responsiveWidth(100),
        // backgroundColor: "red",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexDirection: "row",
        padding: responsiveWidth(2.3)
    },
    over: {
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    icons_sub: {
        color: "#000",
        fontSize: responsiveFontSize(2.5)
    },
    contenttttt: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        textTransform: "uppercase",
        fontWeight: "400"
    },
    container_heighttt: {
        height: responsiveHeight(6.3),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        borderWidth: 1,
        borderColor: "#e6e6e6",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    }
})
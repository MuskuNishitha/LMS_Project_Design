import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'
import { Switch } from 'react-native-paper'

const Account_setting = () => {
    const navigation = useNavigation()
    const [isSwitchOn, setIsSwitchOn] = React.useState(true);
    const [isSwitchOnOne, setIsSwitchOnOne] = React.useState(false);
    const [isSwitchOnPicture, setIsSwitchOnPicture] = React.useState(true);

    const onToggleSwitch = () => setIsSwitchOn(!isSwitchOn);
    const onToggleSwitchOne = () => setIsSwitchOnOne(!isSwitchOnOne);
    const onToggleSwitchPicture = () => setIsSwitchOnPicture(!isSwitchOnOne);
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
                    <View><Text style={styles.settingcontent}>Account Settings</Text></View>
                </View>
                <View style={styles.container_sub_text}>
                    <View style={styles.sub_containerr_side}>
                        <View>
                            <Text style={styles.sound_notific}>Sound on notifications</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOn} onValueChange={onToggleSwitch} color='#0193FD' />
                        </View>
                    </View>
                    <View style={styles.sub_containerr_side}>
                        <View>
                            <Text style={styles.sound_notific}>Vibrate on notifications</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnPicture} onValueChange={onToggleSwitchPicture} color='#0193FD' />
                        </View>
                    </View>
                    <View style={styles.sub_containerr_side}>
                        <View>
                            <Text style={styles.sound_notific}>Enable picture-in-picture</Text>
                        </View>
                        <View>
                            <Switch value={isSwitchOnOne} onValueChange={onToggleSwitchOne} color='#0193FD' />
                        </View>
                    </View>

                </View>
                <View style={styles.down_content}>
                    <Text style={styles.color_deletee}>Delete my account</Text>
                </View>

            </View>
        </View>
    )
}

export default Account_setting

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
        gap: 25,
        paddingLeft: responsiveWidth(4)

    },
    arrow_iconsss: {
        color: "#fff",
        fontSize: responsiveFontSize(2.8),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.3),
        fontWeight: '500'
    },
    container_sub_text: {
        height: responsiveHeight(85),
        paddingTop: responsiveHeight(2),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        gap: 10,
    },
    sound_notific: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(2)
    },
    sub_containerr_side: {
        display: "flex",
        flexDirection: "row",
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        justifyContent: "space-between",
        padding: responsiveWidth(3),
        elevation: 2,
        backgroundColor: "#ffff"
    },
    down_content: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        alignItems: "center",
        justifyContent: "center"
    },
    color_deletee: {
        color: "red",
        fontWeight: "700",
        fontSize: responsiveFontSize(1.9)
    }
})
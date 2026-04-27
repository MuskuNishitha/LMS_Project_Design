import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/Fontisto'
import Icon1 from 'react-native-vector-icons/Feather'
import Icon2 from 'react-native-vector-icons/Entypo'
import Icon3 from 'react-native-vector-icons/MaterialIcons'
import { useNavigation } from '@react-navigation/native'
const OverView = () => {
    const navigation = useNavigation()
    return (
        <View style={styles.total_con}>
            <View style={styles.above_container}>
                <View>
                    <Text style={styles.batch_namee}>Java batch</Text>
                </View>
                <View style={styles.down_packages}>
                    <View style={styles.to_flex_conte}>
                        <View>
                            <Icon name='date' style={styles.color_datee} />
                        </View>
                        <View>
                            <View>
                                <Text style={styles.batch_start}>Batch Start Date</Text>
                            </View>
                            <View>
                                <Text style={styles.date_text}>24/10/2024</Text>
                            </View>
                        </View>
                    </View>
                    <View style={styles.to_flex_conte}>
                        <View>
                            <Icon1 name='hash' style={styles.color_datee} />
                        </View>
                        <View>
                            <View>
                                <Text style={styles.batch_start}>Batch Code</Text>
                            </View>
                            <View>
                                <Text style={styles.date_text}>ohnace</Text>
                            </View>
                        </View>
                    </View>

                </View>
                <View style={styles.video_containerr}>
                    <View style={styles.squaree}>
                        <Icon2 name='controller-play' style={styles.play_con} />
                    </View>
                    <View style={styles.width_container}>
                        <Text style={styles.add_stu}>Add Students to start taking Live Classes get recording in the Live Classes tab</Text>
                    </View>
                </View>
                <Pressable onPress={() => navigation.navigate('attendence_Crieria')}>
                    <View style={styles.height_con}>
                        <View style={styles.inside_heightt}>
                            <View style={styles.green}>
                                <Text style={styles.new_text}>New</Text>
                            </View>
                            <View>
                                <Text style={styles.text_auto}>Automatic Attendence</Text>
                            </View>
                        </View>
                        <View>
                            <Icon3 name='arrow-forward-ios' style={styles.arrowww} />
                        </View>
                    </View>
                </Pressable>

            </View>
            <View style={styles.down_containerrr}>
                <Pressable onPress={() => navigation.navigate('add_Students')}>
                    <View style={styles.add_btn}>
                        <Text style={styles.add_text}>Add Students</Text>
                    </View>
                </Pressable>
            </View>

        </View>
    )
}

export default OverView

const styles = StyleSheet.create({
    total_con: {
        width: responsiveWidth(100),
        height: responsiveHeight(100),
        backgroundColor: "red"
    },
    above_container: {
        height: responsiveHeight(79),
        width: responsiveWidth(100),
        backgroundColor: "#f2f2f2",
    },
    batch_namee: {
        color: "#000",
        fontWeight: "bold",
        fontSize: responsiveFontSize(2.2),
        padding: responsiveWidth(3)
    },
    down_packages: {
        width: responsiveWidth(100),
        height: responsiveHeight(7.5),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        // padding:responsiveWidth(-1)
    },
    video_containerr: {
        width: responsiveWidth(100),
        height: responsiveHeight(9),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 20,
        justifyContent: "center",
        padding: responsiveWidth(1),
        marginTop: responsiveHeight(1.9)
    },
    height_con: {
        width: responsiveWidth(100),
        height: responsiveHeight(6.3),
        backgroundColor: "#ffff",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: responsiveWidth(3),
        marginTop: responsiveHeight(1.7)
    },
    inside_heightt: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    green: {
        height: responsiveHeight(3),
        width: responsiveWidth(10),
        borderRadius: 3,
        backgroundColor: "#009933",
        alignItems: "center",
        justifyContent: "center"
    },
    new_text: {
        color: "#ffff",
        fontWeight: "500"
    },
    text_auto: {
        color: "#000",
        fontSize: responsiveFontSize(1.8)
    },
    arrowww: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "bold"
    },
    squaree: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#ffb3b3",
        borderRadius: 5,
        alignItems: "center",
        justifyContent: "center"
    },
    play_con: {
        color: "#ff0000",
        fontSize: responsiveFontSize(3.6)
    },
    add_stu: {
        color: "#000",
        fontSize: responsiveFontSize(1.6),
        fontWeight: "500"
    },
    width_container: {
        width: responsiveWidth(73),
    },
    to_flex_conte: {
        display: "flex",
        flexDirection: "row",
        gap: 10,
    },
    color_datee: {
        color: "#000",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.1)
    },
    batch_start: {
        color: "#000",
        fontWeight: "400",
        fontSize: responsiveFontSize(1.8)
    },
    date_text: {
        color: "#000",
        fontWeight: "500",
        fontSize: responsiveFontSize(1.7)
    },
    down_containerrr: {
        height: responsiveHeight(7.5),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        borderWidth: 1,
        borderColor: "#e6e6e6",
        alignItems: "center",
        justifyContent: "center"
    },
    add_btn: {
        height: responsiveHeight(6.5),
        width: responsiveWidth(90),
        backgroundColor: "#0193FD",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        elevation: 3,
    },
    add_text: {
        color: "#fff",
        fontWeight: "600",
        fontSize: responsiveFontSize(1.9)
    }
})
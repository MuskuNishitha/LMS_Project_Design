import { Image, Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native'
import IconSearch from 'react-native-vector-icons/FontAwesome'
import Icon1 from 'react-native-vector-icons/AntDesign'

const Start_A_BroadCast = () => {
    const navigation = useNavigation()
    return (
        <View>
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
                        <View><Text style={styles.settingcontent}>Select Recipients</Text></View>
                    </View>
                    <View style={styles.middle_container}>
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
                        <View style={styles.filter_conatinerr}>
                            <View style={styles.to_make_flex}>
                                <View><Text style={styles.selected_conte}>SELECTED</Text></View>
                                <View><Text style={styles.number_of}>(0)</Text></View>

                            </View>
                            <View style={styles.to_make_flex}>
                                <View><Text style={styles.filter_content}>FILTERS</Text></View>
                                <View>
                                    <Icon1 name="filter" style={styles.filter_Content_icon} />
                                </View>
                            </View>
                        </View>
                        <View style={styles.no_contentss}>
                            <View style={styles.inside_no_contnt}>
                                <View>
                                    <Image source={require('../../../assets/images/graduation1.png')} />
                                </View>
                                <View>
                                    <Text style={styles.bold_its_em}>it's empty out here</Text>
                                </View>
                                <View>
                                    <Text style={styles.clear_con}>Clear filters or add more users to see recipients

                                        here
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={styles.bottom_container}>
                        <View style={styles.btninside}>
                            <Text style={styles.next}>Next</Text>
                        </View>
                    </View>

                </View>

            </View>
        </View>
    )
}

export default Start_A_BroadCast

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
    middle_container: {
        height: responsiveHeight(83),
        width: responsiveWidth(100),
        backgroundColor: "#f2f2f2",
    },
    filter_conatinerr: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(3)
    },
    to_make_flex: {
        display: "flex",
        height: "100%",
        flexDirection: "row",
        alignItems: "center"
    },
    selected_conte: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    number_of: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },

    filter_content: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    filter_Content_icon: {
        color: "#000",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "400"
    },
    bottom_container: {
        height: responsiveHeight(9),
        width: responsiveWidth(100),
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f2f2f2",
    },
    no_contentss: {
        height: responsiveHeight(68),
        width: responsiveWidth(100),
        backgroundColor: "#f2f2f2",
        alignItems: "center",
        justifyContent: "center"
    },
    inside_no_contnt: {
        height: "100%",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    bold_its_em: {
        color: "#000",
        fontSize: responsiveFontSize(2.2),
        fontWeight: "bold"
    },
    clear_con: {
        color: "#000",
        fontSize: responsiveFontSize(2.1),
        fontWeight: "400",
        textAlign: "center"
    },
    btninside: {
        height: responsiveHeight(6.5),
        width: responsiveWidth(95),
        backgroundColor: "#0193FD",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    next: {
        color: "#fff",
        fontSize: responsiveFontSize(2.2),
        fontWeight: "bold"
    },
    to_make_centerrrr: {
        height: responsiveHeight(8),
        justifyContent: "center",
        alignItems: "center",
        borderBottomWidth: 1,
        borderColor: "#e6e6e6"
    },
    search_container: {
        height: responsiveHeight(6),
        width: responsiveWidth(93),
        backgroundColor: "#ffff",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: responsiveWidth(2),
        borderRadius: 10,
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
})
import { Pressable, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Entypo'
import Icon2 from 'react-native-vector-icons/Octicons'
import Icon3 from 'react-native-vector-icons/FontAwesome'
import { useNavigation } from '@react-navigation/native'
const MyLibrarySearch = () => {
    const [search, setSearch] = useState("")
    const navigation = useNavigation()
    return (
        <View>

            <View style={styles.total_containerrrr}>
                <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
                </StatusBar>

                <View style={styles.header_search}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon name="arrowleft" style={styles.arrow_iconsss} />
                        </View>
                    </Pressable>
                    <View>
                        <TextInput
                            placeholder='Search Library'
                            placeholderTextColor={"#8c8c8c"}
                            style={styles.search_Content}
                            value={search}
                            onChangeText={setSearch}
                        />
                    </View>
                    {
                        search === "" ?
                            (<></>) : (<>
                                <Pressable onPress={() =>
                                    setSearch("")
                                }>
                                    <View>
                                        <Icon1 name='circle-with-cross' style={styles.color_for_Cross} />
                                    </View>
                                </Pressable>
                            </>)
                    }


                </View>
                <View style={styles.bottom_containerr}>
                    <View>
                        <Text style={styles.file_type}>File Types</Text>

                        <View style={styles.padding_content}>
                            <View style={styles.to_make_flex}>
                                <View style={styles.container_file}>
                                    <Icon name='file1' style={styles.content} />
                                </View>
                                <View>
                                    <Text style={styles.type_of_it}>Documents</Text>
                                </View>
                            </View>
                            <View style={styles.to_make_flex}>
                                <View style={styles.container_file_photo}>
                                    <Icon3 name='file-photo-o' style={styles.content} />
                                </View>
                                <View>
                                    <Text style={styles.type_of_it}>Photos</Text>
                                </View>
                            </View>
                            <View style={styles.to_make_flex}>
                                <View style={styles.container_file_video}>
                                    <Icon name='play' style={styles.content} />
                                </View>
                                <View>
                                    <Text style={styles.type_of_it}>Videos</Text>
                                </View>
                            </View>
                            <View style={styles.to_make_flex}>
                                <View style={styles.container_file_link}>
                                    <Icon1 name='link' style={styles.content} />
                                </View>
                                <View>
                                    <Text style={styles.type_of_it}>Link</Text>
                                </View>
                            </View>
                            <View style={styles.to_make_flex}>
                                <View style={styles.container_file_file}>
                                    <Icon2 name='file-directory' style={styles.content} />
                                </View>
                                <View>
                                    <Text style={styles.type_of_it}>Floder</Text>
                                </View>
                            </View>
                        </View>
                    </View>

                </View>
            </View>
        </View>
    )
}

export default MyLibrarySearch

const styles = StyleSheet.create({
    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffff"
    },
    header_search: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        elevation: 3,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        paddingLeft: responsiveWidth(3.5),
        gap: 10,
    },
    arrow_iconsss: {
        color: "#000",
        fontSize: responsiveFontSize(2.5)
    },
    search_Content: {
        width: responsiveWidth(75),
        color: "#000",
        fontSize: responsiveFontSize(1.9)
    },
    color_for_Cross: {
        color: "#8c8c8c",
        fontSize: responsiveFontSize(2.5)
    },
    bottom_containerr: {
        marginTop: responsiveHeight(1),
        height: responsiveHeight(40),
        width: responsiveWidth(100),
        backgroundColor: "#ffff",
        padding: responsiveWidth(3)
    },
    file_type: {
        color: "#000",
        fontSize: responsiveFontSize(2.1)
    },
    padding_content: {
        padding: responsiveWidth(5),
        gap: 15,
        marginTop: responsiveHeight(2),
    },
    to_make_flex: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 20,
    },
    container_file: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#ff6600",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    container_file_photo: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#ff3333",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    container_file_link: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#0066ff",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    container_file_audio: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#70db70",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    container_file_video: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#70db70",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    container_file_file: {
        height: responsiveHeight(5),
        width: responsiveWidth(10),
        backgroundColor: "#99d6ff",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    content: {
        color: "#ffff",
        fontWeight: "600",
        fontSize: responsiveFontSize(2.3)
    },
    type_of_it: {
        fontSize: responsiveFontSize(1.9),
        color: "#000",
        fontWeight: "400"
    }
})
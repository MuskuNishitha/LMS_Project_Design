import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
import { TextInput } from 'react-native-paper';

const Category_Of_insti = () => {
    const [category_Of_insti, setCategory_of_insti] = useState('')
    // const inputRef = useRef(null);

    // useEffect(() => {
    //     inputRef.current.focus();
    // }, []);
    return (
        <View>
            <View style={styles.total_background}>
                <ImageBackground source={require('../../assets/images/signin.jpg')}>
                    <View style={styles.total_sub_back}>
                        <View style={styles.insdie_containerrrr}>
                            <View style={styles.togive_widrh}>
                                <Text style={styles.togive_color}>
                                    Please enter the category of Institute
                                </Text>
                            </View>
                            <View style={styles.input_above_container}>
                                {/* <TextInput
                                    style={styles.input}
                                    ref={inputRef}
                                    placeholder="IAS, JEE,NEET etc"
                                    placeholderTextColor={"#000"}
                                    value={category_Of_insti}
                                    onChangeText={setCategory_of_insti}
                                /> */}
                                <TextInput
                                    mode="outlined"
                                    style={styles.poptext}
                                    label="IAS, JEE,NEET etc"
                                    // placeholder="Enter Coaching name"
                                    value={category_Of_insti}
                                    onChangeText={setCategory_of_insti}
                                    outlineColor="#09BFFD" // Border color when not focused
                                    activeOutlineColor="#09BFFD" // Border color when focused

                                />
                            </View>
                        </View>


                        <View style={styles.next_btn_cont}>
                            <Text style={styles.nextbtn}>Next</Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        </View>
    )
}

export default Category_Of_insti

const styles = StyleSheet.create({
    total_background: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
    },
    total_sub_back: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    togive_widrh: {
        width: responsiveWidth(80),
        alignItems: "center",
        justifyContent: "center",
    },
    insdie_containerrrr: {
        width: responsiveWidth(90),
        height: responsiveHeight(58),
        alignItems: "center",
        gap: 30,
        justifyContent: "center"
    },
    togive_color: {
        color: "#000",
        fontWeight: "600",
        textAlign: "center",
        fontSize: responsiveFontSize(2.6)
    },
    input_above_container: {
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        // borderWidth: 1,
        borderColor: "#cccccc",
        borderRadius: 10,
    },
    input: {
        color: "#000",
        width: "100%",
        fontWeight: "400",
        height: "100%",
        paddingLeft: responsiveWidth(3)
    },
    colorpinnn: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "600"
    },
    next_btn_cont: {
        marginTop: responsiveHeight(-5),
        height: responsiveHeight(5),
        width: responsiveWidth(90),
        backgroundColor: "#09BFFD",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    nextbtn: {
        color: "#fff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    poptext: {
        borderColor: "#cccccc"
    },
})
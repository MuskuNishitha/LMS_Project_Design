import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { TextInput } from 'react-native-paper';

const Tution_or_Coaching = () => {
    const [coachingName, setCoachingName] = useState('')
    const [showPlaceholder, setShowPlaceholder] = useState(false);
    return (
        <View>
            <View style={styles.total_background}>
                <ImageBackground source={require('../../assets/images/signin.jpg')}>
                    <View style={styles.total_sub_back}>
                        <View style={styles.sub_containerrrrr}>
                            <View style={styles.sub_textedddd}>
                                <View style={styles.insideeeee}>
                                    <Text style={styles.do_youuu}>Do you go to tuitions or Coaching ?</Text>
                                </View>
                                <View style={styles.insideeeee1}>
                                    <Text style={styles.containerr_stylee}>
                                        What's the name of your Coaching centre/ tuitions classes ?
                                        if your teacher is teaching  independently.
                                        please tell your teacher name.
                                    </Text>
                                </View>
                                <View style={styles.input_above_container}>
                                    {/* <TextInput
                                    style={styles.input}
                                    placeholder="Coaching name"
                                    placeholderTextColor={"#000"}
                                    value={coachingName}
                                    onChangeText={setCoachingName}
                                /> */}
                                    {/* pop up */}
                                    {/* <TextInput
                                    style={styles.input}
                                    placeholder={showPlaceholder ? "" : "Coaching name"}
                                    placeholderTextColor="#000"
                                    value={coachingName}
                                    onFocus={() => setShowPlaceholder(true)}
                                    onBlur={() => setShowPlaceholder(false)}
                                    onChangeText={setCoachingName}
                                />
                                {showPlaceholder && <Text style={styles.placeholder}>Coaching name</Text>} */}
                                    <TextInput
                                        mode="outlined"
                                        style={styles.poptext}
                                        label="Coaching name"
                                        value={coachingName}
                                        onChangeText={setCoachingName}
                                        outlineColor="#09BFFD"
                                        activeOutlineColor="#09BFFD"
                                    />
                                </View>
                                <View>
                                    <Text style={styles.colorpinnn}>I don't study in any Coaching Institute</Text>
                                </View>
                            </View>


                            <View style={styles.above_containerrrr}>

                                <View style={styles.next_btn_cont}>
                                    <Text style={styles.nextbtn}>Next</Text>
                                </View>
                            </View>
                        </View>


                    </View>
                </ImageBackground>
            </View>
        </View>
    )
}

export default Tution_or_Coaching

const styles = StyleSheet.create({

    total_background: {
        height: responsiveHeight(100),
        width: responsiveWidth(100),
    },
    total_sub_back: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        // gap: 30,
        // // backgroundColor: "red",
        justifyContent: "center",

    },
    sub_containerrrrr: {
        width: "100%",
        // height: responsiveHeight(0),
        alignItems: "center",
        justifyContent: "center",
        // backgroundColor: "red",
        gap: 20,
    },
    sub_textedddd: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 50,
    },
    do_youuu: {
        color: "#000",
        fontSize: responsiveFontSize(3),
        fontWeight: "400",
        textAlign: "center"
    },
    insideeeee: {
        width: responsiveWidth(90),
        alignItems: "center",
        justifyContent: "center"
    },
    insideeeee1: {
        width: responsiveWidth(95),
        alignItems: "center",
        justifyContent: "center"
    },
    input_above_container: {
        width: responsiveWidth(90),
        height: responsiveHeight(6),
        // borderWidth: 1,
        borderColor: "#cccccc",
        borderRadius: 10,
    },
    // input: {
    //     color: "#000",
    //     width: "100%",
    //     fontWeight: "400",
    //     height: "100%",
    //     paddingLeft: responsiveWidth(3)
    // },


    input: {
        borderWidth: 1,
        height: "100%",
        width: "100%",
        borderRadius: 10,
        borderColor: '#000',
        padding: 10,
        marginTop: 20,
        color: "#000"
    },
    placeholder: {
        position: 'absolute',
        top: 5,
        backgroundColor: "#fff",
        left: 10,
        color: '#000',
    },
    colorpinnn: {
        color: "#0193FD",
        fontSize: responsiveFontSize(1.8),
        fontWeight: "600"
    },

    next_btn_cont: {
        height: responsiveHeight(5),
        width: responsiveWidth(90),
        marginTop: responsiveHeight(5),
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
    containerr_stylee: {
        color: "#000",
        textAlign: "center",
        fontSize: responsiveFontSize(2),
        fontWeight: "400"
    },
    poptext: {
        borderColor: "#cccccc"
    },
})
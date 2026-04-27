import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { responsiveFontSize, responsiveHeight, responsiveScreenWidth, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import Icon1 from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native'
import { Checkbox } from 'react-native-paper'
const CreateNotice = () => {
    const [state, setState] = useState("")
    const navigation = useNavigation()
    const [checked, setChecked] = useState(false);
    return (
        <View style={styles.mainPageOfNotice}>
            <View style={styles.headerpart}>
                <View style={styles.firstpart}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <Icon name='arrowleft' style={styles.arrowIconn} />
                    </Pressable>
                    <Text style={styles.texttttt}>Create Notice</Text>
                </View>
                <View>
                    <Text style={styles.sendtextt}>Send</Text>
                </View>
            </View>
            <View style={styles.bodyOfNotice}>
                <View style={styles.Headdd}>
                    <Text style={styles.MSGText}>TYPE MESSAGE</Text>
                    <View style={styles.smsPart}>
                        <Text style={styles.MSGText}>SMS Unit</Text>
                        <View style={styles.to_make_cir}>
                            <Text style={styles.countingg}>0</Text>
                        </View>
                    </View>
                </View>
                <View style={styles.msggPart}>
                    <TextInput value={state}
                        onChangeText={setState}
                        placeholder='Type your message here...'
                        placeholderTextColor='#999'
                        style={styles.textttt} />
                </View>
                <View style={styles.bottomPart}>
                    <View style={styles.addfiles}>
                        <Icon1 name='attachment' style={styles.attachIconn} />
                        <Text style={styles.addattachText}>Add Attachment</Text>
                    </View>
                    <View style={styles.smsPart}>
                        <View>
                            <Checkbox
                                status={checked ? 'checked' : 'unchecked'}
                                onPress={() => setChecked(!checked)}
                                color="#0197FD" // Custom color when checked
                                uncheckedColor="#0193FD" // Custom color when unchecked
                            />
                        </View>
                        <View>
                            <Text style={styles.sendsmsTextt}>Send SMS</Text>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default CreateNotice

const styles = StyleSheet.create({
    mainPageOfNotice: {
        backgroundColor: '#f2f2f2',
        width: '100%',
        height: '100%',
    },
    headerpart: {
        // borderWidth:2,
        height: responsiveHeight(7),
        backgroundColor: '#0193FD',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: responsiveWidth(2),
        alignItems: 'center'
    },
    bodyOfNotice: {
        // borderWidth:2,
        height: responsiveHeight(30),
        backgroundColor: '#ffff',
        flexDirection: 'column'
    },

    textttt: {
        fontSize: responsiveFontSize(1.9),
        fontWeight: '500',
        color: "#000"
    },
    msggPart: {
        // borderWidth:2,
        height: responsiveHeight(17),
        paddingLeft: responsiveWidth(2)
        // padding:responsiveWidth(2)
    },
    firstpart: {
        // borderWidth:2,
        flexDirection: 'row',
        gap: 30,
        alignItems: 'center'
    },
    arrowIconn: {
        color: '#fff',
        fontSize: responsiveFontSize(2.5)
    },
    texttttt: {
        color: '#fff',
        fontSize: responsiveFontSize(2.2),
        fontWeight: '600'
    },
    sendtextt: {
        color: '#fff',
        fontSize: responsiveFontSize(2),
        fontWeight: '500'
    },
    Headdd: {
        // borderWidth:2,
        height: responsiveHeight(5),
        flexDirection: 'row',
        // padding:responsiveHeight(2),
        justifyContent: 'space-between',
        backgroundColor: '#e6e6e6',
        padding: responsiveWidth(2),
        alignItems: 'center'
    },
    MSGText: {
        color: 'grey',
        fontSize: responsiveFontSize(1.8)
    },
    smsPart: {
        flexDirection: 'row',
        gap: 5,
        alignItems: "center"
    },
    to_make_cir: {
        height: responsiveHeight(3),
        width: responsiveHeight(3),
        borderRadius: responsiveHeight(1.5),
        backgroundColor: "#d9d9d9",
        alignItems: "center",
        justifyContent: "center"
    },
    countingg: {
        color: '#00ace6',
        fontWeight: "500",
        fontSize: responsiveFontSize(1.8)
    },
    bottomPart: {
        borderTopWidth: 1.2,
        borderColor: '#e6e6e6',
        padding: responsiveWidth(2),
        height: responsiveHeight(7),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    addfiles: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    attachIconn: {
        fontSize: responsiveFontSize(2.4),
        color: '#0193FD'
    },
    addattachText: {
        fontSize: responsiveFontSize(2),
        color: '#000',
        fontWeight: '500'
    },
    sendsmsTextt: {
        fontSize: responsiveFontSize(1.9),
        color: '#000',
        fontWeight: '500'
    }


})
import { Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icomm from 'react-native-vector-icons/AntDesign';
import Icomm1 from 'react-native-vector-icons/Entypo';
import Icomm2 from 'react-native-vector-icons/Feather';
import Icomm3 from 'react-native-vector-icons/Ionicons';
import Icomm4 from 'react-native-vector-icons/FontAwesome';
import { responsiveHeight, responsiveFontSize, responsiveScreenWidth, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native';

const MenuPage = () => {
    const navigation = useNavigation()
    return (
        <View>
            <StatusBar backgroundColor="#0193FD" barStyle="#fff"></StatusBar>
            <View style={styles.mainMenupage}>
                <View style={styles.SubContainer}>
                    <View style={styles.menupart1}>
                        <Pressable onPress={() => navigation.navigate('profile')}>
                            <View style={styles.usericonandtextt}>
                                <View style={styles.userr}>
                                    <Icomm name="user" style={styles.Useericon} />
                                </View>
                                <View style={styles.techer_code_contaner}>
                                    <Text style={styles.Boldedtext}>Nishitha Reddy</Text>
                                    <Text style={styles.Lightertext}>Teacher Code: BLVHB</Text>
                                </View>
                            </View>
                        </Pressable>
                        <Pressable onPress={() => navigation.goBack()}>
                            <View style={styles.arrowiconContainer}>
                                <Icomm1 name="chevron-right" style={styles.arrowwicon} />
                            </View>
                        </Pressable>
                    </View>
                    <View style={styles.menupart2}>
                        <Pressable onPress={() => navigation.navigate('myLibrary')}>
                            <View style={styles.IconndTypee}>
                                <View>
                                    <Icomm2 name="folder-plus" style={styles.libicon} />
                                </View>
                                <Text style={styles.library}>My Library</Text>
                            </View>
                        </Pressable>
                        <Pressable onPress={() => navigation.navigate('aboutWebsite')}>
                            <View style={styles.IconndTypee}>
                                <View>
                                    <Icomm1 name="laptop" style={styles.libicon} />
                                </View>
                                <Text style={styles.library}>Edubreeze Web</Text>
                                <View style={styles.newContainer}>
                                    <Text style={styles.newwText}>New</Text>
                                </View>
                            </View>
                        </Pressable>
                        <Pressable onPress={() => navigation.navigate('studyMaterial')}>
                            <View style={styles.IconndTypee}>
                                <View>
                                    <Icomm3 name="book-outline" style={styles.libicon} />
                                </View>
                                <Text style={styles.library}>Free Study Material</Text>
                            </View>
                        </Pressable>
                        <Pressable onPress={() => navigation.navigate('setting')}>
                            <View style={styles.IconndTypee}>
                                <View>
                                    <Icomm name="setting" style={styles.libicon} />
                                </View>
                                <Text style={styles.library}>Settings</Text>
                            </View>
                        </Pressable>
                    </View>
                    <View style={styles.menuPart3}>
                        <View style={styles.shareapp}>
                            <View style={styles.shareTextt}>
                                <Text style={styles.urapptext}>Share Your App</Text>
                                <Text style={styles.urapptext}>Get More Students On Your App</Text>
                            </View>
                            <View>
                                <Icomm4 name="whatsapp" style={styles.wtappicon} />
                            </View>
                        </View>
                        <View style={styles.shareapp1}>
                            <View style={styles.shareTextt}>
                                <Text style={styles.urapptext1}>Refer & Win <Icomm name="arrowright" style={styles.Iconz} /> </Text>
                                <Text style={styles.Urapptext}>Earn Rewards For Referring Teacher</Text>
                            </View>
                            <View>
                                <Icomm4 name="gift" style={styles.gifticon} />
                            </View>
                        </View>
                    </View>
                </View>
            </View>
        </View>
    )
}

export default MenuPage

const styles = StyleSheet.create({
    mainMenupage: {
        width: '100%',
        height: '100%',
        backgroundColor: '#fff'
    },
    SubContainer: {
        width: '100%',
        height: '100%',
    },
    menupart1: {
        height: responsiveHeight(13),
        flexDirection: 'row',
        alignItems: "center",
        padding: responsiveScreenWidth(5),
        backgroundColor: '#d9b3ff',
        justifyContent: 'space-between'
    },
    menupart2: {
        borderColor: 'blue',
        flexDirection: 'column',
        padding: responsiveWidth(3)
    },
    usericonandtextt: {
        height: responsiveHeight(7),
        flexDirection: 'row',
        justifyContent: "space-around",
        gap: 15,
        alignItems: 'center',
    },
    userr: {
        borderWidth: 2,
        width: responsiveHeight(8),
        height: responsiveHeight(8),
        borderRadius: responsiveHeight(4),
        backgroundColor: '#e6e6e6',
        borderColor: '#e6e6e6',
        justifyContent: 'center',
        alignItems: 'center'
    },
    arrowiconContainer: {
        width: responsiveWidth(10),
        alignItems: 'center',
        justifyContent: 'center',
    },
    Useericon: {
        justifyContent: 'center',
        fontSize: responsiveFontSize(3.5),
        color: '#000'
    },
    techer_code_contaner: {
        gap: 10,
    },
    Boldedtext: {
        fontSize: responsiveFontSize(2),
        color: '#000',
        fontWeight: '500'
    },
    Lightertext: {
        fontSize: responsiveFontSize(1.3),
        color: '#595959'
    },
    arrowwicon: {
        fontSize: responsiveFontSize(2.8),
        color: '#000'
    },
    IconndTypee: {
        padding: responsiveWidth(4),
        flexDirection: 'row',
        gap: 20,
        alignItems: 'center'
    },
    libicon: {
        fontSize: responsiveFontSize(2.5),
        color: "#000",
        fontWeight: "400"
    },
    library: {
        fontSize: responsiveFontSize(1.9),
        color: "#000",
        fontWeight: "400"
    },
    newContainer: {
        borderWidth: 1,
        width: responsiveWidth(15),
        borderRadius: 5,
        height: responsiveHeight(3.5),
        backgroundColor: '#00b33c',
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderColor: '#00b33c',
    },
    newwText: {
        fontSize: responsiveFontSize(1.7),
        fontWeight: "400",
        textAlign: 'center',
        color: '#fff'
    },
    menuPart3: {
        height: responsiveHeight(55),
        padding: responsiveScreenWidth(2.5),
        justifyContent: 'flex-end',
        flexDirection: 'column',
        gap: 20,
    },
    shareapp: {
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: responsiveScreenWidth(2),
        borderRadius: 5,
        height: responsiveHeight(9),
        backgroundColor: '#0000b3',
        borderColor: '#0000b3'
    },
    shareapp1: {
        borderWidth: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: responsiveScreenWidth(2.5),
        borderRadius: 5,
        height: responsiveHeight(10),
        alignItems: "center",
        backgroundColor: '#ff6600',
        borderColor: '#ff6600'
    },
    wtappicon: {
        fontSize: responsiveFontSize(4.5),
        marginRight: responsiveWidth(2)
    },
    gifticon: {
        fontSize: responsiveFontSize(4.5),
        marginRight: responsiveWidth(2)
    },
    shareTextt: {
        flexDirection: 'column',
        gap: 6,

    },
    urapptext: {
        fontSize: responsiveFontSize(1.3),
        color: '#fff'
    },
    urapptext1: {
        fontSize: responsiveFontSize(1.5),
        color: '#fff0b3',
        fontWeight: '600'
    },
    Urapptext: {
        fontSize: responsiveFontSize(1.5),
        color: '#fff0b3'
    },
    Iconz: {
        color: '#fff'
    }
})
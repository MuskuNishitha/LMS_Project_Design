import { Pressable, StatusBar, useWindowDimensions, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import Icon from 'react-native-vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native'
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import OverView from '../AddStudents/OverView'
import StudyMaterial from '../AddStudents/studyMaterial/StudyMaterial'
import LiveClass from '../AddStudents/LiveClass'
import Fees from '../AddStudents/Fees'
import Students from '../AddStudents/Students'
import Tests from '../AddStudents/Tests/Tests'
import NoticeBoard from '../AddStudents/Notice/NoticeBoard'
import HomeWork from '../AddStudents/HomeWork'


const FirstRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#ff4081' }} />
);

const SecondRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);
const ThirdRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);
const FourRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);
const FiveRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);
const SixRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);
const SevenRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);
const EightRoute = () => (
    <View style={{ flex: 1, backgroundColor: '#673ab7' }} />
);


const renderScene = SceneMap({
    first: OverView,
    second: StudyMaterial,
    third: LiveClass,
    fourth: Fees,
    fiveth: Students,
    sixth: Tests,
    seven: NoticeBoard,
    eight: HomeWork,
});

const AddStudentToBatch = () => {
    const navigation = useNavigation()
    const layout = useWindowDimensions();
    const [index, setIndex] = React.useState(0);
    const [routes] = React.useState([
        { key: 'first', title: 'OVERVIEW' },
        { key: 'second', title: 'STUDY MATERIAL' },
        { key: 'third', title: 'LIVE CLASSES' },
        { key: 'fourth', title: 'FEES' },
        { key: 'fiveth', title: 'STUDENTS' },
        { key: 'sixth', title: 'TESTS' },
        { key: 'seven', title: 'NOTICE BOARD' },
        { key: 'eight', title: 'HOMEWORK' },

    ]);
    return (
        <View style={{ flex: 1 }}>
            <StatusBar backgroundColor={"#0177cb"}></StatusBar>
            <View style={styles.header_content}>
                <View>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon name="arrowleft" style={styles.arrow_icon} />
                        </View>
                    </Pressable>
                </View>
                <View style={styles.center_Content}>
                    <Text style={styles.header_content_text}>Java batch</Text>
                    <Text style={styles.owner_con}>Owner</Text>
                </View>

                <Pressable onPress={() => navigation.navigate('batchSetting')}>
                    <View>
                        <Icon name="setting" style={styles.send_content} />
                    </View>
                </Pressable>
            </View>
            <TabView
                navigationState={{ index, routes }}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                renderTabBar={props => (
                    <TabBar
                        {...props}
                        scrollEnabled={true}
                        indicatorStyle={{ backgroundColor: '#0193FD' }}
                        style={{
                            backgroundColor: '#ffff',
                        }}
                        labelStyle={{
                            color: '#000000',
                            fontWeight: "500"
                        }}
                        tabStyle={{
                            paddingHorizontal: 16, // Adjust horizontal padding
                            width: 'auto', // Optional: adjust to fit tab content
                        }}
                        activeColor="#0193FD"
                    />
                )}
            />

        </View>
    )
}

export default AddStudentToBatch

const styles = StyleSheet.create({
    header_content: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: responsiveWidth(4.5),
        alignItems: "center"
    },
    // arrow_conr: {
    //     display: "flex",
    //     flexDirection: "row",
    //     // gap: 30,
    //     alignItems: "center",
    // },
    arrow_icon: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.9)
    },
    send_content: {
        color: "#ffff",
        fontSize: responsiveFontSize(2.4),
        fontWeight: "600"
    },
    center_Content: {
        alignItems: "center",
        
    },
    header_content_text: {
        color: "#fff",
        fontSize: responsiveFontSize(1.9),
        fontWeight: "600"
    },
    owner_con: {
        color: "#fff",
        fontSize: responsiveFontSize(1.6),
    }
})
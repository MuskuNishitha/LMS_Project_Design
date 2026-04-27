import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import HomeScreen from '../../screen/Home/HomeScreen';
// import EmptyOrders from '../../screen/Order/EmptyOrders';
// import PaymentsPart from '../../screen/Payment/PaymentsPart';
// import AccountsPart from '../../screen/Account/AccountsPart';
import Icon2 from 'react-native-vector-icons/Feather'
import ChatPage from '../../Screen/Chats/ChatPage';
import Layers from '../../Screen/Grow/Layers';
import Batches from '../../Screen/Batch/Batches';
import Students from '../../Screen/Students/Students';
import Icon from 'react-native-vector-icons/Ionicons';
import Icon1 from 'react-native-vector-icons/MaterialIcons';
import Icom4 from 'react-native-vector-icons/Feather';
import IconHome from 'react-native-vector-icons/Ionicons';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon4 from 'react-native-vector-icons/Entypo'
// import Icon2 from 'react-native-vector-icons/FontAwesome6';
import Car from 'react-native-vector-icons/FontAwesome';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import MenuPage from '../../Screen/MenuPage';
import MainPage from '../../Screen/Home/MainPage';
import Student from '../../Screen/Student';

// import DrivingSchool from '../../screen/Home/DrivingSchool';

const Tab = createBottomTabNavigator();
const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: { height:responsiveHeight(7.5) },
      }}
      style={{ backgroundColor: 'red', height: responsiveHeight(5), }}>
      <Tab.Screen
        name="mainPage"
        component={MainPage}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.container1Nav}>

              <View style={styles.insdie_single}>
                <View>
                  <IconHome name="home-outline" style={styles.icons_down1}
                    color={focused ? '#0193FD' : '#555'}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.container1NavText,
                      focused ? styles.activeTablable : styles.inactiveTablabel,
                    ]}
                  >Home</Text>
                </View>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="batches"
        component={Batches}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.container1Nav}>
              <View style={styles.insdie_single}>
                <View>
                  <Icon2 name="shopping-bag" style={styles.icons_down}
                    color={focused ? '#0193FD' : '#555'}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.container1NavText,
                      focused ? styles.activeTablable : styles.inactiveTablabel,
                    ]}
                  >
                    Batches
                  </Text>
                </View>
              </View>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="students"
        component={Students}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.container1Nav}>

              <View style={styles.insdie_single}>
                <View>
                  <Icon2 name="users" style={styles.icons_down}
                    color={focused ? '#0193FD' : '#555'}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.container1NavText,
                      focused ? styles.activeTablable : styles.inactiveTablabel,
                    ]}
                  >Students</Text>
                </View>
              </View>
            </View>
          ),
        }}
      />
      < Tab.Screen
        name="layers"
        component={Layers}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.container1Nav}>
              <View style={styles.insdie_single}>
                <View>
                  <Icom4 name="layers" style={styles.icons_down}
                    color={focused ? '#0193FD' : '#555'} />
                </View>
                <View>
                  <Text
                    style={[
                      styles.container1NavText,
                      focused ? styles.activeTablable : styles.inactiveTablabel,
                    ]}
                  >Grow</Text>
                </View>
              </View>
            </View>
          ),
        }}
      />
      < Tab.Screen
        name="chatPage"
        component={ChatPage}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={styles.container1Nav}>

              <View style={styles.insdie_single}>
                <View>
                  <IconHome name="chatbox-ellipses-outline"
                    style={styles.icons_down}
                    color={focused ? '#0193FD' : '#555'}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.container1NavText,
                      focused ? styles.activeTablable : styles.inactiveTablabel,
                    ]}
                  >Chats</Text>
                </View>
              </View>
            </View>
          ),
        }}
      />
    </Tab.Navigator >
  );
};

export default BottomTab;

const styles = StyleSheet.create({
  container1Nav: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: responsiveHeight(1.5),
    height:responsiveHeight(8)
  },
  container1NavImg: {
    height: Platform.OS == 'ios' ? 25 : 24,
    width: Platform.OS == 'ios' ? 25 : 24,
    tintColor: '#000',
  },
  container1NavText: {
    fontSize: responsiveFontSize(1.35),
  },
  activeTablable: {
    color: '#0193FD',
  },
  inactiveTablabel: {
    color: '#555',
  },
  insdie_single: {
    display: "flex",
    flexDirection: "column",
    gap: 5,
    alignItems: "center"
  },
  icons_down: {
    fontSize: responsiveFontSize(2.4)
  },
  content_color: {
    color: "#000",
    fontSize: responsiveFontSize(1.9)
  },
  icons_down1: {
    // color: "#0193FD",
    fontWeight: "bold",
    fontSize: responsiveFontSize(2.8)
  },
  content_color1: {
    // color: "#0193FD",
    fontWeight: "bold",
    fontSize: responsiveFontSize(1.8)
  },
});

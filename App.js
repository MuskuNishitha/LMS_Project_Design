import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SpalshScreen from './src/Screen/SpalshScreen';
import Student from './src/Screen/Student';
import VideosPage from './src/Screen/VideosPage';
import Teacher from './src/Screen/Authentication/Teacher';
import Otp from './src/Screen/Authentication/Otp';
import MenuPage from './src/Screen/MenuPage';
import Layers from './src/Screen/Grow/Layers';
import HomePage from './src/Screen/Home/HomePage';
import BatchesPage from './src/Screen/Batch/BatchesPage';
import SigninWithTeacherCode from './src/Screen/Authentication/SigninWithTeacherCode';
import SignUpWithOutCode from './src/Screen/Authentication/SignUpWithOutCode';
import SingUpWithTeacherCode from './src/Screen/Authentication/SingUpWithTeacherCode';
import SignInWithOutCode from './src/Screen/Authentication/SignInWithOutCode';
import Number_Of_student from './src/Screen/Number_Of_student';
import Category_Of_insti from './src/Screen/Category_Of_insti';
import Tution_or_Coaching from './src/Screen/Tution_or_Coaching';
import LayersPage from './src/Screen/LayersPage';
import MainPage from './src/Screen/Home/MainPage';
import Setting from './src/Screen/Settings/Setting';
import ChatPage from './src/Screen/Chats/ChatPage';
import Notification from './src/Screen/Notification/Notification';
import HelpCenter from './src/Screen/Help/HelpCenter';
import CreateNewBatch from './src/Screen/Batch/CreateNewBatch';
import Attendence_Crieria from './src/Screen/Settings/Attendence_Crieria';
import Profile from './src/Screen/Profile/Profile';
import Add_Notification from './src/Screen/Notification/Add_Notification';
import Students from './src/Screen/Students/Students';
import Batches from './src/Screen/Batch/Batches';
import StudyMaterial from './src/Screen/StudyMaterial/StudyMaterial';
import StartConversation from './src/Screen/Chats/StartConversation';
import NewGroupChat from './src/Screen/Chats/NewGroupChat';
import Start_A_BroadCast from './src/Screen/Chats/Start_A_BroadCast';
import Multiple_Batch_Notice from './src/Screen/Chats/Multiple_Batch_Notice';
import Account_setting from './src/Screen/Settings/Account_setting';
import Privacy_Policy from './src/Screen/Settings/Privacy_Policy';
import Terms_of_Service from './src/Screen/Settings/Terms_of_Service';
import Edit_Your_Website from './src/Screen/Grow/Edit_Your_Website';
import My_Offering from './src/Screen/Grow/My_Offering';
import PosterDesign from './src/Screen/Grow/PosterDesign';
import Edit_Poster_design from './src/Screen/Grow/Edit_Poster_design';
import Add_Students from './src/Screen/Students/Add_Students';
import MyLibrary from './src/Screen/MyLibrary/MyLibrary';
import BottomTab from './src/navigation/bottomnavigation/BottomTab';
import Add_Link from './src/Screen/MyLibrary/Add_Link';
import CreateFloder from './src/Screen/MyLibrary/CreateFloder';
import MyLibrarySearch from './src/Screen/MyLibrary/MyLibrarySearch';
import SelectRecipients from './src/Screen/Notification/SelectRecipients';
import EditProfileAbout from './src/Screen/Profile/EditProfileAbout';
import EditProfileTaxDetails from './src/Screen/Profile/EditProfileTaxDetails';
import EditProfileSocialMediaLinks from './src/Screen/Profile/EditProfileSocialMediaLinks';
import EditProfileBasicInformation from './src/Screen/Profile/EditProfileBasicInformation';
import KnowTheBetter from './src/Screen/Profile/KnowTheBetter';
import ClassplusContent from './src/Screen/MyLibrary/ClassplusContent';
import WhatDoYouTeach from './src/Screen/Profile/WhatDoYouTeach';
import Share_in_Batch from './src/Screen/MyLibrary/Share_in_Batch';
import GetYourOwnApp from './src/Screen/Grow/GetYourOwnApp';
import Add_Manually from './src/Screen/Students/Add_Manually';
import AddStudentFromPhone from './src/Screen/Students/AddStudentFromPhone';
import Add_To_Batches from './src/Screen/Batch/Add_To_Batches';
import Add_To_Batches_Students from './src/Screen/Batch/Add_To_Batches_Students';
import AddStudentToBatch from './src/Screen/Students/AddStudentToBatch';
import AddFromLibrary from './src/Screen/AddStudents/studyMaterial/AddFromLibrary';
import CreateFolder from './src/Screen/AddStudents/studyMaterial/CreateFolder';
import Add_Description from './src/Screen/AddStudents/studyMaterial/Add_Description';
import CreateNotice from './src/Screen/AddStudents/Notice/CreateNotice';
import BatchSetting from './src/Screen/AddStudents/BatchSetting';
import BatchTabSeeting from './src/Screen/AddStudents/BatchTabSeeting';
import EditBatchDetails from './src/Screen/Batch/EditBatchDetails';
import DuplicateBatch from './src/Screen/Batch/DuplicateBatch';
import AboutWebsite from './src/Screen/Website/AboutWebsite';

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="spalshScreen"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="spalshScreen" component={SpalshScreen} />
        <Stack.Screen name="student" component={Student} />
        <Stack.Screen name="teacher" component={Teacher} />
        <Stack.Screen name="videosPage" component={VideosPage} />
        <Stack.Screen name="otp" component={Otp} />
        <Stack.Screen name="menuPage" component={MenuPage} />
        <Stack.Screen name="layers" component={Layers} />
        <Stack.Screen name="bottomTab" component={BottomTab} />
        <Stack.Screen name="homePage" component={HomePage} />
        <Stack.Screen name="BatchesPage" component={BatchesPage} />
        <Stack.Screen name="singUpWithTeacherCode" component={SingUpWithTeacherCode} />
        <Stack.Screen name="signUpWithOutCode" component={SignUpWithOutCode} />
        <Stack.Screen name="signInWithOutCode" component={SignInWithOutCode} />
        <Stack.Screen name="signinWithTeacherCode" component={SigninWithTeacherCode} />
        <Stack.Screen name="tution_or_Coaching" component={Tution_or_Coaching} />
        <Stack.Screen name="number_Of_student" component={Number_Of_student} />
        <Stack.Screen name="category_Of_insti" component={Category_Of_insti} />
        <Stack.Screen name="mainPage" component={MainPage} />
        <Stack.Screen name="add_Notification" component={Add_Notification} />
        <Stack.Screen name="notification" component={Notification} />
        <Stack.Screen name="helpCenter" component={HelpCenter} />
        <Stack.Screen name="batches" component={Batches} />
        <Stack.Screen name="students" component={Students} />
        <Stack.Screen name="chatPage" component={ChatPage} />
        <Stack.Screen name="setting" component={Setting} />
        <Stack.Screen name="studyMaterial" component={StudyMaterial} />
        <Stack.Screen name="attendence_Crieria" component={Attendence_Crieria} />
        <Stack.Screen name="startConversation" component={StartConversation} />
        <Stack.Screen name="newGroupChat" component={NewGroupChat} />
        <Stack.Screen name="start_A_BroadCast" component={Start_A_BroadCast} />
        <Stack.Screen name="multiple_Batch_Notice" component={Multiple_Batch_Notice} />
        <Stack.Screen name='account_setting' component={Account_setting} />
        <Stack.Screen name='privacy_Policy' component={Privacy_Policy} />
        <Stack.Screen name='terms_of_Service' component={Terms_of_Service} />
        <Stack.Screen name='profile' component={Profile} />
        <Stack.Screen name='edit_Your_Website' component={Edit_Your_Website} />
        <Stack.Screen name='my_Offering' component={My_Offering} />
        <Stack.Screen name='posterDesign' component={PosterDesign} />
        <Stack.Screen name='edit_Poster_design' component={Edit_Poster_design} />
        <Stack.Screen name='createNewBatch' component={CreateNewBatch} />
        <Stack.Screen name='add_Students' component={Add_Students} />
        <Stack.Screen name='myLibrary' component={MyLibrary} />
        <Stack.Screen name='add_Link' component={Add_Link} />
        <Stack.Screen name='createFloder' component={CreateFloder} />
        <Stack.Screen name='myLibrarySearch' component={MyLibrarySearch} />
        <Stack.Screen name='selectRecipients' component={SelectRecipients} />
        <Stack.Screen name='editProfileAbout' component={EditProfileAbout} />
        <Stack.Screen name='whatDoYouTeach' component={WhatDoYouTeach} />
        <Stack.Screen name='knowTheBetter' component={KnowTheBetter} />
        <Stack.Screen name='classplusContent' component={ClassplusContent} />
        <Stack.Screen name='share_in_Batch' component={Share_in_Batch} />
        <Stack.Screen name='getYourOwnApp' component={GetYourOwnApp} />
        <Stack.Screen name='add_Manually' component={Add_Manually} />
        <Stack.Screen name='addStudentFromPhone' component={AddStudentFromPhone} />
        <Stack.Screen name='editProfileBasicInfirmation' component={EditProfileBasicInformation} />
        <Stack.Screen name='editProfileTaxDetails' component={EditProfileTaxDetails} />
        <Stack.Screen name='editProfileSocialMediaLinks' component={EditProfileSocialMediaLinks} />
        <Stack.Screen name='add_To_Batches' component={Add_To_Batches} />
        <Stack.Screen name='addStudentToBatch' component={AddStudentToBatch} />
        <Stack.Screen name='add_To_Batches_Students' component={Add_To_Batches_Students} />
        <Stack.Screen name='addFromLibrary' component={AddFromLibrary} />
        <Stack.Screen name='createFolder' component={CreateFolder} />
        <Stack.Screen name='add_Description' component={Add_Description} />
        <Stack.Screen name='createNotice' component={CreateNotice} />
        <Stack.Screen name='batchSetting' component={BatchSetting} />
        <Stack.Screen name='batchTabSeeting' component={BatchTabSeeting} />
        <Stack.Screen name='editBatchDetails' component={EditBatchDetails} />
        <Stack.Screen name='duplicateBatch' component={DuplicateBatch} />
        <Stack.Screen name='aboutWebsite' component={AboutWebsite} />
      </Stack.Navigator>
    </NavigationContainer>




  )
}

export default App

const styles = StyleSheet.create({})
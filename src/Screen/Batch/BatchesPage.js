import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icom1 from 'react-native-vector-icons/Entypo';
import Icom2 from 'react-native-vector-icons/FontAwesome';
import Icom3 from 'react-native-vector-icons/MaterialIcons';
import Icom4 from 'react-native-vector-icons/Feather';
import Icom5 from 'react-native-vector-icons/MaterialCommunityIcons';
import Icom6 from 'react-native-vector-icons/FontAwesome6';
import Icom7 from 'react-native-vector-icons/AntDesign';
import { responsiveFontSize, responsiveHeight, responsiveScreenFontSize, responsiveWidth } from 'react-native-responsive-dimensions'
const BatchesPage = () => {
  return (
    <View>
        <View style={styles.MainBatchPage}>
       {/* navbar */}
       <View style={styles.NavBatchPage}>
            <View style={styles.Navpart}>
            <View style={styles.navcontainer}>
              <View style={styles.container}>
                <Icom1 name="menu" style={styles.menuuicon} />
                <Text style={styles.welcome}>
                  Welcome <Text style={styles.namee}>Name</Text>
                </Text>
              </View>
              <View>
                <Icom2 name="bell" style={styles.bellicon} />
              </View>
            </View>
            </View>
            <View style={styles.studentss}>
                <Text style={styles.studText}>Students</Text>
                <Icom6 name="arrow-down-wide-short" style={styles.arrowdownicon} />
            </View>
            <View style={styles.batchcont}>
            <View style={styles.studref}>
                <View style={styles.circle}>
                    <Text style={styles.sincircle}>S</Text>
                </View>
                <View style={styles.studentTextt}>
                    <Text style={styles.Student}>Student</Text>
                    <Text style={styles.anybatchh}>Not In Any Batch</Text>
                </View>
            </View>
            <View style={styles.dottedIcon}>
            <Icom5 name="dots-vertical" style={styles.dotsicon} />
            </View>
           </View>
            </View>
            {/* body */}
        <View style={styles.BatchpagesubContainer}>
            <View style={styles.addorInviteContainer}>
                <View style={styles.Container}><Text style={styles.insidetext}>Add To Batches</Text></View>
                <View style={styles.Container}><Text style={styles.insidetext}>Invite Students</Text></View>
            </View>
        </View>   
           {/* footer part */}
           <View style={styles.FooterPartt}>
            <View style={styles.Footercontainer}>
            <Icom3 name="computer" style={styles.footerricon} />
            <Icom4 name="home" style={styles.footerricon} />
            <Icom4 name="users" style={styles.usersicon} />
            <Icom4 name="layers" style={styles.footerricon} />
            <Icom5 name="message-text" style={styles.footerricon} />
            </View>
        </View>   

        </View>
    </View>
  )
}

export default BatchesPage

const styles = StyleSheet.create({
    MainBatchPage:{
        width:'100%',
        height:'100%',
        backgroundColor:'#fff',
        borderWidth:2,
    },
    NavBatchPage:{
    //  borderWidth:2,
     height: responsiveHeight(18),
     flexDirection: 'column',
     padding: responsiveWidth(5),
     backgroundColor: '#fff',
  //    borderWidth:2
  },
  navcontainer:{
      flexDirection: 'row',
      width: responsiveWidth(84),
      height: responsiveHeight(5),
      alignItems: 'center',
      justifyContent: 'space-between',
  },
  Navpart:{
      borderWidth: 2,
  width: '100%',
  height: responsiveHeight(6),
  // backgroundColor:'#09BFFD',
  backgroundColor: '#00bdff',
  borderColor: '#00bdff',
  alignItems: 'center',
  justifyContent: 'center', 
  },
  container:{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
  },
  menuuicon: {
      fontSize: responsiveScreenFontSize(4),
      color: '#e6faff',
    },
    bellicon: {
      color: '#e6faff',
      fontSize: responsiveScreenFontSize(3),
    },
    welcome: {
      fontWeight: '600',
      fontSize: responsiveFontSize(2.4),
      color: '#000',
    },
    namee: {
      fontWeight: '600',
      fontSize: responsiveFontSize(2.4),
      color: '#e6faff',
    },
    studentss:{
        // borderWidth:2,
        // height:responsiveHeight(4),
        backgroundColor:'#bfbfbf',
        flexDirection:'row',
        alignItems:'center',
        justifyContent:'space-between',
        padding:responsiveWidth(2),
        // borderTopWidth:2,
        // borderColor:'#bfbfbf'
    },
    arrowdownicon:{
        fontSize:responsiveFontSize(2),
        color:'#000'
    },
    studText:{
        fontSize:responsiveFontSize(1.5),
        color:'#000'
    },
    batchcont:{
        // borderWidth:2,
        height:responsiveHeight(5),
        justifyContent:'space-between',
        flexDirection:'row',
        borderBottomWidth:1.2,
        borderColor:'#7a7a52'
    },
    studentTextt:{
        flexDirection:'column',
        // borderWidth:1,
        height:responsiveHeight(4.5)
    },
    Student:{
        fontSize:responsiveFontSize(1.8),
        color:'#000',
        fontWeight:'500'
    },
    anybatchh:{
        fontSize:responsiveFontSize(1.2),
        color:'#000',
        fontWeight:'500'
    },
    circle:{
        borderWidth:2,
        width:responsiveWidth(7),
        height:responsiveHeight(3.5),
        borderRadius:100,
        backgroundColor: '#008ae6',
        borderColor: '#008ae6',
        justifyContent:'center',
        textAlign:'center'
    },
    studref:{
        flexDirection:'row',
        // borderWidth:2,
        marginLeft:responsiveWidth(4),
        alignItems:'center',
        gap:5,
    },
    dotsicon:{
        fontSize:responsiveFontSize(2.5),
        color:'#000',
    },
    dottedIcon:{
        // borderWidth:2,
        alignItems:'center',
        justifyContent:'center'
    },
    sincircle:{
        fontSize:responsiveFontSize(2.1),
        fontWeight:'800',
        color:'#fff',
        // borderWidth:1,
        textAlign:'center'
    },
    BatchpagesubContainer:{
        // borderWidth:2,
        height:responsiveHeight(81),
        // backgroundColor:'yellow',
        justifyContent:'flex-end',
    },
    addorInviteContainer:{
        // borderWidth:2,
        // justifyContent:'flex-end',
        height:responsiveHeight(8),
        bottom:62,
        flexDirection:'row',
        justifyContent:'space-around',
        alignItems:'center',
        borderTopWidth:2,
        elevation:5,
        borderColor:'#bfbfbf',
        backgroundColor:'#fff'

    },
    Container:{
        borderWidth:1.5,
        // height:responsiveHeight(4),
        width:responsiveWidth(38),
        alignItems:'center',
        borderRadius:5,
        borderColor:'#00bdff'
    },
    insidetext:{
        fontSize:responsiveFontSize(1.7),
        padding:responsiveHeight(0.9),
        color:'#00bdff',
        fontWeight:'600'
    },

 //   footer part
 FooterPartt:{
    // borderWidth:2,
    height:responsiveHeight(8),
    backgroundColor:'#00bdff',
    justifyContent:'center',
    alignItems:'center',
    bottom:65
},
Footercontainer:{
    // borderWidth:2,
    width:responsiveWidth(99),
    height:responsiveHeight(6),
    flexDirection:'row',
    justifyContent:'space-around',
    alignItems:'center'
},
footerricon:{
    fontSize:responsiveFontSize(2.7),
    color:'#fff',
    // borderWidth:2,
    padding:responsiveWidth(1),
    textAlign:'center'
},
usersicon:{
    fontSize:responsiveFontSize(2.8),
    color:'#00bdff',
    borderWidth:1,
    // padding:responsiveWidth(1),
    textAlign:'center',
    width:responsiveWidth(10),
    backgroundColor:'#fff',
    borderColor:'#fff'
}

})
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'


const Privacy_Policy = () => {
    const navigation=useNavigation()
    return (
        <View>
            <View style={styles.total_containerrrr}>
                <StatusBar backgroundColor={"#0168b2"} barStyle={"light-content"}>
                </StatusBar>
                <View style={styles.headercon}>
                    <Pressable onPress={() => navigation.goBack()}>
                        <View>
                            <Icon name="arrowleft" style={styles.arrow_iconsss} />
                        </View>
                    </Pressable>
                    <View><Text style={styles.settingcontent}>Nishitha Classes</Text></View>
                </View>

                <View style={styles.sub_scroll_total}>
                    <ScrollView showsVerticalScrollIndicator={false} >
                        <View style={styles.inside_scroll}>
                            <View>
                                <Text style={styles.make_bold}>Privacy Policy</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>The user of this Website (“User”) agrees to be bound by the terms and conditions of this privacy policy (“Policy”). In the event the terms and conditions of the Policy are not agreeable to the User, the User is requested to refrain from using this Website.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    Bunch Microtechnologies Private Limited (“Bunch”) is concerned about the privacy of the data and information of the Users accessing the website – ‘www.lite.classplusapp.com’ or mobile application- ‘Classplus Lite’ and the other associated/ancillary applications, products, websites and services managed by Bunch (“Website”) and otherwise engaging with Bunch through the Website.
                                </Text>
                            </View>

                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    This Policy is a legally binding document between the User and Bunch. The terms of this Policy will be effective upon the User’s acceptance of the same (directly or indirectly in electronic form, by clicking on the “I accept the Privacy Policy” tab or by use of the Website) and will govern the relationship between the User and Bunch.

                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>


                                    This Policy forms an electronic contract within the provisions of the Information Technology Act, 2000 (“IT Act”), the rules made thereunder and the amended provisions pertaining to electronic documents/records in various statutes as amended by the IT Act, from time to time. This Policy does not require any physical, electronic or digital signature.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    This Policy shall, at all times be read and construed in consonance and along with the terms of use and access of the Website (“T&C”).
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    Bunch will not differentiate between who is using the device to access the Website, so long as the log in/access credentials match with yours. In order to make the best use of the Website and enable your Information to be captured accurately on the Website, it is essential that you have logged in using your own credentials.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    This Policy highlights inter alia the type of data shared/collected from a User in the course of the User’s usage of the Website. The Policy further intends to apprise the User of the purposes for which the data of the User is collected and the Website’s policy with regard to sharing such personal information with third party entities.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    The terms “We”/ “Us”/ “Our” individually and collectively refer to and are synonymous with the term ‘Bunch’ and the terms “You” / “Your” / “Yourself” are to be construed to be synonymous with the term ‘User’.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    All defined terms used within this Policy but not specifically defined herein shall draw their meaning from the definition ascribed to such term under the T&C.
                                </Text>
                            </View>
                            <View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>1.Collection of information</Text>
                                </View>

                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        Bunch may during the course of the User’s usage of the Website collect the following personal and non-personal information and such other information from the Users for accessing the Website (“Information”), as part of the voluntary registration process, any on-line survey or interaction on the Website or combination thereof, as may be required from time to time. The Information shall be collected in order to conduct operations on the Website. The Website collects or can request for the below mentioned Information from the Users
                                    </Text>
                                </View>

                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        1.1 Personal Information:
                                    </Text>
                                    <Text style={styles.content_co}> (i) Name of the User;</Text>
                                    <Text style={styles.content_co}>(ii) Phone number (mobile and/or residence and/or alternative) of the User</Text>
                                    <Text style={styles.content_co}> (iii) Gender of the User;</Text>
                                    <Text style={styles.content_co}>(iv) Date of birth of the User;</Text>
                                    <Text style={styles.content_co}>(v) Address (official/residence/other) of the User;</Text>
                                    <Text style={styles.content_co}>(vi) Email Id (primary/alternative) of the User;</Text>
                                    <Text style={styles.content_co}>(vii) Personal information received from social networking sites through which the User has registered to the Website including name, profile picture, email address or friends list, and any information made public in connection with that social media service;</Text>
                                    <Text style={styles.content_co}>(viii) Internet protocol (IP) address of the User; and</Text>
                                    <Text style={styles.content_co}>(ix) Sensitive personal data such as passwords and payment details.</Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        1.2 Non-personal information:
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (i)Details of internet or telecom service provider of the User;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (ii)Location of a User;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (iii)Type of internet browser being used by the User; and
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (iv)Such other information that may be required to access and operate the Website
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        1.3 Please note that in addition to the above, the duration of use of the Website by the User may also be logged and stored by the Website.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>

                                        1.4 The Information may be collected and/or stored in electronic form, however, Bunch is hereby authorized by the User to collect/store such information in physical form as well.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        1.5 The Website may share the Information of a User with any third party entities subject to such entities adopting reasonable safety standards with respect to the use of such Information.

                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>2.REPRESENTATION AND WARRANTIES</Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        Every User hereby represents and warrants to Bunch that:
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        (a) all Information provided by the User is true, correct, current and updated;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (b) all Information provided by the User and the provision of such Information by the User does not in any manner violate any third party agreement, law, decree, order or judgement;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (c) all Information provided by the User does not belong to any third party, and if it does belong to a third party, the User is duly authorized by such Third Party to use, access and disseminate such Information;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (d) the officers, directors, contractors or agents of Bunch shall not be responsible in any manner whatsoever with regard to the authenticity or veracity of the Information that a User may provide to the Website; and
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (e) the User shall indemnify and hold harmless Bunch and each of its officers, directors, contracts or agents and any third party relying on the Information provided by the User in the event the User is in breach of this Policy.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        Bunch represents and warrants to every User that:
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        (a) it shall not collect the User’s sensitive personal data unless such sensitive personal data is collected for a lawful purpose for which such collection of data is necessary;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (b) it shall not retain any sensitive personal data for longer than such sensitive personal data is required or can be lawfully used;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (c) in the event Bunch collects Information directly from the User, Bunch shall make reasonable effort to apprise the User of the purpose of such collection of Information, the intended recipient of the Information and the details of the agencies collecting and retaining the Information; and
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (d) it has in place the security practices and procedures prescribed under the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 (“IT Rules”).
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>3.PURPOSE AND USE OF INFORMATION</Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        All Information collected/stored by the Website shall be used for:
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (a) providing information about new educational products and services to the Users;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (b) to continually improve the existing Website and service offerings;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (c) to conduct research and surveys;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (d) to implement the necessary security practices to ensure that all personal data are protected;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (e) to administer the User accounts in normal course of business;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (f) to contact the Users in case where fraud, illegal activities or breach of privacy is recorded;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (g) to enable the employees of or persons acting on behalf of Bunch to communicate with the User, as and when necessary, in order to provide the services requested by such User;
                                    </Text>
                                    <Text style={styles.content_co}>
                                        (h) such other purposes that Bunch, at its sole discretion, however subject to the principles contained in this Policy, may deem fit.
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>4.SHARING OF INFORMATION</Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        4.1 Every User hereby expressly agrees that Bunch may share the Information collected from such User with its affiliates, employees, and such other individuals and institutions located within or outside India from time to time to ensure efficient management of Website traffic, to detect and prevent identity theft and other illegal acts, and to respond to legal, judicial, quasi-judicial law enforcement agencies or in connection with an investigation on matters related to public safety, as required and permitted by law and for such other purposes that Bunch may deem fit from time to time.
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>5.COOKIES AND THIRD PARTY WEBSITE LINKS</Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        The Website send cookies (small files containing a string of characters) to your computer, thereby uniquely identifying your browser. Cookies are used to track your preferences, help you login faster, and aggregated to determine user trends. This data is used to improve offerings, such as providing more content in areas of greater interest to a majority of users.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>

                                        Most browsers are initially set up to accept cookies, but you can reset your browser to refuse all cookies or to indicate when a cookie is being sent.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}> Disclaimer:</Text>
                                    <Text style={styles.content_co}>

                                        Some of the Website features and services may not function properly if your cookies are disabled.
                                        The Website may contain links that will redirect the Users to third party websites that may have access to the personal information of the User to which this Policy shall not be applicable. Thereby, every User agrees and acknowledges that accessing third party websites through links provided in the Website will solely be at the Users discretion. Additionally, Bunch shall under no circumstance be held liable for breach of privacy by such third party website nor shall it be liable for any objectionable content that may be displayed on such third party website. The Website may contain links to other websites, however, every User agrees and acknowledges that the Website shall not be responsible for the privacy practices of other third party websites which it does not own, manage or control.
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>6.PROTECTION OF INFORMATION
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        6.1 Bunch understands and acknowledges the importance of security and protection of the Information provided by and/or collected from the Users. Pursuant to the same, Bunch shall make the best efforts to ensure protection of Information by use of such security measures and programs that it may deem fit for the purpose. We shall employ best efforts to protect the Information against any unauthorized, illegal and fraudulent use of such Information by third parties.
                                    </Text>
                                    <Text style={styles.content_co}>
                                        6.2 Notwithstanding anything to the contrary, Bunch shall not be held responsible for any loss, damage or misuse of the Information caused to the User, if such loss, damage or misuse is attributable to an event beyond the control of or attributable to Bunch or a force majeure event.
                                    </Text>
                                    <Text style={styles.content_co}>
                                        6.3 Bunch shall ensure that the Website shall adopt appropriate encryption and security measures to prevent any hacking of the information of the Users and third parties and shall ensure that the User shall not be required or asked to disclose any Information, which may be prejudicial to the interests of the User. Currently, the content available on the Website is encrypted with AES 256 encryption where the data transfers are secured with HTTPS secured protocols and video content is delivered through HLS protocols.
                                    </Text>
                                    <Text style={styles.content_co}>
                                        6.4 Bunch shall use the Information collected from the Users in accordance with applicable laws including but not limited to the IT Act and the rules made thereunder and use the Information only for the purpose for which it was furnished.
                                    </Text>
                                    <Text style={styles.content_co}>
                                        6.5 Bunch has appropriate physical, electronic and managerial procedures in relation to the Website. The servers of the Website are accessible only to the authorized personnel and any Information of the User shall be shared with the authorized personnel only on a need to know basis to facilitate the services requested by the User. Bunch shall endeavor to safeguard the confidentiality of a User’s personally identifiable information, however, the transmissions made by means of the Internet cannot be made absolutely secure by the Website. The User agrees and acknowledges that Bunch shall not be liable for disclosure of any information due to errors in transmission or any unauthorized acts of third parties.
                                    </Text>
                                    <Text style={styles.content_co}>
                                        6.6 The User agrees and acknowledges that Bunch shall be entitled to share the Information where such sharing is necessary for the lawful performance of the contractual obligations existing between Bunch and the User and for such purposes as it may deem fit, however, the disclosure of Information shall be in accordance with this Policy, the IT Act and the rules made thereunder.
                                    </Text>

                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>7.OPTION TO OPT-OUT AND WITHDRAWAL OF INFORMATION</Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        7.1 The User has the option of not providing its Information to Bunch. Further, Information provided and/or collected by Bunch may be withdrawn at any time during or pursuant to usage of the Website by a User. Users desirous of withdrawing the Information shall send an email to the grievance officer and request for such withdrawal. Bunch may subsequent to such withdrawal of information, at its sole discretion continue or discontinue the provision of its services to such User.
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>8. GRIEVANCE REDRESSAL
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>

                                        The User may, report violation of breach of privacy, Information or identify theft or grievances in relation to the Information shared, collected, stored or disseminated by Bunch in relation to the Website, to the grievance officer. The details of the grievance officer are as below:Grievance Redressal Attn: Mukul Rustagi Address: S-1, 892, Sector 5, Vaishali, Ghaziabad Phone Number: +91 8800446892E-mail Address: mukul@classplus.co
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>9. UPDATION OF POLICY
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        Bunch reserves the right to change or update this Policy at any time. The User shall be notified of any change to the Policy having the effect of curtailing or limiting the existing User rights under the Policy. Any such changes or updation of the Policy shall be immediately effective upon posting to the Website and your continued use is deemed approval of all such changes.
                                    </Text>
                                </View>
                                <View style={styles.give_top_and_}>
                                    <Text style={styles.containerr_bold}>
                                        10. GOVERNING LAW AND JURISDICTION
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        In the event of any dispute arising between the parties with respect to this Policy, the same shall be referred to the sole arbitrator and the arbitration shall be in accordance with Arbitration and Conciliation Act of 1996. The language of arbitration proceeding shall be English. The seat and place of arbitration shall be New Delhi, India and the decision of the Arbitrator shall be final and binding on both parties herein.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                        This contract shall be subject to the exclusive jurisdiction of courts in New Delhi, India and shall be governed by the Indian laws.
                                    </Text>
                                </View>
                                <View style={styles.to_make_marg}>
                                    <Text style={styles.content_co}>
                                    </Text>
                                </View>
                            </View>

                        </View>
                    </ScrollView>
                </View>
            </View>
        </View>
    )
}

export default Privacy_Policy

const styles = StyleSheet.create({

    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffff"
    },
    headercon: {
        height: responsiveHeight(8),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 30,
        paddingLeft: responsiveWidth(4)

    },
    arrow_iconsss: {
        color: "#fff",
        fontSize: responsiveFontSize(2.9),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.7),
        fontWeight: '500'
    },
    sub_scroll_total: {
        height: responsiveHeight(95),
        width: responsiveWidth(100),
        backgroundColor: "#ffff"
    },
    inside_scroll: {
        height: "100%",
        width: "100%",
        padding: responsiveWidth(4),
        backgroundColor: "#ffff"
    },
    make_bold: {
        fontSize: responsiveFontSize(2.8),
        color: "#000",
        fontWeight: "bold"
    },
    to_make_marg: {
        marginTop: responsiveHeight(3),
    },
    content_co: {
        color: "#000",
        paddingTop: responsiveHeight(1),
        fontSize: responsiveFontSize(1.9),
        lineHeight:30,
        

    },
    containerr_bold: {
        color: "#000",
        fontSize: responsiveFontSize(2.1),
        textTransform: "uppercase",
        fontWeight: "bold",

    },
    give_top_and_: {
        marginTop: responsiveHeight(2),
        marginBottom: responsiveHeight(2)
    }
})
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/AntDesign'
import { responsiveFontSize, responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions'
import { useNavigation } from '@react-navigation/native'


const Terms_of_Service = () => {
    const navigation = useNavigation()
    return (
        <View>
            <View style={styles.total_containerrrr}>
                <StatusBar backgroundColor={"#0193FD"} barStyle={"light-content"}>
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
                                <Text style={styles.make_bold}>Terms Of Service</Text>
                            </View>
                            <View style={styles.sub_contanerrr}>
                                <Text style={styles.inner_containerr}>NON-DISCLOSURE AGREEMENT, TERMS AND CONDITIONS OF USE AND ACCESS</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    The website – ‘www.lite.classplusapp.com’ or mobile applications - ‘Classplus Lite’ and the other associated/ancillary applications, products, websites and services (“ Website ”) are property of andmanaged by Bunch Microtechnologies Private Limited (“ Bunch ”), a private limited companyincorporated under the Companies Act, 2013, and having its registered office at WZ-235, B-2, Plot No-150 Hastal Village, Uttam Nagar, Delhi, West Delhi -110059. For the purposes of these Terms andConditions of Use and Access (“ T&C ”), accessing of the Website and the mobile platforms togetherwith any tuition education material, videos, online tests, made available or disseminated or uploadedtherein or downloaded therefrom, including all information, tools and services made available shallhereinafter be collectively be referred to as the “ Services ”.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    By accessing or using any version of the Website, you signify that you have read, understood and agree to be bound by these Terms and Conditions of Use and Access (“ T&C ”), the Privacy Policy of Bunch and any other applicable law.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    As used herein, “ Users ” shall mean anyone who uses or accesses the Website/ Services on anycomputer, mobile phone, tablet, console or other device (collectively, “ Device ”). The users include such persons who are creating User Content (as define below) and publishers who publish the education/study material on the Website. Your continued use of the Website shall be constituted as your acceptance to the T&C, as revised from time to time. If you do not agree with these T&C, please do notaccess the Website and use the Services. For the purposes of these T&C, “we”, “our” and “us” shall mean Bunch, and/or third-party service providers engaged by Bunch to render Services on the Website and “you” and “your” shall mean a User who meets the eligibility criteria set out below.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>1.Terms and conditions subject to change</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    1.1 We reserve the right to update or modify these T&C at any time without prior notice. Your access of the Website and use of the Services following any such change constitutes your agreement to follow and be bound by these T&C, as updated or modified. For this reason, weencourage you to review these T&C each time you access and use the Services.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>2.Eligibility</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    2.1 You represent and warrant that you are competent and eligible to enter into a legally binding agreement and be bound by these T&C. You shall not access and use the Services if you are not competent to contract under the applicable laws, rules and regulations.
                                </Text>
                                <Text style={styles.content_co}>
                                    2.2 If you are accessing the Website and the Services are being used for the benefit of a minor, youexpressly confirm that you are legally competent to provide consent on behalf of such a minor and that the minor’s use of the Website and/or the Services shall be subject to the T&C.
                                </Text>
                                <Text style={styles.content_co}>
                                    2.3 If you represent a company, partnership firm or sole proprietorship, you shall be eligible toaccess the Services and avail of the features and facilities on its behalf only if you have been duly authorized by way of necessary corporate action, as may be prescribed statutorily and/orunder the charter documents of such entity and further, if you have fulfilled such additional eligibility requirements as Bunch may require in connection there with.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>3.Intellectual Property Rights Policy</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    3.1 All of the content on the Services, including, without limitation, all of the page headers, images,illustrations, graphics, audio clips, video clips or text, interface, reports generated, trademarks,tradenames, trade secrets (“ Services Content ”), constitute our and our partners’ intellectual property. Copyright laws in all applicable jurisdictions protect the Services and the ServicesContent.
                                </Text>
                                <Text style={styles.content_co}>
                                    3.2 You may access the Services, avail of the features and facilities and utilize the Services Content for your personal or internal requirements only. You agree not to duplicate, distribute, createderivative works of, display, or commercially exploit the Services Content, features or facilities,directly or indirectly, except as expressly authorized herein. In case you want to requestpermission to commercially exploit any Services Content, you could contact us.
                                </Text>
                                <Text style={styles.content_co}>
                                    3.3 Bunch is the sole owners of the underlying software and source code associated with the Services and all the trademarks, copyright and any other intellectual property rights of anynature in the Services.
                                </Text>

                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>4.User Account, Password & Security</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    4.1 You are required to create an account (“ Account ”) on the Website to have access to theServices. You are are responsible for maintaining the confidentiality of your login credentials and your Account and are fully responsible for all activities that occur under your password orAccount. You agree to: (a) immediately notify us of any unauthorized use of your password or Account or any other breach of security; and (b) ensure that you exit from your Account at theend of each session. We cannot and will not be liable for any loss or damage arising from yourfailure to comply with this Clause 4.
                                </Text>
                                <Text style={styles.content_co}>
                                    4.2 You hereby acknowledge that the deletion of the Services from the Device does not constitute termination of your Account and agree to undertake the process detailed herein in order to complete de-registration. If you are desirous of having your name and other details removedfrom the records of Bunch, immediately upon receiving your written request to that effect Bunch shall remove and/delete all such information.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>5.User Communications</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    5.1 Accepting these T&C, implies your express consent to be contacted by us, our agents,representatives, affiliates, or anyone calling on our behalf at any contact number, or physical orelectronic address provided by you while registering your Account. You further agree to uscontacting you in any manner, including without limitation, SMS messages (including textmessages), calls using pre-recorded messages or artificial voice, calls and messages deliver edusing auto telephone dialling system or an automatic texting system, and notifications sent viathe Services. Automated messages may be played when the telephone is answered whether by you or someone else. If an agent or representative calls, he or she may also leave a message onyour answering machine, voice mail, or send one via SMS.
                                </Text>
                                <Text style={styles.content_co}>
                                    5.2 You certify, warrant and represent that the telephone numbers and/or email addresses and any other information that you have provided (at the time of registering on the Website or thereafteror for creating an Account) to us are your own and not someone else's and are true, accurate,current and complete. You represent that you are permitted to receive calls at each of thetelephone/ mobile numbers you have provided to us and emails at each of the email addressesyou have provided us. You agree to notify us whenever you stop using a telephone/ mobilenumber(s) and/or email address(es).
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>6. User Guidelines
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    6.1 In consideration of Bunch granting you the rights hereunder, you hereby agree not to use theServices for any purpose that is unlawful under any applicable laws and/or in violation of theterms of these T&C and our Privacy Policy. You shall not use the Services in any manner thatcould damage, disable, overburden, or impair our server, or any network(s) connected to any other server, or interfere with any other party's use and enjoyment of the Services. You shallnot attempt to gain unauthorized access to any functions and features, other user accounts,computer systems or networks connected to any other server, in any manner, including, throughhacking, password mining or any other means. You shall not obtain or attempt to obtain any materials or information through any means which is not intentionally made available to yourAccount or through the Services.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.2 The Services are made available to you on non-exclusive, non-transferable, non-sublicensable and on limited license basis for your own personal and non-commercial use alone and grantsyou a limited right to temporarily download one copy of the material (information or software)on the Website. You shall not allow third parties to: (i) make and/or distribute copies of theServices or any deliverable generated by the Services; (ii) attempt to copy, reproduce, alter,modify and/or reverse engineer the Services; and/or (iii) create derivative works of the Services.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.3 You accept that any and all operations emanating from your Device shall be assumed to havebeen initiated by you.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.4 You shall not copy, reproduce, distribute, or create derivative works or modify the Services Content that is available on the Website. Also, you shall not attempt to decompile or reverse engineer or reverse compile our technology/ software that is available on the Website or transfer the material to another person or “mirror” the material on any other server, including, without limitation, such Java applet, as may be associated with the Website and/ or the Services fromtime to time.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.5 You shall request Bunch to block the Account and change the password immediately for the Account, if your Device has been lost or stolen.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.6 You are responsible for any and all activities that occur in your Account. You agree to notify Bunch immediately of any unauthorized use of the Account or any other breach of security.Bunch shall not be liable for any loss to you or your organization owing to negligent actions ora failure on your part to inform Bunch within a reasonable time, about loss or theft of yourDevice and/or any unauthorized access in your Account, either with or without your knowledge.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.7 You shall be liable for losses incurred by Bunch or any other party due to a third party’s use ofthe Account. You shall not use any other person’s account at any time, without the permission of the account holder and Bunch.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.8 Bunch shall make all reasonable efforts to ensure that your information is kept confidential.However, Bunch shall not be responsible for any disclosure or leakage of confidential information and/or loss or damage of the Device due to theft, negligence or failure on your part to practice safe computing.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.9 You shall ensure that while using the functions and features, all prevailing and applicable laws,rules and regulations, shall at all times, be strictly complied with by you and Bunch shall not be liable in any manner whatsoever for default of any nature, by you, regarding the same.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.10 You understand and acknowledge that upon using the Services, you authorize us to access thirdparty sites designated by you, on your behalf, to retrieve such information requested by you,and to register for accounts requested by you. For all purposes hereof, you hereby grant us alimited powers and hereby authorize us with the full power of substitution and re-substitution,for you and in your name, place and stead, in any and all capacities, to access third party internetsites, servers or documents, retrieve information, and use your information, all as describedabove, with the full power and authority to do and perform each and every act and thingrequisite and necessary to be done in connection with services and facilities available on the Services, as fully to all intents and purposes as you might or could do in person. YOUACKNOWLEDGE AND AGREE THAT WHEN WE ACCESSES AND RETRIEVEINFORMATION FROM THIRD PARTY SITES, WE ARE ACTING AS YOUR AGENT,AND NOT THE AGENT OR ON BEHALF OF THE THIRD PARTY. You agree that such third parties shall be entitled to rely on the foregoing authorization, agency granted by you.
                                </Text>
                                <Text style={styles.content_co}>
                                    6.11 You must notify your bank immediately in the event your credit/ debit card is lost, stolen, not received, swallowed at an ATM, or is being misused without your permission. Please refer the detailed instructions received from your bank for additional precautions to be taken in case ofloss/ theft/ misuse of your credit/ debit card.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>.7 Accuracy of materials
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    7.1 The material as part of the Services and as appearing on the Website could include technical,typographical, or photographic errors. Bunch does not warrant that any of the material on theWebsite is accurate, complete or current. While, Bunch may make changes to the material madeavailable as the Services or on the Website at any time without notice, however it is under no obligation to update the material.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>8. Generation of content by the User
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    8.1 Bunch provides that its Users have an option of creating tutorial videos, audio, clips, uploading,displaying, sharing, publishing the content on the Website (“ User Content ”). Upon publishingor uploading of any User Content on the Website, you represent and warrant to Bunch that:
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    (a) You are the owner or the license holder of all copyright in the User Content,
                                </Text>
                                <Text style={styles.content_co}>
                                    (b) The User Content shall not infringe the intellectual property rights or other rights of any person or entity, including but not limited to copyright, moral rights, trademark, patent orrights of privacy or publicity,
                                </Text>
                                <Text style={styles.content_co}>
                                    (c) The User Content does not include any harmful or hateful content,
                                </Text>
                                <Text style={styles.content_co}>
                                    (d) The User Content does not disparage, insult or malign any person, people, races, religionor religious group and does not have any obscene, pornographic, abusive, inflammatory orotherwise sexually oriented or objectionable contents,
                                </Text>
                                <Text style={styles.content_co}>
                                    (e) The User Content is not contrary to any applicable laws.
                                </Text>

                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    8.2 You agree and acknowledge that Bunch has no role or control over and assumes no responsibility whatsoever for, the User Content and by posting such User Content on the Website, you expressly undertake to be personally liable for any and all liability arising there from. You also agree and acknowledge that Bunch has a right to review the User Content but not an obligation to assess if the same is contrary to these T&C and/or any applicable laws.Further, Bunch may remove any content from the Website and/or block, disable, terminate orsuspend the User account in its sole discretion (including in the event a notice is received byBunch that such User Content is breaching any intellectual property right of any third party).
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    8.3 Bunch hereby agree and confirms as follows:
                                </Text>
                                <Text style={styles.content_co}>
                                    (a) Subject to the provisions of the Privacy Policy, any data received from the Users/ studentshall not be shared with any third-party for monetization purposes (including to suchpersons who are engaged in the business of lead generations) without prior intimation tothe relevant User.
                                </Text>
                                <Text style={styles.content_co}>
                                    (b) The details shared by the Users will be stored in encrypted format.
                                </Text>
                                <Text style={styles.content_co}>
                                    (c) All User Content remains the property of such User and constitutes the intellectual property of the such User alone. Bunch shall not, in any manner and without the consent of suchUser share or authorise the replication of such content by any other User provided that inthe event that any content that is already available in the public domain and/ or the Website,and by virtue of such availability in public domain, such content may be generated in sameor substantially similar form by multiple Users, Bunch shall not be under an obligation toremove such same or substantially similar content of any other User.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>9.Third Party Links, Promotions and Advertisemen
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    9.1 All the websites linked to the Website are not verified by Bunch and inclusion of any link doesnot imply endorsement by Bunch and usage/ access of/ to any such linked website is at theuser's own risk.
                                </Text>
                                <Text style={styles.content_co}>
                                    9.2 The Website may from time to time run promotions and advertisements of third parties,products and/or services. Your relationships and business dealings with any such third partiesshall be solely matters between you and such third parties.
                                </Text>
                                <Text style={styles.content_co}>
                                    9.3 You acknowledge and agree that Bunch is not responsible or liable for any loss or damage ofany kind incurred as a result of any such dealings with such third parties.
                                </Text>

                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>10. Force Majeure

                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    10.1 Bunch shall not be liable for failing to perform, or delay in performance of, any of its obligationsif, and to the extent that, such failure or delay is caused by an event substantially beyond itscontrol, including but not limited to acts of God, acts of the public enemy or governmentalauthority in its sovereign or contractual capacity (including but not limited to declaration of lockdown), war, terrorism, floods, fire, strikes, epidemics, pandemics, civil unrest or riots,and/or power outage or grid failure.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>11.Payments and Refund Policy
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    11.1 The subscription term will end on the expiration date and you cannot cancel it before itsexpiration. Bunch will not provide refunds if you decide to stop using the Website duringyour subscription term.

                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>12. Indemnification
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    12.1 You agree to protect, defend and indemnify us and hold us and our officers, directors, partners,employees, agents, investors and representatives harmless from and against any and all claims,damages, costs and expenses, including attorneys’ fees, arising from or related to your accessand use of the Website and/ or the Services in violation of these T&C and/or your infringement,or infringement by any other user of your Account, of any intellectual property or other rightof anyone.
                                </Text>
                                <Text style={styles.content_co}>
                                    12.2 The terms of this provision will survive any termination or cancellation of these T&C or youruse of the Services.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>13. Warranties
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    13.1 The Services and the functions and feature of the Website are provided on an “as is” and on an“as available” basis. We expressly disclaim all warranties of any kind, whether express orimplied, including, but not limited to the implied warranties of merchantability, fitness for aparticular purpose and non-infringement.
                                </Text>
                                <Text style={styles.content_co}>
                                    13.2 Bunch shall make reasonable efforts to provide the Services and the functions and features.However, we make no warranty that the Services shall meet your requirements, be uninterrupted, timely, secure, and/or error free. Further we do not make any warranty as to theresults that may be obtained from the use of the functions and features or as to the accuracy,reliability and/or quality of the output derived there from.
                                </Text>
                                <Text style={styles.content_co}>
                                    13.3 Bunch shall not be liable for the loss and/or damage of the confidential information or data ofthe User arising as a result of an event or a series of related events, that is beyond its controlincluding failures of or problems with the internet or part of the internet, attempted hackerattacks, hacker attacks, denial of service attacks and/or viruses or other malicious softwareattacks or infections.
                                </Text>
                                <Text style={styles.content_co}>
                                    13.4 Any material downloaded or otherwise obtained through the Services is done at your owndiscretion and risk and you are solely responsible for any damage to your Device or loss of datathat results from the download of any such material. No advice or information, whether oral or written, obtained by you from us through or from the Service will create any warranty not expressly stated in these T&C.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>14.Limitation of Liability
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    14.1 IN NO EVENT SHALL WE BE LIABLE FOR ANY DIRECT, INDIRECT, PUNITIVE,INCIDENTAL, SPECIAL OR CONSEQUENTIAL DAMAGES OR FOR ANY DAMAGESWHATSOEVER INCLUDING, WITHOUT LIMITATION, DAMAGES FOR LOSS OF USE,DATA OR PROFITS, ARISING OUT OF OR IN ANY WAY CONNECTED WITH THEACCESS, USE OR PERFORMANCE OF THE SERVICES, FUNCTIONS AND FEATURESOR FOR INTERRUPTIONS, DELAY, ETC., EVEN IF WE WERE ADVISED OF THEPOSSIBILITY OF DAMAGES RESULTING FROM THE COST OF GETTINGSUBSTITUTE FACILITIES ON THE SERVICES, ANY SERVICESS, DATA,INFORMATION OR SERVICES PURCHASED OR OBTAINED OR MESSAGES RECEIVED OR TRANSACTIONS ENTERED INTO THROUGH OR FROM THESERVICES, UNAUTHORIZED ACCESS TO OR ALTERATION OF YOURTRANSMISSIONS OR DATA STATEMENTS OR CONDUCT OF ANYONE ON THE SERVICES, OR INABILITY TO USE THE SERVICES, THE PROVISION OF ORFAILURE TO PROVIDE THE FUNCTIONS AND FEATURES, HETHER BASED ON CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY OR OTHERWISE. THIS CLAUSE SHALL SURVIVE IN PERPETUITY.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>
                                    15. Confidentiality
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    15.1 You will not disclose any information provided to you including the User list, customers list,name and addresses, ideas, business model, processes, concepts etc. relating to Bunch or the Website to any third
                                    party (“ Confidential Information ”) that has been disclosed to you or come into your knowledge during the subscription term.
                                </Text>
                                <Text style={styles.content_co}>
                                    15.2 You acknowledge and agree that the Confidential Information so provided to you shall at alltimes be the property of Bunch and any breach of the same shall cause irreparable damage toBunch.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>16.Severability
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    16.1 If any provision of these T&C is held to be illegal, invalid or unenforceable under any presentor future applicable laws:

                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    (a) such provision will be replaced with another, which is not prohibited or unenforceable and has, as far as possible, the same legal and commercial effectas that which it replaces; and
                                </Text>
                                <Text style={styles.content_co}>
                                    (b) the remaining provisions of the T&C will remain in full forceand effect and will not be affected by the illegal, invalid, or unenforceable provision or by itsseverance here from.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>17.Termination
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    17.1 Bunch may bock, restrict, disable, suspend or terminate the use of the Services at any timewithout giving any notice to you in case you are inter alia found to
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    (i) be in breach of the terms of these T&C (including the Privacy Policy);</Text>
                                <Text style={styles.content_co}>
                                    (ii) violate any applicable laws;
                                </Text>
                                <Text style={styles.content_co}>
                                    (iii) be infringing the intellectual property rights of any third party; (iv) be acting in a manner which may resultinto any claim against Bunch.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    17.2 Upon termination, the rights and license granted to you herein shall terminate and you mustcease all use of and access to the Services and/ or Website and you must destroy anydownloaded materials in your possession whether in electronic or printed format.
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    17.3 Any termination of your right to use or access the Website and/ or the Services shall not affectliability incurred by you prior to such termination.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>18.Waiver
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>
                                    18.1 Any failure on the part of Bunch to require performance of any provision of these T&C shall not affect its right to full performance thereof at any time thereafter, and any waiver by Bunch of a breach of any provision hereof shall not constitute a waiver of a similar breach in the future or of any other breach.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>19.Assignment
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>

                                    19.1 You shall not assign or transfer any rights, obligations, or privileges that you have under theseT&C, without the prior written consent of Bunch. Subject to the foregoing, these T&C will bebinding on your legal heirs, successors and permitted assignees. Any assignment or transfer inviolation of this clause will be deemed null and void. Bunch’s rights under the T&C are freely transferable by Bunch to any third parties without the requirement of intimating you or seeking your consent.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>20. Updates
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>20.1 Bunch reserves the right to update the Website and/ or the Services, in order to, inter alia ,increase efficiency, optimize user interface, and add new facilities from time to time. Updatepackages will be sent to you on your Device for download and installation.</Text>
                                <Text style={styles.content_co}>20.2 You hereby agree to install the updates from time to time and acknowledge that Bunch willonly be able to provide Account support for the Services if you ensure to install all updates upon receiving notifications thereof when using the Services.
                                </Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>
                                    21. Validity of T&C
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>21.1 These T&C shall apply when you complete the authentication process and create an Accountand shall remain valid and binding on you for so long as you maintain the Account.</Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>
                                    21. Governing Law and Jurisdiction
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>22.1 These T&C (and by extension, the Privacy Policy) are governed and construed in accordancewith laws of India. By using the Services, you hereby irrevocably consent to the exclusive jurisdiction and venue of courts in New Delhi, India, in the event of any disputes arising out of or in relation to your access to and use of the Services.</Text>
                            </View>
                            <View style={styles.give_top_and_}>
                                <Text style={styles.containerr_bold}>
                                    21.Contact Us:
                                </Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}>23.1 You may please contact us at care@classplus.co or +91 8588805033</Text>
                            </View>
                            <View style={styles.to_make_marg}>
                                <Text style={styles.content_co}></Text>
                            </View>
                        </View>
                    </ScrollView>
                </View>

            </View>
        </View>
    )
}

export default Terms_of_Service

const styles = StyleSheet.create({


    total_containerrrr: {
        height: "100%",
        width: "100%",
        backgroundColor: "#ffff"
    },
    headercon: {
        height: responsiveHeight(7),
        width: responsiveWidth(100),
        backgroundColor: "#0193FD",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 15,
        paddingLeft: responsiveWidth(4)

    },
    arrow_iconsss: {
        color: "#fff",
        fontSize: responsiveFontSize(2.5),
        fontWeight: "500"
    },
    settingcontent: {
        color: "#fff",
        fontSize: responsiveFontSize(2.4),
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
    sub_contanerrr: {
        marginTop: responsiveHeight(2),
        marginBottom: responsiveHeight(2)
    },
    inner_containerr: {
        fontSize: responsiveFontSize(1.8),
        color: "#000",
        fontWeight: "500"
    },
    to_make_marg: {
        marginTop: responsiveHeight(3),
    },
    content_co: {
        color: "#000",
        paddingTop: responsiveHeight(1),
        fontSize: responsiveFontSize(1.9),
        lineHeight: 30,
    },
    containerr_bold: {
        color: "#000",
        fontSize: responsiveFontSize(2),
        // textTransform: "uppercase",
        fontWeight: "500",

    },
    give_top_and_: {
        marginTop: responsiveHeight(2),
        // marginBottom: responsiveHeight(1)
    }
})
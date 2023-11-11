import React from 'react';
import Image from 'next/image';

// Icons
import {BsCheck2Circle} from 'react-icons/bs';

// Component
import {ContactFrom} from '../forms';

// Assets
import note from '../../../public/images/icons/Table/sticky-notes 2.png'

const PrivacyPolicy = () => {
    return (
        <section className="w-full p-4 md:px-10 bg-gray-100 flex justify-center items-center">
            <div className="container mx-auto flex flex-col space-y-8 items-center sm:items-start lg:flex-row lg:space-x-10">
                <div className="flex flex-col space-y-6 lg:w-1/2">
                    <h1 className="text-2xl font-bold">Privacy Policy</h1>
                    <p className="text-gray-600">Effective: December 1, 2023</p>
                    <p>Afanotes Privacy Policy describes how Afanotes collects, uses, and discloses your information.</p>
                    <p>This Privacy Policy also explains your choices surrounding how we use your personal information, which include how you can object to certain uses of the information and how you can access and update certain information.</p>
                    <p><strong>Here are some important definitions to help you understand our terms and this Privacy Policy:</strong></p>
                    <p>Afanotes, and our relevant affiliates are referred to as “Afanotes,” “we,” “us,” and “our.”</p>
                    <p>AFAnotes operates under Coneura LLC as a registered DBA (Doing Business As). Any references to 'AFAnotes' within this Privacy Policy pertain to the activities and practices of the AFAnotes website/product specifically.</p>
                    <p>Our public websites, including <a href="https://www.afanotes.com"><u>www.afanotes.com</u></a>, are referred to as the “Website.”</p>
                    <p>Content submitted, posted or modified by users in the Service is organized into separated sections that are referred to as “Workspaces.”</p>

                    <h2 className="text-xl font-bold">Table of Contents:</h2>
                    <ul className="list-disc pl-5">
                        <li>Information We collect and Receive</li>
                        <li>How We Use Your Information</li>
                        <li>Disclosing your Information</li>
                        <li>International Data Transfer</li>
                        <li>Your Choice</li>
                        <li>Your Privacy Rights</li>
                        <li>Data Retention</li>
                        <li>Security of Your Information</li>
                        <li>Third-Party Website/Applications</li>
                        <li>Children’s Information</li>
                        <li>Supervisory Authority</li>
                        <li>Additional Information for California Resident</li>
                        <li>Data Privacy Framework</li>
                        <li>Changes to Our Privacy Policy</li>
                        <li>Contacting Afanotes</li>
                    </ul>
                    <h2 className="text-xl font-bold">1. Information We Collect and Receive</h2>
                    <p>We collect data when you provide it, use our services, or through third-party sources. Here's a breakdown:</p>

                    <h3 className="text-xm font-bold">A. Information You Provide to Us</h3>
                    <p>
                        <strong>Account Creation: </strong>
                        When you create an account or otherwise use the Services, we collect information such as your name, email address, role within your team or enterprise, and an optional profile photo.
                    </p>
                    <p>
                        <strong>Your Communications with Us: </strong>
                        We collect information from you such as email address, phone number, or mailing address when you request information about our Services, register for our newsletter, request customer or technical support, or otherwise communicate with us. We also collect the contents of messages or attachments that you may send to us, as well as other information you choose to provide, and that may be associated with your communications.
                    </p>
                    <p>
                        <strong>Payment Information: </strong>
                        When you purchase a subscription to the Services, you will need to provide payment information (e.g., financial account details, shipping information) to process your subscription. We use third-party payment providers to process payments on the Services. We may receive information associated with your payment information, such as billing address and transaction information, but we do not directly store payment information on the Services. Payment information is stored and processed by our payment providers on our behalf.
                    </p>
                    <p>
                        <strong>Surveys: </strong>
                        We may contact you to participate in surveys. If you decide to participate, you may be asked to provide certain information which may include contact information and other information about you.
                    </p>
                    <p>
                        <strong>Interactive Features: </strong>
                        We may offer interactive features such as forums, blogs, chat and messaging services, and social media pages. We and others who use our Website or Services may collect the information you submit or make available through these interactive features. Any content you provide via the public sections of these features will be considered “public” and is not subject to the privacy protections referenced herein. By using these interactive features, you understand that the information provided by you may be viewed and used by third parties for their own purposes.
                    </p>
                    <p>
                        <strong>Registration for Sweepstakes or Contests: </strong>
                        We may offer interactive features such as forums, blogs, chat and messaging services, and social media pages. We and others who use our Website or Services may collect the information you submit or make available through these interactive features. Any content you provide via the public sections of these features will be considered “public” and is not subject to the privacy protections referenced herein. By using these interactive features, you understand that the information provided by you may be viewed and used by third parties for their own purposes.
                    </p>
                    <p>
                        <strong>Conferences, Trade Shows, and Other Events: </strong>
                        We may attend conferences, trade shows, and other events where we collect contact information from individuals who interact with or express an interest in the Services.
                    </p>
                    <p>
                        <strong>Job Applications: </strong>
                        We may post job openings and opportunities on the Website or Services. If you reply to one of these postings by submitting your application, CV and/or cover letter to us, we will collect and use your information to assess your qualifications.
                    </p>

                    <h3 className="text-xm font-bold">B. Information Collected Automatically</h3>
                    <p>
                        <strong>Automatic Data Collection: </strong>
                        We keep track of certain information about you when you visit and interact with our Website or Services. This information may include your Internet protocol (IP) address, user settings, MAC address, cookie identifiers, mobile carrier, mobile advertising and other unique identifiers, details about your browser, operating system or device, location information (including inferred general location based off of your IP address), Internet service provider, pages that you visit before, during and after using the Website or Services, information about the links you click, information about how you interact with the Website or Services, including the frequency and duration of your activities, and other information about how you use the Website or Services. Information we collect may be associated with accounts and other devices.
                    </p>

                    <p>
                        <strong>Cookies, Pixel Tags/Web Beacons, and Analytics Information: </strong>
                        We, as well as third parties that provide content, advertising, or other functionality on the Services, may use cookies, pixel tags, local storage, and other technologies (“Technologies”) to automatically collect information through the Website or Services. Technologies are essentially small data files placed on your devices that allow us and our partners to record certain pieces of information whenever you visit or interact with our Services.
                    </p>
                    <p>
                        <strong>Analytics: </strong>
                        We may also use third-party service providers to collect and process analytics and other information on our Website or Services. These third-party service providers may use Technologies to collect and store analytics and other information. They have their own privacy policies addressing how they use the analytics and other information and we do not have access to, nor control over, third parties’ use of cookies or other tracking technologies.
                    </p>

                    <h3><strong>C. Information from Other Sources</strong></h3>
                    <p>
                        We may obtain information about you from other sources, including through third-party services and organizations. For example, if you access our Website or Services through a third-party application, such as a social networking site or a third-party login service, we may collect information about you from that third party that you have made available via your privacy settings. In addition, if you register a Afanotes account or associate a Afanotes account with an email address provisioned by your organization, we may obtain information from third party data enrichment providers to help us to better tailor business-to-business marketing and sales outreach to you.
                    </p>

                    <h2 className="text-xl font-bold">2. How we use your information</h2>
                    <p>We collect data when you provide it, use our services, or through third-party sources. Here's a breakdown:</p>

                    <p>Provide the Services or Requested Information, such as:</p>
                    <ul className="list-disc pl-5">
                        <li>Fulfilling our contract with you;</li>
                        <li>Identifying and communicating with you, including providing newsletters and marketing materials;</li>
                        <li>Managing your information;</li>
                        <li>Processing your payments (which are processed and stored by our third-party payment processors on our behalf) and otherwise servicing your purchase orders;</li>
                        <li>Responding to questions, comments, and other requests;</li>
                        <li>Providing access to certain areas, functionalities, and features of our Services; and</li>
                        <li>Answering requests for customer or technical support.</li>
                    </ul>

                    <p>Serve Administrative and Communication Purposes, such as:</p>
                    <ul className="list-disc pl-5">
                        <li>Pursuing legitimate interests, such as research and development (including marketing research), network and information security, and fraud prevention;</li>
                        <li>Sending communications about new product features, promotions, Afanotes strategic partners, and other news about Afanotes;</li>
                        <li>Measuring interest and engagement in our Services, including analyzing your usage of the Services;</li>
                        <li>Developing new products and services and improving the Services;</li>
                        <li>Ensuring internal quality control and safety;</li>
                        <li>Carrying out audits;</li>
                        <li>Preventing and prosecuting potentially prohibited or illegal activities;</li>
                        <li>Enforcing our agreements; and</li>
                        <li>Complying with our legal obligations</li>
                    </ul>

                    <p>
                        <strong>Facilitating Collaboration in a Workspace: </strong>
                        If you join a Workspace owned by another user or organization, or collaborate with other users on Afanotes, Afanotes may share basic information about you such as your name, email address, profile picture, Workspace name and Workspace ID with the other users or organizations.
                    </p>

                    <p>
                        <strong>Managing Workspaces for Organizations: </strong>
                        If you register a Afanotes account or associate a Afanotes account with an email address provisioned by your organization, Afanotes will not share information about you and any Workspaces owned or managed by you with your organization. Such information could include your name, email address, and profile picture, as well as the Workspace name, Workspace ID, membership size, creation date of your Workspace, email address, and content within your Workspace with your organization.
                    </p>

                    <p>
                        <strong>Marketing of Products and Services: </strong>
                        In accordance with applicable legal requirements, we may use your information to tailor and provide you with content and advertisements. If you have any questions about our marketing practices or if you would like to opt out of the use of your information for marketing purposes, you may contact us as set forth below.
                    </p>

                    <p>
                        <strong>Consent: </strong>
                        We may use personal information for other purposes that are clearly disclosed to you at the time you provide personal information or with your consent.
                    </p>

                    <p>
                        <strong>De-identified and Aggregated Information Use: </strong>
                        We may use de-identified and/or aggregated information that can no longer be reasonably linked to you or your device from the information we collect. De-identified and/or aggregated information is not subject to this Privacy Policy, and we may use and disclose such information in a number of ways, including research, internal analysis, analytics, and any other legally permissible purposes.
                    </p>

                    <p>
                        <strong>Process Information on Behalf of Our Customers: </strong>
                        Our customers may choose to use our Services to process certain data of their own, which may contain information from or about you. Such personal information that is processed by us on behalf of our customers, and our privacy practices will be governed by the contracts that we have in place with our customers, not this Privacy Policy.
                    </p>

                    <p>
                        If you have any questions or concerns about how such information is handled or would like to exercise your rights, you should contact the person or entity (i.e., the data controller) who has contracted with us to use the Service to process this information. Our customers control the information in these cases and determine the security settings within the account, its access controls and credentials. We will, however, provide assistance to our customers to address any concerns you may have, in accordance with the terms of our contract with them.
                    </p>

                    <p>How We Use Automatic Collection Technologies:</p>
                    <ul className="list-disc pl-5">
                        <li>Operationally Necessary;</li>
                        <li>Performance Related;</li>
                        <li>Functionality Related; and</li>
                        <li>Marketing Related.</li>
                    </ul>

                    <p>
                        <strong>Cross-Device Tracking: </strong>
                        Your browsing activity may be tracked across different websites and different devices or apps. For example, we may attempt to match your browsing activity on your mobile device with your browsing activity on your laptop. To do this our technology partners may share data, such as your browsing patterns, geo-location and device identifiers, and will match the information of the browser and devices that appear to be used by the same person.
                    </p>
                
                    <h2 className="text-xl font-bold">3. Disclosing your information</h2>
                    <p>We may disclose your information to various categories of third parties for several reasons as detailed below:</p>

                    <p><strong>Service Providers: </strong>We may disclose information we collect about you to our third-party service providers. The categories of service providers to whom we entrust your information include service providers for: (i) the provision of the Services; (ii) the provision of information, products, and other services you have requested, including Non-Afanotes Services as that term is defined in the Agreement; (iii) marketing and advertising; (iv) payment and transaction processing; (v) customer service activities; (vi) the provision of IT and related services; and (vii) fraud prevention and user authentication.</p>
                    <p><strong>Business Partners: </strong>At your request, we may provide information to business partners to provide you with a product or service of interest to you. We may also provide information to business partners with whom we jointly offer products or services.</p>
                    <p><strong>Affiliates: </strong>We may disclose information to our affiliated entities, who are under common ownership and/or control with us.</p>
                    <p><strong>Advertising Partners: </strong>We do not disclose or use your information to advertise any third party’s products or services via the Services. However, we may disclose your information to third-party advertising partners to market our own Services and grow our Services’ user base, such as to provide targeted marketing about our own Services via third-party services.</p>
                    <p><strong>Workspaces Accessible by Other Users: </strong>When you submit information in a workspace that can be accessed by others, such information may be displayed to other users in the same or connected workspaces. For example, your information may be included in your notes which can be viewed by other users collaborating with you in that workspace. Further, your email address, name, and photo may be displayed with your workspace profile to other users collaborating with you in that workspace.</p>
                    <p><strong>Organizational Workspaces: </strong>We allow organizations to access the profile information of users within their workspace, including to allow such organization to validate that such user is actually authorized by such organization to use the Services.</p>
                    <p><strong>Disclosures to Protect Us or Others: </strong>We may access, preserve, and disclose any information we store in association with you to external parties if we, in good faith, believe doing so is required or appropriate to: (i) comply with law enforcement or national security requests and legal process, such as a court order or subpoena; (ii) protect your, our, or others’ rights, property, or safety; (iii) enforce our policies or contracts; (iv) collect amounts owed to us; or (v) assist with an investigation and prosecution of suspected or actual illegal activity.</p>
                    <p><strong>Disclosure in the Event of Merger, Sale, or Other Asset Transfer: </strong>If we are involved in a merger, acquisition, financing due diligence, reorganization, bankruptcy, receivership, purchase or sale of some or all assets, or transition of service to another provider, then your information may be sold or transferred as part of such a transaction, as permitted by law and/or contract.</p>

                    <h2 className="text-xl font-bold">4. International Data Transfers</h2>
                    <p>All information processed by us may be transferred, processed, and stored anywhere in the world, including but not limited to, the United States or other countries, which may have data protection laws that are different from the laws where you live. When we engage in such transfers, we endeavor to safeguard your information consistent with the requirements of applicable laws.</p>

                    <h2 className="text-xl font-bold">5. Your Choices</h2>
                    <p><strong>General: </strong> You may have the right to object to or opt out of certain uses of your information. Where you have consented to the processing of your information for a specific purpose, you may withdraw that consent at any time by contacting us as described below. Even if you opt out, we may still collect and use your information for other purposes that were not based on your consent.</p>

                    <p><strong>Email Communications: </strong>If you receive an email from us and do not want to receive future emails from us, you can use the unsubscribe link found at the bottom of the email to opt out of receiving future emails. Note that you will continue to receive transaction-related emails regarding products or services you have requested. We may also send you certain non-promotional communications regarding us and our Services, and you will not be able to opt out of those communications (e.g., communications regarding the Services or updates to this Privacy Policy).</p>

                    <h2 className="text-xl font-bold">6. Your Privacy Rights</h2>
                    <p>Depending upon your location and in accordance with applicable laws, you may have the right to:</p>
                    <ul className="list-disc pl-5">
                        <li>Access information about you consistent with legal requirements. In addition, you may have the right in some cases to receive or have your electronic information transferred to another party.</li>
                        <li>Request Correction of your information where it is inaccurate or incomplete.</li>
                        <li>Request Deletion of your information, subject to certain exceptions prescribed by law.</li>
                        <li>Request Restriction or Object to Processing of your information.</li>
                        <li>Not be Discriminated Against by us for exercising your privacy rights.</li>
                    </ul>

                    <p>If you would like to exercise any of these rights, please contact us as set forth below. We will process such requests in accordance with applicable laws, and in some circumstances may need to deny your request in whole or in part (e.g., if we have a legal obligation to maintain your information for a certain purpose). To protect your privacy, we will take steps to verify your identity before fulfilling your request, such as by requiring you to submit your request via your account. You have the right to submit a request through an authorized agent, but we will require the agent to provide us with your written permission, and we may need to confirm your identity before processing the agent’s request.</p>

                    <h2 className="text-xl font-bold">7. Data Retention</h2>
                    <p>We store the information we receive as described in this Privacy Policy for as long as you use our Services or as necessary to fulfill the purpose(s) for which it was collected, provide our Services, resolve disputes, establish legal defenses, conduct audits, pursue legitimate business purposes, enforce our agreements, and comply with applicable laws.</p>

                    <h2 className="text-xl font-bold">8. Security of your Information</h2>
                    <p>We take steps to ensure that your information is treated securely and in accordance with this Privacy Policy. Unfortunately, no system is 100% secure, and we cannot ensure or warrant the security of any information you provide to us. To the fullest extent permitted by applicable law, we do not accept liability for unauthorized disclosure.</p>
                    <p>By using the Services or providing information to us, you agree that we may communicate with you electronically regarding security, privacy, and administrative issues relating to your use of the Services. If we learn of a security system’s breach, we may attempt to notify you electronically by posting a notice on the Services, by mail or by sending an email to you.</p>

                    <h2 className="text-xl font-bold">9. Third-Party Websites/Applications</h2>
                    <p>The Services may contain links to other websites/applications and other websites/applications may reference or link to our Services. These third-party services are not controlled by us. We encourage our users to read the privacy policies of each website and application with which they interact. We do not endorse, screen or approve, and are not responsible for, the privacy practices or content of such other websites or applications. Visiting these other websites or applications is at your own risk.</p>

                    <h2 className="text-xl font-bold">10. Children's Information</h2>
                    <p>Our Services are intended for general audiences and are not directed at children. If we become aware that we have collected data without legally valid parental consent from children under an age where such consent is required, we will take reasonable steps to delete it as soon as possible.</p>

                    <h2 className="text-xl font-bold">11. Supervisory Authority</h2>
                    <p>If you are located in the European Economic Area or the UK, you have the right to lodge a complaint with a supervisory authority if you believe our processing of your information violates applicable law.</p>

                    <h2 className="text-xl font-bold">12. Changes To This Privacy Policy</h2>
                    <p>We may revise this Privacy Policy from time to time in our sole discretion. If there are any material changes to this Privacy Policy, we will notify you as required by applicable law. You understand and agree that you will be deemed to have accepted the updated Privacy Policy if you continue to use the Services after the new Privacy Policy takes effect.</p>

                    <h2 className="text-xl font-bold">13. Contacting Afanotes</h2>
                    <p>If you have any questions about our privacy practices or this Privacy Policy, please contact us at: <a href="mailto:contact@afanotes.com"><u>contact@afanotes.com</u></a>.</p>


                </div>
            </div>
        </section>
    );
}

export default PrivacyPolicy;

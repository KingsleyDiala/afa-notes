import {api} from "@/utils/FetchApi";

// types
interface IFlutterwave {
  personalEmail: string;
  personalPhoneNumber: string;
  personalFullName: string;
  planId: string;

  // refreshToken: string;
}
// this function is used to make payment using flutterwave
export const makePayment = ({ personalEmail, personalFullName, personalPhoneNumber, planId}: IFlutterwave) => {
  const API_publicKey: string = 'FLWPUBK_TEST-3e0bd6c99a04060b962cf129d4bbb578-X'; // the flutterwave public key, this should be in the .env file
  const paymentPlanId: string = planId; // the business plan selected in the previous section
  const pathToAfanotesLogo: string =
    "https://afa-notes.vercel.app/_next/image?url=%2Fimages%2Fafa-note-logo.png&w=128&q=75"; // the logo of the website
  const redirectAFAnotesURL: string = "http://localhost:3000/dashboard/billings"; // the main website

  const paymentConfig = {
    PBFPubKey: API_publicKey,
    customer_email: personalEmail, // personalEmail
    customer_phone_number: personalPhoneNumber, // personalPhoneNumber
    customer_name: personalFullName, // personalFullName
    amount: 1.0, // leave this as a default for the purpose of authentication
    currency: "USD", // the currency, leave as it is
    txref: "txn_" + Date.now(), // leave as it is like this
    // redirect_url: redirectAFAnotesURL,
    onclose: function () {
      alert(
        "You closed the payment modal. If you experienced issues, please try again or contact support."
      );
    },
    custom_title: "AFAnotes Card Verification", // leave as it is, it's a custom title
    custom_description: `To ensure that the card belongs to you, we'll perform a quick verification process`, // custom description (leave as it is)
    custom_logo: pathToAfanotesLogo, // AFAnotes logo
    payment_options: "card", // leave as it is, it's only the card option
    callback: function (res: any) {

      const result = res["data"]["transactionobject"];

      if (result.transactionobject.status === "successful") {

        // Data to be sent in the body of the POST request
        const data = {
          "planId": paymentPlanId,
          "data": result
        };

        // URL to database
        const url = "/auth/payment-callback"

        // Send data to server
        // const response = await api.update(url, data);
        // console.log(`Server response: ${JSON.stringify(response)}`)
        // console.log(`Server response: ${response.status}`)
        // console.log(`Server response: ${response}`)
        // if (response.status === 200) {
        //   window.location.href = redirectAFAnotesURL;
        // }

      } else {
        console.error("Error initiating payment:", result);
      }
    },
  };
  window.getpaidSetup(paymentConfig);
};

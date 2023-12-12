import axios from "axios";

// this function is used to make payment using flutterwave
export const makePayment = ({ personalEmail, personalFullName, personalPhoneNumber, planId, refreshToken}) => {
  const API_publicKey = process.env.NEXT_PUBLIC_FLUTTER_API_PUBLIC_KEY; // the flutterwave public key, this should be in the .env file
  const paymentPlanId = planId; // the business plan selected in the previous section
  const pathToAfanotesLogo =
    "https://afa-notes.vercel.app/_next/image?url=%2Fimages%2Fafa-note-logo.png&w=128&q=75"; // the logo of the website
  const redirectAFAnotesURL = process.env.NEXT_PUBLIC_FLUTTER_SUCCESS_REDIRECT_URL; // the main website

  const paymentConfig = {
    PBFPubKey: API_publicKey,
    customer_email: personalEmail, // personalEmail
    customer_phone_number: personalPhoneNumber, // personalPhoneNumber
    customer_name: personalFullName, // personalFullName
    amount: 1.0, // leave this as a default for the purpose of authentication
    currency: "USD", // the currency, leave as it is
    txref: "txn_"+ Date.now(), // leave as it is like this
    redirect_url: redirectAFAnotesURL,
    custom_title: "AFAnotes Card Verification", // leave as it is, it's a custom title
    custom_description: `To ensure that the card belongs to you, we'll perform a quick verification process`, // custom description (leave as it is)
    custom_logo: pathToAfanotesLogo, // AFAnotes logo
    payment_options: "card", // leave as it is, it's only the card option
    callback: function (res) {
      return new Promise((resolve, reject) => {
        const result = res["data"]["transactionobject"];
        const flutterwaveHockData = {
          data: result,
          planId: paymentPlanId
        };
        const headers = {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${refreshToken}`,
        };
        const SERVER_URL = `https://api.afanotes.com/api/v1/auth/payment-callback`;

        if (result.status === "successful") {
          axios.post(SERVER_URL, { flutterwaveHockData }, { headers: headers })
              .then((response) => {
                console.log("Payment Response:", response.data.data);
                resolve(response); // Resolve with the response data
              })
              .catch((error) => {
                console.error("Error sending payment data to server:", error);
                reject(error); // Reject with the error
              });
        } else {
          console.error("Error initiating payment:", result);
          reject(result); // Reject with the result if payment wasn't successful
        }
      });
    },
  };
  //
  // const paymentConfig = {
  //   PBFPubKey: API_publicKey,
  //   customer_email: personalEmail, // personalEmail
  //   customer_phone_number: personalPhoneNumber, // personalPhoneNumber
  //   customer_name: personalFullName, // personalFullName
  //   amount: 1.0, // leave this as a default for the purpose of authentication
  //   currency: "USD", // the currency, leave as it is
  //   txref: "txn_"+ Date.now(), // leave as it is like this
  //   redirect_url: redirectAFAnotesURL,
  //   custom_title: "AFAnotes Card Verification", // leave as it is, it's a custom title
  //   custom_description: `To ensure that the card belongs to you, we'll perform a quick verification process`, // custom description (leave as it is)
  //   custom_logo: pathToAfanotesLogo, // AFAnotes logo
  //   payment_options: "card", // leave as it is, it's only the card option
  //   callback: function (res) {
  //     const result = res["data"]["transactionobject"];
  //
  //     // Data to be sent in the body of the POST request
  //     const flutterwaveHockData = {
  //       data: result,
  //       planId: paymentPlanId
  //     };
  //
  //     // Headers to be included in the request
  //     const headers = {
  //       'Content-Type': 'application/json',
  //       'Authorization': `Bearer ${refreshToken}`,
  //       // Add other headers here
  //     };
  //
  //     // URL to database
  //     const SERVER_URL = `https://api.afanotes.com/api/v1/auth/payment-callback`
  //     console.log(`Server call: ${SERVER_URL}`)
  //
  //     if (result.status === "successful") {
  //       // handle successful payment or verify the payment
  //       axios.post(SERVER_URL,  { flutterwaveHockData }, { headers: headers },)
  //           .then((response) => {
  //             console.log("Payment Response:", response.data.data);
  //             resolve(response.data.data);
  //           })
  //           .catch((error) => {
  //             console.error("Error sending payment data to server:", error);
  //             reject(error); // Reject with the error
  //           });
  //     } else {
  //       console.error("Error initiating payment:", result);
  //       reject(result);
  //     }
  //   },
  // };
  window.getpaidSetup(paymentConfig);
};

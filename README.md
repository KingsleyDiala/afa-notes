This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.


# Login Process Explanation

This document provides an explanation of the login process implemented in the provided code using NextAuth.js.

## Overview

The login process consists of authenticating users through email and OTP (One-Time Password) verification. Users provide their email wich is sent to server and returns token then goes to step two. Then user sends OTP code sent to email address, which is sent to the backend for OTP verification. If the OTP is correct, the user is redirected to the dashboard; otherwise, an error message is displayed on the login page.

## Code Breakdown

1. **Import Required Modules:**

   The necessary modules are imported, including NextAuth.js providers, configuration options, and utility functions.

2. **Define Providers:**

   Providers are defined for authentication, including GitHubProvider and Credentials. The Credentials provider is used for email and OTP verification.

3. **Credentials Provider Configuration:**

   - Email and OTP credentials are configured with labels and types.
   - The `authorize` function handles the authentication logic. It makes an API call to verify the OTP. If the OTP is valid, the user data is stored in the Redux store, and a successful response is returned.
   - If the OTP is invalid, an error is thrown, and an error message is displayed on the login page.

4. **Session Handling:**

   - A `session` callback function is defined to update the session with the user's data after successful OTP verification.

5. **Set User Authentication State:**

   - The `setUserAuthState` function sets the user's authentication state by dispatching an action to the Redux store.

6. **Usage in Components:**

   - The login component uses the `signIn` function with the "credentials" provider to initiate the login process.
   - If OTP verification is successful, the user is redirected to the dashboard.
   - If OTP verification fails, an error message is displayed, and the page does not automatically refresh.

## Conclusion

The provided code implements a secure login process using email and OTP verification. Users enter their email, receive an OTP, and enter it for verification. Upon successful verification, users are redirected to the dashboard. The code ensures proper error handling and prevents automatic page refreshes on login failure.

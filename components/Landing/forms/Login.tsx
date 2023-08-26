'use client'
// Auth
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation'
import { usePathname } from 'next/navigation';

// Hooks
import { hasLength, useForm } from "@mantine/form";
import { useRedux } from '@/helpers/hooks';
import { useSession } from 'next-auth/react';

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";

// Components
import Link from "next/link";
import { ComponentOverlay } from '../overlays';
import { TextInput, Box, PinInput, Group } from "@mantine/core";
import Transition from '@/components/Dashboard/animations/Transition';

// Icons
import { FcGoogle } from 'react-icons/fc';
import { BiLogoMicrosoft } from "react-icons/bi";

// Helpers
import { setLoading } from '@/redux/loading/LoadingReducer';
import { ApiCore } from '@/api/helpers/apiCore';
import { useState } from 'react';
import { setLoggedInUser } from '@/redux/Auth/AuthReducer';


function Login() {

  const [example, setExample] = useState<any>();

  const test = async () => {
    const response: any = await api.create("/auth/account/otp/validate", {
      token:
        "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY0ZDc0NTc2MmQ2YWRkZmNmNThmZjllYiIsIm5hbWUiOiJLaW5nc2xleSBEaWFsYSIsImVtYWlsIjoiZGlhbGFraW5nc2xleTJAZ21haWwuY29tIiwiZGlzcGxheU5hbWUiOiJLaW5nc2xleSBEaWFsYSIsIndvcmtzcGFjZUlEIjoiNjRkNzQ1NzYyZDZhZGRmY2Y1OGZmOWU5IiwidmVyaWZpZWQiOnRydWUsImlzQWRtaW4iOnRydWUsImlhdCI6MTY5MjAzMjc2MywiZXhwIjoxNjkyMjA1NTYzfQ.oZSTQOwAf6RImyvgK4eA10oVHcSjO9Xad-xXolQASzzw1s3yR-iXKcRUcZka3E99Ee-7v45_xRu0vjWP9lYxAEAjWaCy0fsSWuJz2Ot6KPRsAgcbHtmIAFTQh8F5jcXPa432W_mXYCMVUu-_kc2Zi0NlviYTtdv8OBrzHpeEVIW0_7TUj54l040N2oFg-sLD1X9bV27m_GzwjCmmr0GIX03cIXrjatngBggNL4wRPs1uAnylPGZRc-kuPsIwiPtISyyoQqBdhIJHl9Fp2pdMHso-JTi7gZ6sRE874YwpEWFA7ahvhu0EUIFeEOzX3DT7500lpObvWX8U9ziXMEhcPg",
      otpCode: "688293",
    });
    setExample((prev: any) => ({...prev, response}))
    console.log(response);
  };

  const api = new ApiCore();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState<number>(1);
  const [userData, setUserData] = useState<any>({});
  const { data: session, update } = useSession();

  const form = useForm({
    initialValues: { email: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const stepTwo = useForm({
    initialValues: { otpCode: "", token: userData?.token },
    // functions will be used to validate values at corresponding key
    validate: {
      otpCode: hasLength(6, "Must have 6 digits"),
    },
  });

  const callbackUrl: string | undefined | null =
    searchParams.get("callbackUrl");
  const pathname = usePathname();
  const { dispatch, selector } = useRedux();
  const loading: boolean = selector((state) => state.App.LoadingState.loading);


  // Handle first form submission then saves email address form step 2
  const handleFormSubmit1 = (values: any) => {
    dispatch(setLoading(true));
    setTimeout(async () => {
      try {
        const response: any = await api.create('/auth/login', values);
        console.log(response);

        setUserData((prev: any) => ({ ...prev, email: values.email }));
        
        // if response is 200 store the response to user state and move to step 2
        if (response?.status === 200) {
          // store the data in user Data state
          setUserData((prev: any) => ({ ...prev, ...response.data }));
          // Update access token Client side
          update({...session, user: {...session?.user, accessToken: response.data.token}})
          console.log(userData);
          setProgress(progress => progress + 1);
        }
        // if error 500 then email needs verification
        // Move to step 2
        else if (response?.response?.status === 500) {
          setProgress((progress) => progress + 1);
        }
          // If error 400, user not found
        else if (response?.response?.status === 400) {
          form.setFieldError("email", `Account hasn't yet been verified! Check email.`);
        };

        dispatch(setLoading(false));

      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error during sign-in:", error);
        // Handle the error as needed, e.g., display an error message to the user.
      }
    }, 1000);
  };

  // Handle second form submission then sends email from step one
  // to server with given otp code from step two.
  const handleFormSubmit2 = (values: any) => {
    dispatch(setLoading(true));
    setTimeout(async () => {
      try {
        const response = await signIn("credentials", {
          redirect: false,
          token: userData?.token,
          otpCode: values.otpCode,
        });

        if (!response?.error) {
          console.log(response);
          console.log('Success!')
          if (callbackUrl) {
            const callbackUrlPathname = new URL(callbackUrl).pathname;
            if (pathname !== callbackUrlPathname) {
              window.location.replace(`${callbackUrl}`);
            } else {
              window.location.replace("/dashboard");
            }
          } 
        }
        else {
            stepTwo.setFieldError("otpCode", `Invalid code! Check email.`)
            console.log(response);
            console.log('Error!')
          }

        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error during sign-in:", error);
        // Handle the error as needed, e.g., display an error message to the user.
      }
    }, 1000);
  };

  // HANDLE GOOGLE SIGN IN
  const handleGoogleSignIn = () => {

    dispatch(setLoading(true));

    setTimeout(async () => {
      const response: any = await signIn("google");

      if (!response?.error) {
        console.log("Success!");

        sessionStorage.setItem(
          "user",
          JSON.stringify(response?.OAuthProfile)
        );

        // if (callbackUrl) {
        //   const callbackUrlPathname = new URL(callbackUrl).pathname;
        //   if (pathname !== callbackUrlPathname) {
        //     window.location.replace(`${callbackUrl}`);
        //   } else {
        //     window.location.replace("/dashboard");
        //   }
        // }

      } else {
        console.log(response);
        console.log("Error!");
      }
    }, 1000);

  };

  return (
    <>
      <Transition
        mounted={progress < 2}
        entryTransition={"fade"}
        duration={500}
        exitDuration={300}
      >
        <Box className="relative">
          <ComponentOverlay visible={loading} />
          <form onSubmit={form.onSubmit((values) => handleFormSubmit1(values))}>
            <TextInput
              size="xl"
              autoFocus
              icon={<LiaEnvelopeSolid size={23} className="text-accent" />}
              mt="sm"
              placeholder="Email Address"
              {...form.getInputProps("email")}
              className="active:outline-accent"
            />
            <div className="flex justify-start items-center">
              <button
                className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in"
                type="submit"
              >
                Continue with email
              </button>
            </div>
            <p className="mt-5 text-[15px] lg:mt-7">
              You can also{" "}
              <Link href={"/signup"}>
                <span className="underline">set up an account</span>
              </Link>
            </p>
          </form>
          <>
            <div className="mt-[30px] flex flex-col xs:flex-wrap xs:justify-center xs:flex-row gap-y-3 xs:gap-x-5 sm:justify-start">
              <button
                onClick={handleGoogleSignIn}
                className="w-full xs:w-fit xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[30px] sm:py-[15px]"
              >
                <FcGoogle size={18} className="md:transform md:scale-[1.2]" />
                <p className="text-[12px] text-textBody sm:text-[13px]">
                  Continue with Google
                </p>
              </button>

              <button className="w-full px-[10px] xs:w-fit xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[30px] sm:py-[15px]">
                <BiLogoMicrosoft
                  size={18}
                  className="md:transform md:scale-[1.2]"
                />
                <p className="text-[12px] text-textBody sm:text-[13px]">
                  Continue with Microsoft
                </p>
              </button>
            </div>
            <p className="mt-[30px] text-textBody text-[14px] sm:mt-[50px] lg:text-[20px]">
              By clicking “Continue with Email” above, you acknowledge that you
              have read and understood, and agree to{" "}
              <span className="underline">AFAnotes Terms & Conditions</span> and
              Privacy Policy.
            </p>
          </>
        </Box>

        {/* <button
          onClick={test}
          className="w-full xs:w-fit xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[30px] sm:py-[15px]"
        >
          <FcGoogle size={18} className="md:transform md:scale-[1.2]" />
          <p className="text-[12px] text-textBody sm:text-[13px]">Test Api</p>
        </button> */}
      </Transition>

      {/* STEP 2 */}
      <Transition
        mounted={progress === 2}
        entryTransition={"slide-right"}
        duration={300}
        exitDuration={300}
      >
        <form
          className="relative"
          onSubmit={stepTwo.onSubmit((values) => handleFormSubmit2(values))}
        >
          <ComponentOverlay visible={loading} />

          <div className="w-full">
            <h4 className="text-[23px] font-[700] mt-5 md:text-[37px] lg:text-[43px]">
              Check your email for a code
            </h4>
            <p className="text-[16px] mt-3 md:text-[24px] lg:text-[26px] lg:w-full">
              We’ve sent a 6-digit code to {userData?.email}. The code expires
              shortly, so please enter it soon.
            </p>
          </div>

          <div className="h-[250px] flex justify-center sm:items-center flex-col sm:w-full">
            <Group position="center">
              <PinInput
                type={"number"}
                length={6}
                size="lg"
                oneTimeCode
                aria-label="One time code"
                spacing={"xs"}
                className=""
                {...stepTwo.getInputProps("otpCode")}
              />
            </Group>
            <div className="flex justify-start items-center w-full">
              <button
                className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in sm:w-full"
                type="submit"
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </Transition>
    </>
  );
}

export default Login;

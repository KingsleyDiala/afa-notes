"use client";
// Hooks
import { hasLength, useForm } from "@mantine/form";
import { useState } from "react";
import { useRedux } from "@/helpers/hooks";
import { useRouter } from "next/navigation";

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { IoCopy } from "react-icons/io5";
import { BiCheck } from "react-icons/bi";
import { AiOutlineUser } from "react-icons/ai";
import { BsGlobe } from "react-icons/bs";
import { PiBuildings } from "react-icons/pi";
import Link from "next/link";

// Helper
import { ApiCore, setAuthorization } from "@/helpers/api/apiCore";
import { setProgress } from "@/redux/progress/progressReducer";
import { setLoading } from "@/redux/loading/LoadingReducer";
import { setError } from "@/redux/Notification/NotificationReducer";
import { signIn } from "next-auth/react";

// Components
import {
  PinInput,
  Group,
  MultiSelect,
  TextInput,
  CopyButton,
} from "@mantine/core";
import { ComponentOverlay } from "../overlays";
import Transition from "@/components/Dashboard/animations/Transition";
import { toast } from "sonner";

// Types

// Instantiate ApiCore
const api = new ApiCore();

function Signup() {
  const router = useRouter();
  // State Values
  const [user, setUser] = useState<any>({});
  const { dispatch, selector } = useRedux();
  const [data, setData] = useState([{ value: "", label: "" }]);
  const progress: number = selector(
    (state) => state.App.SignUpProgress.progress
  );
  // @ts-ignore
  const loading: boolean = selector((state) => state.App.LoadingState.loading);

  // Use form hook for form validation
  const stepOne = useForm({
    initialValues: { email: "", fullname: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      fullname: (value) => {
        const names = value.split(" ");
        const validNames = names.every((name) => name.length >= 2);
        return validNames && names.length > 1
          ? null
          : "Both names must have at least 2 letters";
      },
    },
  });

  const stepTwo = useForm({
    initialValues: { otpCode: "", accessToken: user?.accessToken },
    // functions will be used to validate values at corresponding key
    validate: {
      otpCode: hasLength(6, "Must have 6 digits"),
    },
  });

  const stepThree = useForm({
    initialValues: { businessName: "", businessDomain: "" },
    // functions will be used to validate values at corresponding key
    validate: {
      businessName: (value) =>
        value.length < 2 ? "Input must have at least 2 letters" : null,
    },
  });

  const stepFour = useForm({
    initialValues: { emails: "" },
    // functions will be used to validate values at corresponding key
    validate: {
      emails: (value) => {
        if (value) /^\S+@\S+$/.test(value) ? null : "Invalid Email!";
        return null;
      },
    },
  });

  // Handle submit actions for Step 1 of the registration process
  const handleSubmitStepOne = (values: any) => {
    // Dispatch loading state to indicate that a request is in progress
    dispatch(setLoading(true));

    // Set a timeout to simulate network delay (e.g., 500 milliseconds)
    const timeout = setTimeout(async () => {
      try {
        const url: string = "/auth/register/client";
        // Make an API request to create a new user
        const response: any = await api.create(url, values);

        // Handle success response
        if (response?.status === 200) {
          // Update user information with the response data and form values
          setUser({ ...response.data, ...values });
          setAuthorization(response.data.accessToken);
          // Dispatch an action to update the registration progress to the next step
          dispatch(setProgress(progress + 1));
        } else if (
          response ===
          "409: The request could not be completed due to a conflict with existing data."
        ) {
          // Handle conflict error: User already exists
          stepOne.setFieldError("email", "User already exists!");
        } else {
          // Handle other error cases
          dispatch(
            setError({
              notify: true,
              message: "Something went wrong. Contact support.",
              title: "400 Bad Request",
            })
          );
          console.log(response);
        }

        // Mark loading as complete
        dispatch(setLoading(false));
      } catch (error: any) {
        // Handle AxiosError (failed request)
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          console.log(error.response);

          if (status === 409) {
            // Handle conflict error: User already exists
            stepOne.setFieldError("email", "User already exists!");
          } else if (status === 400) {
            console.log(data.error); // Log the specific error message
            // Handle other error cases as needed
          } else {
            console.log(error); // Log unexpected errors
          }
        } else {
          console.log(error); // Log other errors (e.g., network issues)
        }

        // Mark loading as complete
        dispatch(setLoading(false));
      }
    }, 500);

    // Return a cleanup function to clear the timeout
    return () => clearTimeout(timeout);
  };

  // Handle submit actions Step 2
  const handleSubmitStepTwo = (values: any) => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        const url = "/auth/verify-otp";

        const isOtpVerify = await api.create(url, { ...values });

        if (isOtpVerify.status === 200) {
          const refreshToken = isOtpVerify.data.refreshToken;

          // Save new data to user object
          setUser((prev: any) => ({ ...prev, refreshToken }));

          // Sign user in with user object
          const response: any = await signIn("credentials", {
            redirect: false,
            token: user.token || user.accessToken,
            name: user.fullname,
            email: user.email,
            refreshToken: refreshToken,
          });

          // Set Authorization
          setAuthorization(refreshToken);

          // Handle success response
          if (response.status === 200) {
            dispatch(setProgress(progress + 1));
          } else {
            toast.error("Invalid code! Check email.");
            stepTwo.setFieldError("otpCode", `Invalid code! Check email.`);
            console.log(response);
          }
        }

        dispatch(setLoading(false));
      } catch (error: any) {
        // Handle AxiosError (failed request)
        stepTwo.setFieldError("otpCode", `Invalid code! Check email.`);
        console.log(error); // Log other errors (e.g., network issues)
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // Handle submit step 3
  const handleSubmitStepThree = async (values: any) => {
    const newValues = { ...values, token: user.token };
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        const url: string = `/auth/register/update-company-details`;
        const response = await api.update(url, newValues);

        // Handle success response
        if (response.status === 200) {
          dispatch(setProgress(progress + 1));
        } else {
          // Handle other success cases or unexpected responses
          console.log(response);
        }
        dispatch(setLoading(false));
      } catch (error: any) {
        // Handle AxiosError (failed request)
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          if (status === 409) {
            stepOne.setFieldError("email", "User already exists!");
          } else if (status === 400) {
            console.log(data.error); // Log the specific error message
            // Handle other error cases as needed
          } else {
            console.log(error); // Log unexpected errors
          }
        } else {
          console.log(error); // Log other errors (e.g., network issues)
        }
        dispatch(setLoading(false));
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // Handle submit actions Step 1
  const handleSubmitStepFour = async (value: any) => {
    const values = { ...value, token: user.token };
    dispatch(setLoading(true));
    toast.loading("Redirecting you...");
    const timeout = setTimeout(async () => {
      try {
        if (value.emails) {
          const url: string = "/auth/register/client/collaborator/";
          const response = await api.create(url, values);

          // Handle success response
          if (response.status === 200) {
            router.push("/dashboard");
            dispatch(setLoading(false));
          } else {
            // Handle other success cases or unexpected responses
            console.log(response);
          }
        } else router.push("/dashboard");
      } catch (error: any) {
        // Handle AxiosError (failed request)
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          if (status === 409) {
            stepOne.setFieldError("email", "User already exists!");
          } else if (status === 400) {
            console.log(data.error); // Log the specific error message
            // Handle other error cases as needed
          } else {
            console.log(error); // Log unexpected errors
          }
        } else {
          console.log(error); // Log other errors (e.g., network issues)
        }
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // Handle resend otp
  const handleResendOtp  = async () => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        // Get refreshToken
        const resendOtp = await api.create("auth/resend-otp", {});

        if (resendOtp.status === 200) {
          toast.success("Otp sent! Check email.");
        } else {
          toast.error("Something went wrong");
        }
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        toast.error("Something went wrong");
        console.error("Error resending otp:", error);
        // Handle the error as needed, e.g., display an error message to the user.
      }
    }, 500);

    return () => clearTimeout(timeout);
  }

  return (
    <>
      <Transition
        mounted={progress === 1}
        entryTransition={"fade"}
        duration={500}
        exitDuration={300}
      >
        <form
          className="relative"
          onSubmit={stepOne.onSubmit((values) => handleSubmitStepOne(values))}
        >
          <ComponentOverlay visible={loading} />
          <div className="min-h-[250px] flex justify-center flex-col">
            <TextInput
              icon={<AiOutlineUser size={23} className="text-accent" />}
              size="xl"
              placeholder="Full name"
              withAsterisk
              {...stepOne.getInputProps("fullname")}
              mb={"xl"}
            />
            <TextInput
              size="xl"
              icon={<LiaEnvelopeSolid size={23} className="text-accent" />}
              placeholder="Email"
              {...stepOne.getInputProps("email")}
            />

            <div className="flex justify-start items-center">
              <button
                className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in"
                type="submit"
              >
                Continue with email
              </button>
            </div>
            <p className="mt-[20px] text-textBody text-[14px] sm:mt-[20px] lg:text-[17px]">
              Already have an account?{" "}
              <span className="underline hover:text-accent">
                <Link href={"/login"}>Sign in</Link>
              </span>
            </p>
            <p className="mt-[30px] text-textBody text-[14px] sm:mt-[50px] lg:text-[20px]">
              By clicking “Continue with Email” above, you acknowledge that you
              have read and understood, and agree to{" "}
              <span className="underline">
                <a
                  href="/privacy-policy"
                  className="text-textBody hover:underline hover:text-accent transition-all duration-100 ease-in"
                >
                  AFAnotes Terms & Conditions
                </a>
              </span>{" "}
              and Privacy Policy.
            </p>
          </div>
        </form>
      </Transition>

      <Transition
        mounted={progress === 2}
        entryTransition={"slide-right"}
        duration={300}
        exitDuration={300}
      >
        <form
          className="relative"
          onSubmit={stepTwo.onSubmit((values) => handleSubmitStepTwo(values))}
        >
          <ComponentOverlay visible={loading} />
          {/* STEP TWO */}

          <div className="w-full">
            <h4 className="text-[23px] font-[700] mt-5 md:text-[37px] lg:text-[43px]">
              Check your email for a code
            </h4>
            <p className="text-[16px] mt-3 md:text-[24px] lg:text-[26px] lg:w-full">
              We’ve sent a 6-digit code to {user.email}. The code expires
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
            <div className="flex justify-start items-center w-full sm:flex-col gap-x-20">
              <button
                  className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] transition-all duration-[.2s] ease-in sm:w-full"
                  type="submit"
              >
                Next
              </button>

              <div
                  className="border-[2px] cursor-pointer w-full px-[30px] py-[12px] rounded-md border-accent text-accent text-[16px] mt-[15px] transition-all duration-[.2s] ease-in sm:w-full flex justify-center items-center"
                  onClick={() => handleResendOtp()}
              >
                Resend Otp
              </div>
            </div>
          </div>
        </form>
      </Transition>

      <Transition
        mounted={progress === 3}
        entryTransition={"slide-right"}
        duration={300}
        exitDuration={300}
      >
        <form
          className="relative"
          onSubmit={stepThree.onSubmit((values) =>
            handleSubmitStepThree(values)
          )}
        >
          <ComponentOverlay visible={loading} />
          {/* STEP TWO */}

          <div className="h-[250px] flex justify-center flex-col sm:w-full">
            <TextInput
              size="xl"
              rightSection={<p className="text-[rgba(0,0,0,.3)]">50</p>}
              icon={<PiBuildings size={23} className="text-accent" />}
              placeholder="Company Name"
              {...stepThree.getInputProps("businessName")}
              className="sm:w-[470px] md:w-[600px]"
            />
            <TextInput
              icon={<BsGlobe size={23} className="text-accent" />}
              size="xl"
              placeholder="Your website"
              mb={"xl"}
              {...stepThree.getInputProps("businessDomain")}
            />
            <div className="flex justify-start items-center w-full sm:flex-col gap-x-4">
              <button
                className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px transition-all duration-[.2s] ease-in sm:w-full"
                type="submit"
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </Transition>

      <Transition
        mounted={progress === 4}
        entryTransition={"slide-right"}
        duration={300}
        exitDuration={300}
      >
        <form
          className="relative"
          onSubmit={stepFour.onSubmit((values) => handleSubmitStepFour(values))}
        >
          <ComponentOverlay visible={loading} />
          {/* STEP THREE */}
          <div className="min-h-[150px] flex justify-center flex-col">
            <MultiSelect
              size="xl"
              data={data}
              placeholder="david@afanotes.com; mike@afanotes.com;"
              searchable
              creatable
              getCreateLabel={(query) => `+ Add ${query}`}
              onCreate={(query) => {
                const item = { value: query, label: query };
                setData((current) => [...current, item]);
                return item;
              }}
              {...stepFour.getInputProps("emails")}
              className="sm:w-[470px] md:w-[600px]"
            />

            <div className="flex justify-start items-center gap-x-3 gap-y-3 flex-col mt-[30px] sm:flex-row">
              <button
                className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent  md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in"
                type="submit"
              >
                Finish
              </button>

              {/*<CopyButton value="https://afanotes.com">*/}
              {/*  {({ copied, copy }) => (*/}
              {/*    <button*/}
              {/*      onClick={copy}*/}
              {/*      className={`border-[2px] w-full px-[30px] py-[15px] rounded-md border-[rgba(0,0,0,.5)] text-[16px] bg-primary  md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in flex items-center justify-center gap-x-2`}*/}
              {/*    >*/}
              {/*      {copied ? <BiCheck size={25} /> : <IoCopy size={25} />}*/}
              {/*      <p>{copied ? "Link copied" : "Copy Invite link"}</p>*/}
              {/*    </button>*/}
              {/*  )}*/}
              {/*</CopyButton>*/}
            </div>
          </div>
        </form>
      </Transition>
    </>
  );
}

export default Signup;

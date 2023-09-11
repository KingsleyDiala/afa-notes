'use client'
// Hooks
import { hasLength, useForm } from "@mantine/form";
import { useState } from "react";
import { useRedux } from "@/helpers/hooks";


// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { IoCopy } from "react-icons/io5";
import { BiCheck } from "react-icons/bi";
import { AiOutlineUser } from "react-icons/ai";
import { BsGlobe } from 'react-icons/bs';
import { PiBuildings } from 'react-icons/pi';
import Link from "next/link";

// Helper
import { ApiCore } from "@/api/helpers/apiCore";
import { setProgress } from "@/redux/progress/progressReducer";
import { setLoading } from "@/redux/loading/LoadingReducer";
import { setError } from "@/redux/Notification/NotificationReducer";

// Components
import {
  PinInput,
  Group,
  Transition,
  MultiSelect,
  TextInput,
  CopyButton,
} from "@mantine/core";
import { ComponentOverlay } from "../overlays";

// Types


// Instantiate ApiCore
const api = new ApiCore();

function Signup() {

  // State Values
  const [user, setUser] = useState<any>({});
  const { dispatch, selector } = useRedux();
  const [data, setData] = useState([{ value: "", label: "" }]);
  const progress: number = selector(
    (state) => state.App.SignUpProgress.progress
  );
  const loading: boolean = selector((state) => state.App.LoadingState.loading);

  // Use form hook for form validation
  const stepOne = useForm({
    initialValues: { email: "", name: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      name: (value) => {
        const names = value.split(" ");
        const validNames = names.every((name) => name.length >= 2);
        return validNames && names.length > 1 ? null : "Both names must have at least 2 letters";
      },
    },
  });

  const stepTwo = useForm({
    initialValues: { otpCode: "", token: user?.token },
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
      emails: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email",
    },
  });

  // Handle submit actions Step 1
  const handleSubmitStepOne = (values: any) => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        const url: string = "/auth/register/client";
        const response:any = await api.create(url, values);

        // Handle success response
        if (response?.status === 200) {
          setUser({...response.data});
          dispatch(setProgress(progress + 1));
          console.log(user);
          console.log(response);
        } else if (response?.response?.status === 409) {
          stepOne.setFieldError("email", "User already exists!");
        } else {
          dispatch(
            setError({
              notify: true,
              message: "Something went wrong. Contact support.",
              title: '400 Bad Request',
            })
          );
          console.log(response);
        }
        dispatch(setLoading(false));
      }
      catch (error: any) {
        // Handle AxiosError (failed request)
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          console.log(error.response);
          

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
  const handleSubmitStepTwo = (values: any) => {
    
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        const body = {...values, token: user.token}
        const url: string = "/auth/account/otp/verify";
        const response: any = await api.create(url, body);

        // Handle success response
        if (response.status === 200) {
          setUser((prev: any) => ({ ...prev, ...response.data }));
          dispatch(setProgress(progress + 1));
          console.log(user);
        } else if(response?.response?.status === 422) {
          // Handle invalid otp code
          stepTwo.setFieldError('otpCode', 'Invalid Code!')
          console.log(response);
        }
        dispatch(setLoading(false));
      }
      catch (error: any) {
        // Handle AxiosError (failed request)
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          if (status === 409) {
            stepTwo.setFieldError("otpCode", "Invalid Code!");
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

  // Handle submit step 3
  const handleSubmitStepThree = async (values: any) => {
    const newValues = {...values, token: user.token}
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        console.log(newValues);
        const url: string = `/auth/register/client`;
        const response = await api.update(url, newValues);

        // Handle success response
        if (response.status === 200) {
          setUser((prev: any) => ({ ...prev, ...response.data }));
          dispatch(setProgress(progress + 1));
          console.log(user);
        } else {
          // Handle other success cases or unexpected responses
          console.log(response);
        }
        dispatch(setLoading(false));
      }
      catch (error: any) {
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
    const values = {...value, token: user.token}
    dispatch(setLoading(true));

    const timeout = setTimeout(async () => {
      try {
        
        const url: string = "/auth/register/client/collaborator/";
        const response = await api.create(url, values);

        // Handle success response
        if (response.status === 200) {
          setUser((prev: any) => ({ ...prev, ...response.data }));
          dispatch(setLoading(false));
          window.location.href = '/dashboard';
        } else {
          // Handle other success cases or unexpected responses
          console.log(response);
        }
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

  return (
    <>
      <form
        className="relative"
        onSubmit={stepOne.onSubmit((values) => handleSubmitStepOne(values))}
      >
        <ComponentOverlay visible={loading} />
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 0}
          transition={"fade"}
          duration={1000}
          exitDuration={100}
        >
          {(styles) => (
            <div style={styles}>
              <div className="min-h-[250px] flex justify-center flex-col">
                <TextInput
                  icon={<AiOutlineUser size={23} className="text-accent" />}
                  size="xl"
                  placeholder="Full name"
                  withAsterisk
                  {...stepOne.getInputProps("name")}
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
                    <Link href={'/login'}>Sign in</Link>
                  </span>
                </p>
                <p className="mt-[30px] text-textBody text-[14px] sm:mt-[30px] lg:text-[20px]">
                  By clicking “Continue with Email” above, you acknowledge that
                  you have read and understood, and agree to{" "}
                  <span className="underline">AFAnotes Terms & Conditions</span>{" "}
                  and Privacy Policy.
                </p>
              </div>
            </div>
          )}
        </Transition>
      </form>

      <form
        className="relative"
        onSubmit={stepTwo.onSubmit((values) => handleSubmitStepTwo(values))}
      >
        <ComponentOverlay visible={loading} />
        {/* STEP ONE */}
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 1}
          transition={"fade"}
          duration={1000}
          exitDuration={10}
        >
          {(styles) => (
            <div style={styles}>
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
            </div>
          )}
        </Transition>
      </form>

      <form
        className="relative"
        onSubmit={stepThree.onSubmit((values) => handleSubmitStepThree(values))}
      >
        <ComponentOverlay visible={loading} />
        {/* STEP TWO */}
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 2}
          transition={"fade"}
          duration={1000}
          exitDuration={10}
        >
          {(styles) => (
            <div style={styles}>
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
                <div className="flex justify-start items-center">
                  <button
                    className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in sm:w-full"
                    type="submit"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </Transition>
      </form>

      <form
        className="relative"
        onSubmit={stepFour.onSubmit((values) => handleSubmitStepFour(values))}
      >
        <ComponentOverlay visible={loading} />
        {/* STEP THREE */}
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 3}
          transition={"fade"}
          duration={1000}
          exitDuration={100}
        >
          {(styles) => (
            <div style={styles}>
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

                  <CopyButton value="https://afanotes.com">
                    {({ copied, copy }) => (
                      <button
                        onClick={copy}
                        className={`border-[2px] w-full px-[30px] py-[15px] rounded-md border-[rgba(0,0,0,.5)] text-[16px] bg-primary  md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in flex items-center justify-center gap-x-2`}
                      >
                        {copied ? <BiCheck size={25} /> : <IoCopy size={25} />}
                        <p>{copied ? "Link copied" : "Copy Invite link"}</p>
                      </button>
                    )}
                  </CopyButton>
                </div>
              </div>
            </div>
          )}
        </Transition>
      </form>
    </>
  );
}

export default Signup;
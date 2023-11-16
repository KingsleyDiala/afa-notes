"use client";
// Auth
import { signIn } from "next-auth/react";

// Hooks
import { hasLength, useForm } from "@mantine/form";
import { useRedux } from "@/helpers/hooks";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";

// Components
import Link from "next/link";
import { ComponentOverlay } from "../overlays";
import { TextInput, Box, PinInput, Group } from "@mantine/core";
import Transition from "@/components/Dashboard/animations/Transition";
import { ScrollArea } from "@mantine/core";
import { Workspace } from "../cards";
import { toast } from "sonner";

// Icons
import { FcGoogle } from "react-icons/fc";
import { BiLogoMicrosoft } from "react-icons/bi";

// Helpers
import { setLoading } from "@/redux/loading/LoadingReducer";
import { ApiCore, setAuthorization } from "@/helpers/api/apiCore";
import { useState,useEffect } from "react";

// Types
import { LoggedInUserType } from "@/types";


function Login() {
  const router = useRouter();

  const api = new ApiCore();
  const [progress, setProgress] = useState<number>(1);
  const [userData, setUserData] = useState<any>({});
  const { data: session, update } = useSession();
  // Show all workspaces. I.e workspaces > 4
  const [showAllWorkspaces, setShowAllWorkspaces] = useState<boolean>(false);
  const [workspacesToShow, setWorkspacesToShow] = useState<any[]>([]);

  const form = useForm({
    initialValues: { email: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const stepTwo = useForm({
    initialValues: { otpCode: "", token: userData?.accessToken },
    // functions will be used to validate values at corresponding key
    validate: {
      otpCode: hasLength(6, "Must have 6 digits"),
    },
  });

  const { dispatch, selector } = useRedux();
  // @ts-ignore
  const loading: boolean = selector((state) => state.App.LoadingState.loading);

  // Handle first form submission then saves email address form step 2
  const handleSubmitStepOne = (values: any) => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        const response: any = await api.create("/auth/login", values);
        // console.log(`response: ${response}`)

        setUserData((prev: any) => ({ ...prev, email: values.email }));

        // if response is 200 store the response to user state and move to step 2
        if (response?.status === 200) {
          // store the Token
          setUserData((prev: any) => ({ ...prev, ...response.data.data }));
          // Update access token Client side
          update({
            ...session,
            user: { ...session?.user, accessToken: response.data.token },
          });
          setAuthorization(response.data.accessToken);
          setProgress((progress) => progress + 1);
        }else{
          form.setFieldError(
              "email",
              `${response}`
          );
        }
        dispatch(setLoading(false));
      } catch (error) {
        toast.error("Something went wrong");
        dispatch(setLoading(false));
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // Handle second form submission then sends email from step one
  // to server with given otp code from step two.
  const handleSubmitStepTwo = async (values: any) => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        // Verify OTP
        const response: any = await api.create("/auth/validate-otp", {
          accessToken: userData?.accessToken,
          otpCode: values.otpCode,
        });

        // Check OTP valid
        if (response.status === 200) {
          console.log(`Server: ${response.data.data}`)
          // setWorkspacesToShow(response.data.data.splice(0, 4));
          setWorkspacesToShow(response.data.data);
          setUserData((prev: any) => ({
            ...prev,
            workspace: response.data
          }));
          // Move to next section
          setProgress((progress) => progress + 1);
        } // Return error message if code invalid
        else {
          toast.error(response);
          stepTwo.setFieldError("otpCode", `${response}`);
        }
        dispatch(setLoading(false));
      } catch (error) {
        toast.error("Something went wrong");
        dispatch(setLoading(false));
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  const handleSubmitWorkspace = (workspace: LoggedInUserType) => {
    dispatch(setLoading(true));
    toast.loading("Redirecting to dashboard...");
    const timeout = setTimeout(async () => {
      try {
        // Get refreshToken
        const getRefreshToken = await api.create("auth/login/final-verify", {
          userId: workspace.personalInfo?.userId,
          companyId: workspace.personalInfo?.companyId,
        });
        const refreshToken: string = getRefreshToken.data.refreshToken;

        // Log user in with the info
        await signIn("credentials", {
          redirect: true,
          id: getRefreshToken.data.data.personalInfo?.userId,
          name: getRefreshToken.data.data.personalInfo?.fullname,
          email: getRefreshToken.data.data.personalInfo?.email,
          image: getRefreshToken.data.data.personalInfo?.image.imageURL,
          token: userData.token,
          refreshToken: refreshToken,
        });

        // // Sign user in with user object
        // const isSuccess: any = await signIn("credentials", {
        //   redirect: false,
        //   token: user.token || user.accessToken,
        //   name: user.fullname,
        //   email: user.email,
        //   refreshToken: refreshToken,
        // });

        router.push("/dashboard");
        dispatch(setLoading(false));

      } catch (error) {
        toast.error("Something went wrong");
        dispatch(setLoading(false));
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
        const response: any = await api.create("auth/resend-otp", {});

        if (response.status === 200) {
          toast.success(response?.data?.message);
        } else {
          toast.error("Something went wrong");
        }
        dispatch(setLoading(false));
      } catch (error) {
        toast.error("Something went wrong");
        dispatch(setLoading(false));
      }
    }, 500);

    return () => clearTimeout(timeout);
  }

  // HANDLE GOOGLE SIGN IN
  const handleGoogleSignIn = () => {
    dispatch(setLoading(true));

    const timeout: any = setTimeout(async () => {
      const response: any = await signIn("google", { redirect: false });
    }, 500);

    return () => clearTimeout(timeout);
  };

  // HANDLE SHOW ALL WORKSPACE
  const toggleAllWorkspace = () => {
    console.log(`Data: ${JSON.stringify(userData)}`)
    setShowAllWorkspaces(current => !current);
  };

  // Handle inactive user (Reloads page after 5 minutes of inactivity)
  const [lastActivity, setLastActivity] = useState(Date.now());

  // Set the inactivity threshold (in milliseconds)
  const inactivityThreshold = 300000; // 5 minutes

  const handleMouseMove = () => {
    // Update the last activity time whenever there's mouse movement
    setLastActivity(Date.now());
  };

  useEffect(() => {
    // Listen for mousemove events to track activity
    window.addEventListener("mousemove", handleMouseMove);

    // Set up a timer to periodically check for inactivity
    const inactivityTimer = setInterval(() => {
      const currentTime = Date.now();
      const timeSinceLastActivity = currentTime - lastActivity;

      if (timeSinceLastActivity >= inactivityThreshold) {
        // User is inactive, so refresh the page
        window.location.reload();
      }
    }, 60000); // Check for inactivity every 60 seconds

    // Clean up the event listener and timer when the component unmounts
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(inactivityTimer);
    };
  }, [lastActivity, inactivityThreshold]);

  return (
    <>
      <Transition
        mounted={progress === 1}
        entryTransition={"fade"}
        duration={500}
        exitDuration={300}
      >
        <Box className="relative ">
          <ComponentOverlay visible={loading} />
          <form
            onSubmit={form.onSubmit((values) => handleSubmitStepOne(values))}
          >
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
            <p className="mt-5 text-[15px] lg:mt-7 text-textBody">
              You can also{" "}
              <a
                  href="/signup"
                  className=" underline text-textBody hover:underline hover:text-accent transition-all duration-100 ease-in"
              >
                set up an account
              </a>
            </p>
          </form>
          <>
            <div className="mt-[30px] flex flex-col xs:flex-wrap xs:justify-center xs:flex-row gap-y-3 xs:gap-x-5 sm:justify-start">
              <button
                onClick={handleGoogleSignIn}
                className="w-full sm:w-fit xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[50px] sm:py-[15px]"
              >
                <FcGoogle size={18} className="md:transform md:scale-[1.2]" />
                <p className="text-[12px] text-textBody sm:text-[13px]">
                  Continue with Google
                </p>
              </button>
              {/* ==================== DEPREICATED THE MICROSOFT AUTHENTICATION FOR NOW =============== */}
              {/*<button className="w-full sm:w-fit px-[10px] xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[30px] sm:py-[15px]">*/}
              {/*  <BiLogoMicrosoft*/}
              {/*    size={18}*/}
              {/*    className="md:transform md:scale-[1.2]"*/}
              {/*  />*/}
              {/*  <p className="text-[12px] text-textBody sm:text-[13px]">*/}
              {/*    Continue with Microsoft*/}
              {/*  </p>*/}
              {/*</button>*/}
            </div>
            <p className="mt-[30px] text-textBody text-[14px] sm:mt-[50px] lg:text-[20px]">
              By clicking “Continue with Email” above, you acknowledge that you
              have read and understood, and agree to{" "}
              <span className="underline">
                <a
                  href="/privacy-policy"
                  className="text-textBody hover:underline hover:text-accent transition-all duration-100 ease-in"
                >
                  AFAnotes Terms & Conditions and Privacy Policy
                </a>
              </span>
              .
            </p>
          </>
        </Box>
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
          onSubmit={stepTwo.onSubmit((values) => handleSubmitStepTwo(values))}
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

          <div className="h-[250px] flex justify-center sm:items-center flex-col sm:w-full mt-3 sm:mt-5">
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
            <div className="flex justify-start items-center w-full sm:flex-col gap-x-4">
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
        duration={500}
        exitDuration={300}
      >

        <Box className="relative ">
          <ComponentOverlay visible={loading} />
          <form
            className="flex flex-col gap-y-3 xs:gap-y-4 w-full"
          >
            <h4 className="font-[600] mb-1">Choose your workspace</h4>
            <ScrollArea className="h-fit max-h-[400px] md:max-h-[500px] overflow-auto">
              <Box className="flex flex-col gap-y-3 xs:gap-y-4 w-full">
                {
                  workspacesToShow.slice(0, showAllWorkspaces ? undefined : 4).map((item, index) => (
                      <div key={index} onClick={() => handleSubmitWorkspace(item)}>
                        <Workspace workspace={item} />
                      </div>
                  ))
                }
              </Box>
            </ScrollArea>
            <div>
              {workspacesToShow.length > 4 && (
                  <div onClick={toggleAllWorkspace} className="flex gap-x-3 cursor-pointer xs:gap-y-4 items-center">
                    <p className="text-textBody text-[14px]">
                      {showAllWorkspaces ? "Show less" : "Show 4 more workspaces"}
                    </p>
                    {showAllWorkspaces ? (
                        <IoIosArrowUp className="text-textBody" size={16} />
                    ) : (
                        <IoIosArrowDown className="text-textBody" size={16} />
                    )}
                  </div>
              )}
            </div>
          </form>
        </Box>
      </Transition>
    </>
  );
}

export default Login;

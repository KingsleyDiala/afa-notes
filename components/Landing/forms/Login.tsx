"use client";
// Auth
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "next/navigation";

// Hooks
import { hasLength, useForm } from "@mantine/form";
import { useRedux } from "@/helpers/hooks";
import { useSession } from "next-auth/react";

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { IoIosArrowDown } from "react-icons/io";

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
  const api = new ApiCore();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState<number>(1);
  const [userData, setUserData] = useState<any>({});
  const { data: session, update } = useSession();
  // Show all workspaces. I.e workspaces > 4
  const [showAllWorkspace, setShowAllWorkspaces] = useState<boolean>(false);
  const [workspacesToShow, setWorkspacesToShow] = useState<any[]>([]);
  const router = useRouter();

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

  const callbackUrl: string | undefined | null =
    searchParams.get("callbackUrl");
  const pathname = usePathname();
  const { dispatch, selector } = useRedux();
  const loading: boolean = selector((state) => state.App.LoadingState.loading);

  // Handle first form submission then saves email address form step 2
  const handleSubmitStepOne = (values: any) => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        const response: any = await api.create("/auth/login", values);

        setUserData((prev: any) => ({ ...prev, email: values.email }));

        // if response is 200 store the response to user state and move to step 2
        if (response?.status === 200) {
          // store the Token
          setUserData((prev: any) => ({ ...prev, ...response.data }));
          // Update access token Client side
          update({
            ...session,
            user: { ...session?.user, accessToken: response.data.token },
          });
          setAuthorization(response.data.accessToken);
          setProgress((progress) => progress + 1);
        }
        // if error 500 then email needs verification
        // Move to step 2
        else if (response?.response?.status === 500) {
          form.setFieldError(
            "email",
            `Account hasn't yet been verified! Check email.`
          );
        }
        // If error 400, user not found
        else if (
          response?.response?.status === 401 ||
          response === "401: Invalid credentials / unauthorized"
        ) {
          form.setFieldError("email", `No user with that email found!`);
        }

        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error during sign-in:", error);
        // Handle the error as needed, e.g., display an error message to the user.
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
        const verifyOtp: any = await api.create("/auth/validate-otp", {
          accessToken: userData?.accessToken,
          otpCode: values.otpCode,
        });

        // Check OTP valid
        if (verifyOtp.status === 200) {
          setWorkspacesToShow(verifyOtp.data.data.splice(0, 4));
          setUserData((prev: any) => ({
            ...prev,
            workspace: verifyOtp.data.data,
          }));
          // Move to next section
          setProgress((progress) => progress + 1);
        } // Return error message if code invalid
        else {
          stepTwo.setFieldError("otpCode", `Invalid code! Check email.`);
        }
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error during sign-in:", error);
        // Handle the error as needed, e.g., display an error message to the user.
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // Handle second form submission then the user wasn't the otp code to be resent // to server with given otp code from step two.
  const handleResentStepTwo = async () => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        // Verify OTP
        const verifyOtp: any = await api.create("/auth/resend-otp", {
          accessToken: userData?.accessToken});

        // Check OTP valid
        if (verifyOtp.status === 200) {
          toast.success(verifyOtp.data.message);
        } // Return error message if code invalid
        else {
          toast.success(verifyOtp.data.message);
        }
        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error during sign-in:", error);
        // Handle the error as needed, e.g., display an error message to the user.
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  const handleSubmitWorkspace = (workspace: LoggedInUserType) => {
    dispatch(setLoading(true));
    const timeout = setTimeout(async () => {
      try {
        // Get refreshToken
        const getRefreshToken = await api.create("auth/login/final-verify", {
          userId: workspace.personalInfo?.userId,
          companyId: workspace.personalInfo?.companyId,
        });
        const refreshToken: string = getRefreshToken.data.refreshToken;

        // Log user in with the info
        const logUserIn = await signIn("credentials", {
          redirect: false,
          id: getRefreshToken.data.data.personalInfo?.userId,
          name: getRefreshToken.data.data.personalInfo?.fullname,
          email: getRefreshToken.data.data.personalInfo?.email,
          image: getRefreshToken.data.data.personalInfo?.image.imageURL,
          token: userData.token,
          refreshToken: refreshToken,
        });

        if (logUserIn?.status === 200) {
          router.push("/dashboard");
        }

        dispatch(setLoading(false));
      } catch (error) {
        dispatch(setLoading(false));
        console.error("Error during sign-in:", error);
        // Handle the error as needed, e.g., display an error message to the user.
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // HANDLE GOOGLE SIGN IN
  const handleGoogleSignIn = () => {
    dispatch(setLoading(true));

    const timeout: any = setTimeout(async () => {
      const response: any = await signIn("google", { redirect: false });

      console.log(response);
    }, 500);

    return () => clearTimeout(timeout);
  };

  // HANDLE SHOW ALL WORKSPACE
  const toggleAllWorkspace = () => {
    setShowAllWorkspaces(true);
    // Show all workspaces
    setWorkspacesToShow(userData.workspace);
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
              <span className="underline hover:text-accent">
                <Link href={"/signup"}>set up an account</Link>
              </span>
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
                <a href="/privacy-policy" className="text-textBody hover:underline hover:text-accent transition-all duration-100 ease-in">
                 AFAnotes Terms & Conditions and Privacy Policy
                </a>
                </span>.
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
              <div className="flex justify-between items-center w-full mt-[30px]">
                <button
                    className="flex-1 border-[2px] px-[15px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent hover:bg-primary hover:text-accent transition-all duration-[.2s] ease-in mr-[10px]"
                    type="button"
                    onClick={() => handleResentStepTwo()}
                >
                  Resend OTP Code
                </button>
                <button
                    className="flex-1 border-[2px] px-[15px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in ml-[10px]"
                    type="submit">
                  Next
                </button>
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
            // onSubmit={form.onSubmit((values) => handleSubmitStepOne(values))}
          >
            <h4 className="font-[600] mb-1">Choose your workspace</h4>
            <ScrollArea className="h-fit max-h-[400px] md:max-h-[500px]">
              <Box className="flex flex-col gap-y-3 xs:gap-y-4 w-full">
                {workspacesToShow.map(
                  (item: LoggedInUserType, index: number) => (
                    <div
                      key={index}
                      onClick={() => handleSubmitWorkspace(item)}
                    >
                      <Workspace
                        workspace={item}
                      />
                    </div>
                  )
                )}
                {!showAllWorkspace ? (
                  <div>
                    {userData.workspace?.length > 4 && (
                      <div
                        onClick={toggleAllWorkspace}
                        className="flex gap-x-3 cursor-pointer xs:gap-y-4 items-center"
                      >
                        <p className="text-textBody text-[14px]">
                          Show 4 more workspaces
                        </p>
                        <IoIosArrowDown className="text-textBody" size={16} />
                      </div>
                    )}
                  </div>
                ) : null}
              </Box>
            </ScrollArea>
          </form>
        </Box>
      </Transition>
    </>
  );
}

export default Login;

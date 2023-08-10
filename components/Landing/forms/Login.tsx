// Auth
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation'
import { usePathname } from 'next/navigation';

// Hooks
import { useForm } from "@mantine/form";

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { TextInput, Box } from "@mantine/core";

// Components
import Link from "next/link";

// Icons
import { FcGoogle } from 'react-icons/fc';
import { BiLogoMicrosoft } from "react-icons/bi";

function Login() {
  const searchParams = useSearchParams();
  const form = useForm({
    initialValues: { email: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const callbackUrl: string | undefined | null = searchParams.get("callbackUrl");
  const pathname = usePathname();

  const handleLogin = async (values: any) => {
    try {
      const response = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: "welcome",
      });

      if (response?.error) {
        return form.setFieldError("email", "Invalid Credentials");
      }

      if (callbackUrl) {
        const callbackUrlPathname = new URL(callbackUrl).pathname;
        if (response?.ok && pathname !== callbackUrlPathname) {
          window.location.replace(`${callbackUrl}`);
        } else {
          window.location.replace("/dashboard");
        }
      } else {
        window.location.replace("/dashboard"); // Redirect to default location if callbackUrl is null
      }
    } catch (error) {
      console.error("Error during sign-in:", error);
      // Handle the error as needed, e.g., display an error message to the user.
    }
  };

  return (
    <Box>
      <form onSubmit={form.onSubmit((values) => handleLogin(values))}>
        <TextInput
          size="xl"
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
        <div className="mt-[30px] flex flex-col xs:flex-wrap xs:justify-center xs:flex-row gap-y-3 xs:gap-x-5 sm:justify-start">
          <Link href={"#"}>
            <button className="w-full xs:w-fit xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[30px] sm:py-[15px]">
              <FcGoogle size={18} className="md:transform md:scale-[1.2]" />
              <p className="text-[12px] text-textBody sm:text-[13px]">
                Continue with Google
              </p>
            </button>
          </Link>

          <Link href={"#"}>
            <button className="w-full px-[10px] xs:w-fit xs:px-[10px] py-[10px] border-[1px] border-[rgba(0,0,0,.3)] rounded-md flex items-center justify-center gap-x-2 sm:px-[30px] sm:py-[15px]">
              <BiLogoMicrosoft
                size={18}
                className="md:transform md:scale-[1.2]"
              />
              <p className="text-[12px] text-textBody sm:text-[13px]">
                Continue with Microsoft
              </p>
            </button>
          </Link>
        </div>
        <p className="mt-[30px] text-textBody text-[14px] sm:mt-[50px] lg:text-[20px]">
          By clicking “Continue with Email” above, you acknowledge that you have
          read and understood, and agree to{" "}
          <span className="underline">AFAnotes Terms & Conditions</span> and
          Privacy Policy.
        </p>
      </form>
    </Box>
  );
}

export default Login;

// Hooks
import { useForm } from "@mantine/form";
import { useState } from "react";

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { TextInput, Box } from "@mantine/core";

function Signup() {
  const [progress, setProgress] = useState()
  const form = useForm({
    initialValues: { email: "" },

    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  return (
    <Box>
      <form onSubmit={form.onSubmit(console.log)}>
        <TextInput
          size="xl"
          icon={<LiaEnvelopeSolid size={23} className="text-accent" />}
          mt="sm"
          placeholder="Email"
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
        <p className="mt-[30px] text-textBody text-[14px] sm:mt-[50px] lg:text-[20px]">
          By clicking “Continue with Email” above, you acknowledge that you have
          read and understood, and agree to <span className="underline">AFAnotes Terms & Conditions</span> and Privacy Policy.
        </p>
      </form>
    </Box>
  );
}

export default Signup;
'use client'
// Components
import { ComponentOverlay } from "@/components/Landing/overlays";
import { Group, TextInput, PasswordInput, Box } from "@mantine/core";

// Hooks
import { useState } from "react";
import {
  useForm,
  hasLength,
} from "@mantine/form";
import { useSession } from "next-auth/react";

export default function Profile() {
  const session = useSession();
  
  const [loading, setLoading] = useState<boolean>(false);
  const form = useForm({
    initialValues: {
      name: "",
      password: '',
      confirmPassword: '',
    },

    validate: {
      password: (password) => {
  const hasUpperCase = /[A-Z]/.test(password); // Check for at least one capital letter
  const hasNumber = /\d/.test(password); // Check for at least one number
  const isLengthValid = password.length >= 8; // Check for a minimum length of 8 characters

  return hasUpperCase && hasNumber && isLengthValid ? null : 'Password must be at least 8 characters with capital letter and one digit.';
},
      confirmPassword: (value, values) => value !== values.password ? 'Passwords did not match' : null,
      name: hasLength({ min: 2 }, "Name must be at least 2 characters long"),
    },
  });

  // Handle Submit
  const handleSubmit = () => {
    setLoading(true);
  };

  return (
    <Box
      className="relative sm:flex flex-wrap items-center gap-x-5 gap-y-5 sm:gap-y-10 lg:gap-x-10"
      component="form"
      onSubmit={form.onSubmit(handleSubmit)}
    >
      <ComponentOverlay visible={loading} />
      <TextInput
        label="Full name"
        placeholder="William Jones"
        {...form.getInputProps("name")}
        className="sm:min-w-[320px] rounded-lg lg:min-w-[400px]"
        size="lg"
        radius={"md"}
      />

      <PasswordInput
        mt="lg"
        label="Password"
        placeholder="Password"
        {...form.getInputProps("password")}
        className="sm:min-w-[320px] sm:mt-0 lg:min-w-[400px]"
        size="lg"
        radius={"md"}
      />

      <PasswordInput
        mt="lg"
        label="Confirm password"
        placeholder="Confirm password"
        {...form.getInputProps("confirmPassword")}
        className="sm:min-w-[320px] sm:mt-0 lg:min-w-[400px]"
        size="lg"
        radius={"md"}
      />

      <Group className="mt-10 sm:min-w-[100%] flex justify-center items-center sm:justify-start">
        <button
          type="submit"
          className={`border-[2px] border-solid border-accent bg-accent text-primary text-md  px-20 xs:px-6 py-2 xs:py-3 sm:py-3 sm:px-10 rounded-md shadow-s transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:px-20 lg:py-4 md:hover:bg-primary md:hover:text-accent`}
        >
          Submit
        </button>
      </Group>
    </Box>
  );
}

"use client";
import React, { useState } from "react";

// Components
import {
  useForm,
  isNotEmpty,
  isEmail,
  isInRange,
  hasLength,
  matches,
} from "@mantine/form";
import { TextInput, Textarea, Box, Select } from "@mantine/core";
import { ComponentOverlay } from "../overlays";

// Data
import countries from "@/constants/Landing/countries";

// Types
interface FormData {
  first_name: string;
  last_name: string;
  email: string;
  company_name: string;
  company_size: string;
  country: string;
  comment: string;
}

const Contact = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const form = useForm({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      company_name: "",
      company_size: "",
      country: "",
      comment: "",
    },

    validate: {
      first_name: hasLength({ min: 2, max: 20 }),
      last_name: hasLength({ min: 2, max: 20 }),
      email: isEmail(),
      company_name: isNotEmpty(),
      company_size: isNotEmpty(),
      country: isNotEmpty(),
    },
  });

  const handleSubmit = (event: any) => {
    setLoading(true);
    const timeout = setTimeout(() => {

      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  };

  return (
    <>
      <div className="w-full flex flex-col justify-center items-center sm:w-[480px] lg:w-[50%] lg:max-w-[600px] relative">
        <ComponentOverlay visible={loading ? true : false} />
        <Box
          component="form"
          className="w-full"
          onSubmit={form.onSubmit((e) => handleSubmit(e))}
        >
          <TextInput
            size="md"
            label="First name"
            placeholder="Ada"
            withAsterisk
            {...form.getInputProps("first_name")}
          />
          <TextInput
            size="md"
            label="Last name"
            placeholder="Lovelace"
            withAsterisk
            mt="xl"
            {...form.getInputProps("last_name")}
          />
          <TextInput
            size="md"
            label="Work email"
            placeholder="Ada@lovelace.app"
            withAsterisk
            mt="xl"
            {...form.getInputProps("email")}
          />
          <TextInput
            size="md"
            label="Company name"
            placeholder="Lovelace Inc."
            withAsterisk
            mt="xl"
            {...form.getInputProps("company_name")}
          />
          <Select
            size="md"
            withAsterisk
            mt="xl"
            label="Company size"
            placeholder="Please Select..."
            data={[
              { value: "Micro", label: "Micro Company (< 10 employees)" },
              { value: "Small", label: "Small Company (< 49 employees)" },
              {
                value: "svelte",
                label: "Medium-sized Company (< 249 employees)",
              },
              { value: "Large", label: "Large Company (< 999 employees)" },
              { value: "Enterprise", label: "Enterprise (> 1000 employees)" },
            ]}
            {...form.getInputProps("company_size")}
          />

          <Select
            size="md"
            withAsterisk
            mt="xl"
            label="Country or region"
            placeholder="Please select..."
            data={countries}
            {...form.getInputProps("country")}
          />

          <Textarea
            placeholder="Your comment..."
            label="Anything else?"
            minRows={4}
            mt={"md"}
          />

          <p className="mt-[30px] text-textBody">
            By submitting this form, I acknowledge receipt of{" "}
            <span className="underline">the AFAnotes Privacy Policy.</span>
          </p>
          <p className="mt-[10px] text-textBody">
            Fields marked with an asterisk (*) are required.
          </p>

          <div className="flex justify-center items-center sm:justify-start">
            <button
              className="border-[2px] px-[100px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] hover:text-accent hover:bg-primary transition-all duration-[.2s] ease-in"
              type="submit"
            >
              Submit
            </button>
          </div>
        </Box>
      </div>
    </>
  );
};

export default Contact;

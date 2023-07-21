import React from "react";

// Components
import {
  useForm,
  isNotEmpty,
  isEmail,
  isInRange,
  hasLength,
  matches,
} from "@mantine/form";
import { Button, Group, TextInput, Textarea, Box, Select } from "@mantine/core";

// Data
import countries from "@/constants/Landing/countries";

const Contact = () => {
  const form = useForm({
    initialValues: {
      name: "",
      job: "",
      email: "",
      favoriteColor: "",
      age: 18,
    },

    validate: {
      name: hasLength({ min: 2, max: 10 }),
      job: isNotEmpty(),
      email: isEmail(),
      favoriteColor: matches(/^#([0-9a-f]{3}){1,2}$/),
      age: isInRange({ min: 18, max: 99 }),
    },
  });

  return (
    <div className="w-full flex flex-col justify-center items-center sm:w-[480px] lg:w-[50%] lg:max-w-[600px]">
      <Box
        component="form"
        className="w-full"
        onSubmit={form.onSubmit(() => {})}
      >
        <TextInput
          size="md"
          label="First name"
          placeholder="Ada"
          withAsterisk
          {...form.getInputProps("name")}
        />
        <TextInput
          size="md"
          label="Last name"
          placeholder="Lovelace"
          withAsterisk
          mt="xl"
          {...form.getInputProps("job")}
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
          {...form.getInputProps("favoriteColor")}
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
        />

        <Select
          size="md"
          withAsterisk
          mt="xl"
          label="Country or region"
          placeholder="Please select..."
          data={countries}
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
  );
};

export default Contact;

"use client";
import React, { useState } from "react";

// Components
import {
  useForm,
  isNotEmpty,
  isEmail,
  hasLength,
} from "@mantine/form";
import { TextInput, Textarea, Box, Select } from "@mantine/core";
import { ComponentOverlay } from "../overlays";

// Data
import countries from "@/constants/Landing/countries";
import {api} from "@/utils/FetchApi";
import {showErrorNotification, showSuccessNotification} from "@/utils/NotificationService";

// Types
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  companyName: string;
  companySize: string;
  country: string;
  otherInformation: string;
}

const Contact = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const form = useForm({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      companyName: "",
      companySize: "",
      country: "",
      otherInformation: "",
    },

    validate: {
      firstName: hasLength({ min: 2, max: 25 }),
      lastName: hasLength({ min: 2, max: 25 }),
      email: isEmail(),
      companyName: isNotEmpty(),
      companySize: isNotEmpty(),
      country: isNotEmpty()
    },
  });

  const handleContactSubmit = (event: any) => {
    setLoading(true);
    const timeout = setTimeout(async () => {
      try {

        // submit a contact request
        const contactForm: any = await api.create(
            "/contact-form",
            {
              firstName: form.values.firstName,
              lastName: form.values.lastName,
              email: form.values.email,
              companyName: form.values.companyName,
              companySize: form.values.companySize,
              country: form.values.country,
              otherInformation: form.values.otherInformation
            }
        );

        console.log(JSON.stringify(contactForm.data.message))

        // validate if the request was successfully sent
        if (contactForm.status === 200) {
          // close modal
          close();

          // Display notification
          showSuccessNotification(contactForm.data.message);

          // Reset the form to initial values
          form.reset();

        } // Return error message if code invalid
        else if(contactForm.status === 400){
          // close modal
          close();

          // Display notification
          showErrorNotification(contactForm.data.error);
        }
        else if(contactForm.status === 500){
          // close modal
          close();

          // Display notification
          showErrorNotification(contactForm.data.error);
        }
      } catch (error) {
        console.log(error)
      }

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
          onSubmit={form.onSubmit((e) => handleContactSubmit(e))}
        >
          <TextInput
            size="md"
            label="First name"
            placeholder="Ada"
            withAsterisk
            {...form.getInputProps("firstName")}
          />
          <TextInput
            size="md"
            label="Last name"
            placeholder="Lovelace"
            withAsterisk
            mt="xl"
            {...form.getInputProps("lastName")}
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
            {...form.getInputProps("companyName")}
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
            {...form.getInputProps("companySize")}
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
            {...form.getInputProps("otherInformation")}
          />

          <p className="mt-[30px] text-textBody">
            By submitting this form, I acknowledge receipt of{" "}
            <a href="/privacy-policy" className="text-textBody hover:underline hover:text-accent transition-all duration-100 ease-in">
              the AFAnotes Privacy Policy.
            </a>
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

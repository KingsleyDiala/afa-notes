"use client";
// Components
import { ComponentOverlay } from "@/components/Landing/overlays";
import { Group, TextInput, Select, Box, Divider } from "@mantine/core";
import { toast } from "sonner";

// Hooks
import { useState } from "react";
import { useForm, hasLength } from "@mantine/form";
import { useSession } from "next-auth/react";
import { useRedux } from "@/helpers/hooks";

// Helpers
import { ApiCore } from "@/helpers/api/apiCore";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";

// Data
import countries from "@/constants/Landing/countries";

// Types
interface formDataType {
  businessCity: string;
  businessCountry: string;
  businessDomain: string;
  businessName: string;
  businessPhone: string;
  businessState: string;
  businessStreet: string;
  businessTaxId: string;
  businessZipCode: string;
  city: string;
  country: string;
  displayName: string;
  fullName: string;
  phone: string;
  state: string;
  status: string;
  street: string;
  zipCode: string;
  email: string;
}

export default function Profile() {
  // Get current session
  const session = useSession();
  // Redux state
  const { selector, dispatch } = useRedux();
  // If loading is true, show loading spinner
  const [loading, setLoading] = useState<boolean>(false);
  // Get user from Redux state
  const user = selector((state) => state?.App?.Auth?.loggedInUser);
  // Initialize api class
  const api = new ApiCore();

  const form = useForm({
    // Initial input values
    initialValues: {
      fullName: user?.personalInfo?.fullname || "",
      email: user?.personalInfo?.email || "",
      displayName: user?.personalInfo?.displayName || "",
      phone: user?.personalInfo?.personalNumber || "",
      status: user?.personalInfo?.status || "",
      street: user?.personalInfo?.personalAddress?.street || "",
      city: user?.personalInfo?.personalAddress?.city || "",
      zipCode: user?.personalInfo?.personalAddress?.zipCode || "",
      state: user?.personalInfo?.personalAddress?.state || "",
      country: user?.personalInfo?.personalAddress?.country || "",
      businessPhone: user?.businessInfo?.businessPhone || "",
      businessDomain: user?.businessInfo?.businessDomain || "",
      businessName: user?.businessInfo?.businessName || "",
      businessTaxId: user?.businessInfo?.businessTaxId || "",
      businessStreet: user?.businessInfo?.businessAddress?.street || "",
      businessCity: user?.businessInfo?.businessAddress?.city || "",
      businessZipCode: user?.businessInfo?.businessAddress?.zipCode || "",
      businessState: user?.businessInfo?.businessAddress?.state || "",
      businessCountry: user?.businessInfo?.businessAddress?.country || "",
    },

    validate: {
      fullName: hasLength(
        { min: 2 },
        "Name must be at least 2 characters long"
      ),
      phone: (value) => {
        if (value && !/^\d{1,12}$/.test(value)) {
          return "Please enter a valid phone number.";
        }
        return null; // Validation passed
      },
      businessPhone: (value) => {
        if (value && !/^\d{1,12}$/.test(value)) {
          return "Please enter a valid phone number.";
        }
        return null; // Validation passed
      },
      businessDomain: (value) => {
        if (value && !/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/.test(value)) {
          return "Please enter a valid domain name.";
        }
        return null; // Validation passed
      },
    },
  });

  // Default input status options
  const [statusData, setStatusData] = useState([
    { value: "In a meeting", label: "In a meeting" },
    { value: "Commuting", label: "Commuting" },
    { value: "Out sick", label: "Out sick" },
    { value: "Vacationing", label: "Vacationing" },
    { value: "Working remotely", label: "Working remotely" },
    { value: "Away", label: "Away" },
    { value: "Available", label: "Available" },
    { value: user?.personalInfo?.status as string, label: user?.personalInfo?.status as string },
  ]);

  // Handle Submit
  const handleFormSubmit = (values: formDataType) => {
    setLoading(true);

    // User request payload
    const formData = {
      data: {
        userId: user?.personalInfo?.userId,
        companyId: user?.personalInfo?.companyId,
        fullname: values.fullName,
        email: values.email,
        displayName: values.displayName,
        status: values.status,
        personalAddress: {
          street: values.street,
          city: values.city,
          state: values.state,
          zipCode: values.zipCode,
          country: values.country,
        },
        personalNumber: values.phone,
        businessName: values.businessName,
        businessDomain: values.businessDomain,
        businessTaxId: values.businessTaxId,
        businessPhone: values.businessPhone,
        businessAddress: {
          street: values.businessStreet,
          city: values.businessCity,
          zipCode: values.businessZipCode,
          state: values.businessState,
          country: values.businessCountry,
        },
      },
    };

    const timeout = setTimeout(async () => {
      // api url
      const url = "/auth/profile/user-company-update";
      // Send request to server
      const response: any = await api.update(url, formData);


      // Check if successful
      if (response.status === 200) {
        dispatch(setLoggedInUser(response?.data?.data));
        toast.success(response?.data?.message);
        setLoading(false);
        close();
      }
      // If unsuccessful, return error with notification
      else {
        toast.error(response);
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  return (
    <Box
      className="relative h-fit"
      component="form"
      onSubmit={form.onSubmit((values) => handleFormSubmit(values))}
    >
      <ComponentOverlay visible={loading} />

      {/* PERSONAL INFORMATION SECTION */}
      <Divider
        my="xs"
        label="Personal information"
        labelPosition="center"
        className="w-full mb-7 lg:max-w-[840px]"
        size={"xs"}
      />
      <div className="relative sm:flex flex-wrap items-center gap-x-5 gap-y-8 sm:gap-y-10 lg:gap-x-10 opacity-90">
        <TextInput
          label="Full name"
          placeholder="William Jones"
          {...form.getInputProps("fullName")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <TextInput
          label="Display name"
          placeholder="William Jones"
          {...form.getInputProps("displayName")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <TextInput
          label="Email"
          placeholder="Enter Email"
          {...form.getInputProps("email")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled
        />

        <Select
          radius={"md"}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          label="Status"
          size="lg"
          data={statusData}
          placeholder="Create or select status"
          searchable
          creatable
          getCreateLabel={(query) => `+ Create ${query}`}
          onCreate={(query) => {
            const value = query;
            const item = { value: query, label: query };
            setStatusData((current) => [...current, item]);
            return value;
          }}
          {...form.getInputProps("status")}
        />

        <TextInput
          label="Phone"
          placeholder="Enter Phone number"
          {...form.getInputProps("phone")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <TextInput
          label="Address"
          placeholder="Enter Address"
          {...form.getInputProps("street")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <TextInput
          label="City"
          placeholder="Enter City"
          {...form.getInputProps("city")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <TextInput
          label="State"
          placeholder="Enter State (optional)"
          {...form.getInputProps("state")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <TextInput
          label="Zip Code"
          placeholder="Enter Zip code or Postcode"
          {...form.getInputProps("zipCode")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
        />

        <Select
          data={countries}
          label="Country"
          placeholder="Select your country"
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          searchable
          {...form.getInputProps("country")}
        />
      </div>

      {/* BUSINESS INFORMATION  */}
      <Divider
        my="xs"
        label="Business information"
        labelPosition="center"
        className="w-full mb-7 mt-10 lg:max-w-[840px]"
        size={"xs"}
      />

      <div className="relative sm:flex flex-wrap items-center gap-x-5 gap-y-8 sm:gap-y-10 lg:gap-x-10 opacity-90">
        <TextInput
          label="Business name"
          placeholder="Enter Business name"
          {...form.getInputProps("businessName")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="Business domain"
          placeholder="Enter Business domain"
          {...form.getInputProps("businessDomain")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="Business Tax ID"
          placeholder="Enter Business Tax ID"
          {...form.getInputProps("businessTaxId")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="Business Phone"
          placeholder="Enter Business Phone"
          {...form.getInputProps("businessPhone")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="Business Address"
          placeholder="Enter Business address"
          {...form.getInputProps("businessStreet")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="City"
          placeholder="Enter City"
          {...form.getInputProps("businessCity")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="State"
          placeholder="Enter State (optional)"
          {...form.getInputProps("businessState")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <TextInput
          label="Zip Code"
          placeholder="Enter Zip code or Post code"
          {...form.getInputProps("businessZipCode")}
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />

        <Select
          data={countries}
          label="Country"
          placeholder="Select Enter country"
          className="sm:min-w-[320px] rounded-lg lg:min-w-[400px] mb-5 sm:mb-0"
          size="lg"
          radius={"md"}
          searchable
          {...form.getInputProps("businessCountry")}
          disabled={user?.personalInfo?.role === "admin" || user?.personalInfo?.role === "superadmin" ? false : true}
        />
      </div>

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

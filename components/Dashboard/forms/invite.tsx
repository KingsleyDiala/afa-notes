'use client'

import React, { useState } from 'react';

// Hooks
import { useForm } from '@mantine/form';
import { useRedux } from '@/helpers/hooks';
import { useSession } from 'next-auth/react';

// Components
import { MultiSelect } from '@mantine/core';
import { ComponentOverlay } from '@/components/Landing/overlays';

// Helpers
import { ApiCore } from '@/api/helpers/apiCore';
import { setSuccess } from '@/redux/Notification/NotificationReducer';
import { showSuccessNotification } from '@/utils/NotificationService';

// Types
import { UsersType, LoggedInUserType } from '@/types';

interface DefaultUsers {
  value: string;
  label: string;
}

interface formData {
  team_members: string[];
}

const api = new ApiCore();


const Invite = () => {
  // Default Data to display
  const [data, setData] = useState<DefaultUsers[] | []>([]);
  const [reload, setReload] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(false);
  const { selector } = useRedux();

  // Users in company
  const users: UsersType[] | undefined = selector(
    (state) => state.App.Auth.loggedInUser?.users
  );
  // Logged in user
  const loggedInUser: LoggedInUserType | null = selector(
    (state) => state.App.Auth.loggedInUser
  );

  const { data: session }: { data: any } = useSession();

  const usersEmailArray: string[] = [];
  // Members array with value and label key
  const members: DefaultUsers[] | undefined = []

  //Save all user email to data
  if (users) {
    users?.map((user) => {
      usersEmailArray.push(`${user.email}`);
      members.push({ value: user.email, label: user.email });
    });
  }

  const teamMembersForm = useForm({
    initialValues: { team_members: [] },
    // functions will be used to validate values at corresponding key
    validate: {
      team_members: (value) => {
        const invalidEmails = value.filter((email) => !/^\S+@\S+$/.test(email));
        if (invalidEmails.length > 0) {
          return "Invalid email(s)";
        }
      },
    },
  });

  // Check if arrays have the same emails
  function arrayHasSameEmails(array1: string[], array2: string[]) {
    if (array1.length !== array2.length) {
      return false; // Different lengths, cannot have the same values
    }

    return array1.every((value: string) => array2.includes(value));
  }

  // Check if email is registered to a user on workspace
  // Returns true or false
  function emailExists(
    emailToCheck: string,
    emailArray: DefaultUsers[]
  ): boolean {
    return emailArray.some((obj) => obj.value === emailToCheck);
  }

  // Handle Submit request
  const handleSubmit = (values: formData) => {
    setLoading(true);
    const timeout = setTimeout(async () => {
      try {
        const url = "/auth/register/client/collaborator";
        const newUrl =
          "http://localhost:8080/api/v1/auth/register/client/collaborator";
        const data = {
          email: values.team_members,
          token: session?.user?.apiToken,
        };

        if (arrayHasSameEmails(values.team_members, usersEmailArray)) {
          teamMembersForm.setFieldError(
            "team_members",
            "No new email added. Check again!"
          );
        } else {
          // Send data to server
          const response = await api.update(url, data);
          
          if (response.status === 200) {
            // close modal
            close();
            // Display notification
            showSuccessNotification("Invitation has been sent!");
          }
        }
      } catch (error) {
        console.log("Error sending invited emails to server!", error);
      }
      setLoading(false);
    }, 500);

    return () => clearTimeout(timeout);
  };

  return (
    <div>
      <form
        className="relative"
        onSubmit={teamMembersForm.onSubmit(values => handleSubmit(values))}
      >
        <ComponentOverlay visible={loading} />
        {/* STEP THREE */}
        <div className="min-h-[50px] flex justify-center flex-col invitation">
          <MultiSelect
            size="xl"
            data={data}
            placeholder="example@email.com"
            searchable
            creatable
            getCreateLabel={(query) => `+ Add ${query}`}
            onCreate={(query: any) => {
              if (emailExists(query, members)) {
                teamMembersForm.setFieldError(
                  "team_members",
                  `${query} is already a member of the team`
                );
                return null;
              } else {
                const item = { value: query, label: query };
                setData((current) => [...current, item]);
                return item;
              }
            }}
            {...teamMembersForm.getInputProps("team_members")}
            className=" lg:w-[800px]"
          />

          <div className="flex justify-start items-center gap-x-3 gap-y-3 flex-col mt-[30px] sm:flex-row">
            <button
              className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent  md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in sm:max-w-[300px]"
              type="submit"
            >
              Send Invite
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Invite;
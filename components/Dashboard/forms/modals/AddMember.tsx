"use Client";
// Hooks
import { useDisclosure } from "@mantine/hooks";
import { useForm } from "@mantine/form";
import { useState, useEffect } from "react";
import { useRedux } from "@/helpers/hooks";
import { useSession } from "next-auth/react";

// Components
import { Modal, Group, MultiSelect } from "@mantine/core";
import { ComponentOverlay } from "@/components/Landing/overlays";
import { toast } from 'sonner'

// Helper
import { ApiCore } from "@/helpers/api/apiCore";

// Types
import { UsersType } from "@/types";
interface DefaultUsers {
  value: string;
  label: string;
}

interface formData {
  team_members: string[];
}

const api = new ApiCore();

interface AddMemberProps {
  members: DefaultUsers[];
}

const AddMember: React.FC<AddMemberProps> = ({members}) => {

  const [opened, { open, close }] = useDisclosure(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDisabled, setIsDisabled] = useState<boolean>(true);
  const { selector } = useRedux();

  // Users in company
  const users: UsersType[] | undefined = selector(
    (state) => state.App.Auth.loggedInUser?.users
  );

  // Default Data to display
  const [data, setData] = useState<DefaultUsers[] | []>([]);
  const [reload, setReload] = useState<boolean>(false);

  const usersEmailArray: string[] = [];

  //Save all user email to data
  if (users) {
    users?.map((user) => {
      usersEmailArray.push(`${user.email}`);
    });
  }

  // Use Form hook
  const form = useForm({
    initialValues: { team_members: [] },
    // functions will be used to validate values at corresponding key
    validate: {
      team_members: (values) => {
        const invalidEmails = values.filter(
          (email) => !/^\S+@\S+$/.test(email)
        );
        if (invalidEmails.length > 0) {
          return invalidEmails.map((email) => `${email} is invalid. `);
        } else {
          return null;
        }
      },
    },
  });

  // Disable button if no new email is added
  useEffect(() => {
    if (form.values.team_members.length > 0) {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [form.values.team_members]);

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

  // Handle form submission to DB
  const handleSubmit = (values: formData) => {
    setLoading(true);
    const timeout = setTimeout(async () => {
      try {
        const url = "/auth/register/client/collaborator";
        const data = {
          emails: values.team_members,
        };

        if (arrayHasSameEmails(values.team_members, usersEmailArray)) {
          form.setFieldError(
            "team_members",
            "No new email added. Check again!"
          );
        } else {
          // Send data to server
          const response = await api.update(url, data);
          console.log("Response from server", response);
          if (response.status === 200) {
            // Update redux store
            dispatch(setLoggedInUser(response.data.data));
            toast.success("Invitation sent successfully");
            close();
          } else {
            toast.error("Error sending invitation");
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
    <>
      <Modal size={"100"} opened={opened} onClose={close} centered>
        {/* Modal content */}
        <div className="flex flex-col items-center justify-center gap-y-5 w-full">
          <div>
            <h5 className="text-dark text-bold text-h5">Add new Member</h5>
          </div>
          <div>
            <form
              className="relative"
              onSubmit={form.onSubmit((values) => handleSubmit(values))}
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
                  getCreateLabel={(query: any) => `+ Add ${query}`}
                  onCreate={(query: any) => {
                    if (emailExists(query, members)) {
                      form.setFieldError(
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
                  {...form.getInputProps("team_members")}
                  className=" lg:w-[800px]"
                />

                <div className="flex justify-start items-center gap-x-3 gap-y-3 flex-col mt-[30px] sm:flex-row">
                  <button
                    disabled={isDisabled}
                    className={`border-[2px] w-full px-[30px] py-[15px] rounded-md ${
                      isDisabled ? "border-gray-light" : "border-accent"
                    } text-primary text-[16px] ${
                      isDisabled ? "bg-gray-light" : "bg-accent"
                    }  md:hover:${isDisabled ? "" : "text-accent"}  md:hover:${
                      isDisabled ? "" : "bg-primary"
                    }  transition-all duration-[.2s] ease-in sm:max-w-[300px]`}
                    type="submit"
                  >
                    Send Invite
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </Modal>

      <Group position="center">
        <button
          className={`flex items-center justify-center px-[10px] xs:px-[25px] py-[10px] xs:py-[14px] sm:py-3 sm:px-7 lg:py-4 lg:px-10 bg-accent text-primary border-[1px] border-accent text-center text-[10px] sm:text-[16px] gap-x-[5px] sm:gap-x-[10px] font-[550] rounded-md md:hover:transform xs:text-[14px] xs:w-fit transition-all duration-[.2s] ease-in min-w-[85px] hover:bg-primary hover:text-accent`}
          onClick={() => {
            open(), setReload(true);
          }}
        >
          <p className="font-normal">Add Member</p>
        </button>
      </Group>
    </>
  );
}

export default AddMember;

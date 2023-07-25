// Hooks
import { hasLength, useForm } from "@mantine/form";
import { useState } from "react";

// Icons
import { LiaEnvelopeSolid } from "react-icons/lia";
import { IoCopy } from "react-icons/io5";
import { BiCheck } from "react-icons/bi";
import { AiOutlineUser } from "react-icons/ai";
import { BsGlobe } from 'react-icons/bs';
import { PiBuildings } from 'react-icons/pi';


// Components
import {
  PinInput,
  Group,
  Transition,
  MultiSelect,
  TextInput,
  CopyButton,
} from "@mantine/core";

interface SignupProp {
  progress: number;
}

function Signup({ progress }:SignupProp) {
  const emailForm = useForm({
    initialValues: { email: "", name: "",},
    // functions will be used to validate values at corresponding key
    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
      name: (value) =>
        value.length < 2 ? "Name must have at least 2 letters" : null,
    },
  });

  const pinForm = useForm({
    initialValues: { pin: "", },
    // functions will be used to validate values at corresponding key
    validate: {
      pin: hasLength(6, 'Must have 6 digits'),
    },
  });

  const companyNameForm = useForm({
    initialValues: { company_name: "" },
    // functions will be used to validate values at corresponding key
    validate: {
      company_name: (value) =>
        value.length < 2 ? "Input must have at least 2 letters" : null,
    },
  });

  const teamMembersForm = useForm({
    initialValues: { team_members: "" },
    // functions will be used to validate values at corresponding key
    validate: {
      team_members: (value) => (/^\S+@\S+$/.test(value) ? null : "Invalid email"),
    },
  });

  const [data, setData] = useState([
    { value: "", label: "" },
  ]);

  return (
    <>
      <form onSubmit={emailForm.onSubmit(console.log)}>
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 0}
          transition={"fade"}
          duration={1000}
          exitDuration={100}
        >
          {(styles) => (
            <div style={styles}>
              <div className="min-h-[250px] flex justify-center flex-col">
                <TextInput
                  icon={<AiOutlineUser size={23} className="text-accent" />}
                  size="xl"
                  placeholder="Full name"
                  withAsterisk
                  {...emailForm.getInputProps("name")}
                  mb={"xl"}
                />
                <TextInput
                  size="xl"
                  icon={<LiaEnvelopeSolid size={23} className="text-accent" />}
                  placeholder="Email"
                  {...emailForm.getInputProps("email")}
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
                  By clicking “Continue with Email” above, you acknowledge that
                  you have read and understood, and agree to{" "}
                  <span className="underline">AFAnotes Terms & Conditions</span>{" "}
                  and Privacy Policy.
                </p>
              </div>
            </div>
          )}
        </Transition>
      </form>

      <form onSubmit={pinForm.onSubmit(console.log)}>
        {/* STEP ONE */}
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 1}
          transition={"fade"}
          duration={1000}
          exitDuration={10}
        >
          {(styles) => (
            <div style={styles}>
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
                    {...pinForm.getInputProps("pin")}
                  />
                </Group>
                <div className="flex justify-start items-center w-full">
                  <button
                    className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in sm:w-full"
                    type="submit"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </Transition>
      </form>

      <form onSubmit={companyNameForm.onSubmit(console.log)}>
        {/* STEP TWO */}
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 2}
          transition={"fade"}
          duration={1000}
          exitDuration={10}
        >
          {(styles) => (
            <div style={styles}>
              <div className="h-[250px] flex justify-center flex-col sm:w-full">
                <TextInput
                  icon={<BsGlobe size={23} className="text-accent" />}
                  size="xl"
                  placeholder="Your website"
                  mb={"xl"}
                />
                <TextInput
                  size="xl"
                  rightSection={<p className="text-[rgba(0,0,0,.3)]">50</p>}
                  icon={<PiBuildings size={23} className="text-accent" />}
                  placeholder="Company Name"
                  {...companyNameForm.getInputProps("company_name")}
                  className="sm:w-[470px] md:w-[600px]"
                />
                <div className="flex justify-start items-center">
                  <button
                    className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent mt-[30px] md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in sm:w-full"
                    type="submit"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </Transition>
      </form>

      <form onSubmit={teamMembersForm.onSubmit(console.log)}>
        {/* STEP THREE */}
        <Transition
          timingFunction="ease-in-out"
          mounted={progress === 3}
          transition={"fade"}
          duration={1000}
          exitDuration={100}
        >
          {(styles) => (
            <div style={styles}>
              <div className="min-h-[150px] flex justify-center flex-col">
                <MultiSelect
                  size="xl"
                  data={data}
                  placeholder="david@afanotes.com; mike@afanotes.com;"
                  searchable
                  creatable
                  getCreateLabel={(query) => `+ Add ${query}`}
                  onCreate={(query) => {
                    const item = { value: query, label: query };
                    setData((current) => [...current, item]);
                    return item;
                  }}
                  // {...teamMembersForm.getInputProps('team_members')}
                  className="sm:w-[470px] md:w-[600px]"
                />

                <div className="flex justify-start items-center gap-x-3 gap-y-3 flex-col mt-[30px] sm:flex-row">
                  <button
                    className="border-[2px] w-full px-[30px] py-[15px] rounded-md border-accent text-primary text-[16px] bg-accent  md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in"
                    type="submit"
                  >
                    Finish
                  </button>

                  <CopyButton value="https://afanotes.com">
                    {({ copied, copy }) => (
                      <button
                        onClick={copy}
                        className={`border-[2px] w-full px-[30px] py-[15px] rounded-md border-[rgba(0,0,0,.5)] text-[16px] bg-primary  md:hover:text-accent md:hover:bg-primary transition-all duration-[.2s] ease-in flex items-center justify-center gap-x-2`}
                      >
                        {copied ? <BiCheck size={25} /> : <IoCopy size={25} />}
                        <p>{copied ? "Link copied" : "Copy Invite link"}</p>
                      </button>
                    )}
                  </CopyButton>
                </div>
              </div>
            </div>
          )}
        </Transition>
      </form>
    </>
  );
}

export default Signup;
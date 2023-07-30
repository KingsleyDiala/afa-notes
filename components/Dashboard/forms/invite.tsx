'use client'

import React, { useState } from 'react';

// Hooks
import { useForm } from '@mantine/form';

// Components
import { MultiSelect } from '@mantine/core';
import { ComponentOverlay } from '@/components/Landing/overlays';

const Invite = () => {
  const [data, setData] = useState([
    { value: "williams66@gmail.com", label: "williams66@gmail.com" },
    { value: "james34@gmail.com", label: "james34@gmail.com" },
    { value: "williams89@gmail.com", label: "williams89@gmail.com" },
  ]);

  const [loading, setLoading] = useState<boolean>(false)

  const teamMembersForm = useForm({
    initialValues: { team_members: "" },
    // functions will be used to validate values at corresponding key
    validate: {
      team_members: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Invalid email",
    },
  });

  const handleSubmit = () => {
    setLoading(true);
  }

  return (
    <div>
      <form className='relative' onSubmit={teamMembersForm.onSubmit(console.log)}>
        <ComponentOverlay visible={loading} />
        {/* STEP THREE */}
        <div className="min-h-[50px] flex justify-center flex-col invitation">
          <MultiSelect
            size="xl"
            data={data}
            placeholder="williams66@gmail.com"
            searchable
            creatable
            getCreateLabel={(query) => `+ Add ${query}`}
            onCreate={(query) => {
              const item = { value: query, label: query };
              setData((current) => [...current, item]);
              return item;
            }}
            // {...teamMembersForm.getInputProps('team_members')}
            defaultValue={[
              "williams89@gmail.com",
              "james34@gmail.com",
              "williams66@gmail.com",
            ]}
            className=" lg:w-[800px]"
          />

          <div className="flex justify-start items-center gap-x-3 gap-y-3 flex-col mt-[30px] sm:flex-row">
            <button
              onClick={handleSubmit}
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
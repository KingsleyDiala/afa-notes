'use client'

import React, { useState, useEffect } from 'react';
import { ApiCore } from '@/helpers/api/apiCore';

// import Types
import { UsersType } from "@/types";

// Hooks
import { useRedux } from "@/helpers/hooks";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";

// Component
import { RadioGroup } from "@headlessui/react";
import { toast } from 'sonner';

// Icon

interface Role {
  name: string;
  role: string;
  desc: string;
}

const RoleSelector = ({ user }: { user: UsersType | null }) => {
  const { selector, dispatch } = useRedux();

  const api = new ApiCore();
  
  let roles = [
    {
      name: "Super Admin",
      role: 'superadmin',
      desc: "Super Admin Can change workspace settings and invite new members to the workspace.",
    },
    {
      name: "Admin",
      role: 'admin',
      desc: "Admin Can change workspace settings and invite new members to the workspace.",
    },
    {
      name: "Member",
      role: 'member',
      desc: "Member Cannot change workspace settings or invite new members to the workspace.",
    },
    {
      name: "Deactivated",
      role: 'deactivated',
      desc: "",
    },
  ];

  const [selected, setSelected] = useState<string | undefined>(user?.role);
  const [previousSelected, setPreviousSelected] = useState<string | undefined>(user?.role);

  // Handle role change
  const handleRoleChange = async (role: Role) => {
    const userId = user?._id;
    console.log(user);
    if (user) {
      const url = `auth/user/privilege/update`;
      const data = { memberId: userId, memberRole: role.role };
      const response: any = await api.update(url, data);

      if (response.status === 200) {
        dispatch(setLoggedInUser(response?.data?.data));
        close();
        toast.success(response?.data?.message);
      } else {
        setSelected(previousSelected);
        toast.error(response);
        close();
      }
    }
  };

  // Change selected
  useEffect(() => {
    setPreviousSelected(selected);
  }, [selected]);

    return (
      <div className="w-fit px-2 py-3 bg-gray-light shadow-[0px_0px_5px_1px_rgba(0,0,0,0.2)] rounded-lg">
        <div className="mx-auto w-full max-w-md">
          <RadioGroup value={selected} onChange={(value) => setSelected(value)}>
            <RadioGroup.Label className="sr-only">Server size</RadioGroup.Label>
            <div className="space-y-2">
              {roles.map((role) => (
                <RadioGroup.Option
                  onClick={() => handleRoleChange(role)}
                  key={role.name}
                  value={role.role}
                  className={({ active, checked }) =>
                    `${active
                      ? "ring-2 ring-accent-light ring-offset-2 ring-offset-sky-300"
                      : ""
                    }
                  ${checked ? "bg-accent text-white" : "bg-primary"}
                    relative flex cursor-pointer rounded-lg px-5 py-4 shadow-md focus:outline-none w-[400px]`
                  }
                >
                  {({ active, checked }) => (
                    <>
                      <div className="flex w-full items-center justify-between">
                        <div className="flex items-center">
                          <div className="text-sm">
                            <RadioGroup.Label
                              as="p"
                              className={`font-medium ${checked ? "text-primary" : "text-dark"
                                }`}
                            >
                              {role.name}
                            </RadioGroup.Label>
                            <RadioGroup.Description
                              as="span"
                              className={`inline ${checked ? "text-primary" : "text-textBody"
                                }`}
                            >
                              <span>{role.desc}</span>
                            </RadioGroup.Description>
                          </div>
                        </div>
                        {checked && (
                          <div className="shrink-0 text-dark">
                            <CheckIcon className="h-6 w-6" />
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </RadioGroup.Option>
              ))}
            </div>
          </RadioGroup>
        </div>
      </div>
    );
};
  
export default RoleSelector;


function CheckIcon(props: any) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx={12} cy={12} r={12} fill="#fff" opacity="0.2" />
      <path
        d="M7 13l3 3 7-7"
        stroke="#fff"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
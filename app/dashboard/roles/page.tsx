'use client'
import React from 'react';

// Component
import RolesTable from '@/components/Dashboard/tables/RolesTable';
import { ComponentOverlay } from '@/components/Landing/overlays';

// Hooks
import {useRedux} from '@/helpers/hooks';

const
  Roles = () => {
  const { selector } = useRedux();

  const success = selector((state) => state.App.Notification.success);
  const warning = selector((state) => state.App.Notification.warning);
  const error = selector((state) => state.App.Notification.error);

  // Get users array
  const users = selector(state => state.App.Auth.loggedInUser?.users)

  return (
      <div className=" w-[100%] bg-primary flex items-center justify-center rounded-xl sm:px-3 ">
        <div className="flex flex-col justify-center items-center w-[95%] py-[30px] gap-y-10 sm:items-start sm:py-[40px]">
          <div className="flex flex-col items-center justify-center gap-y-7 sm:items-start ">
            <div className="text-center sm:text-start w-full">
              <h5 className="text-[20px] font-[700] sm:text-[24px] ">
                Manage Roles
              </h5>
              <p className="text-textBody text-[13px] sm:text-[16px] lg:w-[80%] md:text-[17px]">
                Manage members here, so everyone with allowed email domains can join workspace automatically. You will be charged
                for each member added based on your current subscription. Visit our website for more information on how
                we bill.
              </p>
            </div>
          </div>

          {users ? (
              <RolesTable />
          ) : (
              <div className="relative w-full h-[300px]">
                <ComponentOverlay visible={true} />
              </div>
          )}
        </div>
      </div>
  );
};

export default Roles;
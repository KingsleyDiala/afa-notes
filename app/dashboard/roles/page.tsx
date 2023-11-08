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

        // Get users array
        const users = selector(state => state.App.Auth.loggedInUser?.users)

        return (
            <div className="py-5 px-2 sm:px-5 text-center sm:text-start min-h-[calc(100vh-120px)] bg-primary rounded-xl">
                <div className="flex flex-col items-center justify-center gap-y-10">
                    <div className="flex flex-col gap-y-2 w-full">
                        <h5 className="text-[20px] font-[700] sm:text-[24px]">
                            Manage Roles
                        </h5>
                        <p className="text-textBody text-[13px] sm:text-[16px] lg:w-[80%] md:text-[17px]">
                            Manage members here, so everyone with allowed email domains can join workspace automatically. You will be charged
                            for each member added based on your current subscription. Visit our website for more information on how
                            we bill.
                        </p>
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
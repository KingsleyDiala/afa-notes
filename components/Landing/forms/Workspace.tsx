'use client';
import React, {useEffect, useState} from 'react';
import {toast} from 'sonner';
import {useRedux} from '@/helpers/hooks';
import Transition from '@/components/Dashboard/animations/Transition';
import {Box, ScrollArea} from '@mantine/core';
import {ComponentOverlay} from '../overlays';
import {Workspace as Card} from '../cards';
import {IoIosArrowDown, IoIosArrowUp} from 'react-icons/io';
import {signIn} from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { getUserInfo } from '@/utils/FetchApi';
import { useSession } from 'next-auth/react';
import { setLoggedInUser } from '@/redux/Auth/AuthReducer';

// Helpers
import {ApiCore} from "@/helpers/api/apiCore";

// Types
import {LoggedInUserType} from '@/types';


interface WorkspaceProps {
  // Add your props here
}

const Workspace: React.FC<WorkspaceProps> = ({ }) => {

  const { selector } = useRedux();
  const user = selector((state) => state.App.Auth.loggedInUser);
  const [loading, setLoading] = useState<boolean>(true);
  const [showAllWorkspaces, setShowAllWorkspaces] = useState<boolean>(false);
  const [workspaceToShow, setWorkspacesToShow] = useState<any>(user?.workspace || []);
  const api = new ApiCore();
  const router = useRouter();

  // get user session
  const session: any = useSession();
  const { dispatch } = useRedux();

  // Fetch user info if session is authenticated
  useEffect(() => {
    async function fetchUser() {
      if (session.status === "authenticated") {
        const user = await getUserInfo(session);
        // Set user on redux
        dispatch(setLoggedInUser(user.data));
        setWorkspacesToShow(user.data.workspace);
        setLoading(false);
      } else {
        router.push('/login');
      }
    }

    fetchUser();
  }, []);

  // HANDLE SUBMIT WORKSPACE
  const handleSubmitWorkspace = (workspace: LoggedInUserType) => {
    // Display loading
    toast.loading("Redirecting to dashboard...");
    setLoading(true);
    // Set timeout to display loading
    const timeout = setTimeout(async () => {
      try {
        // Get refreshToken
        const getRefreshToken = await api.create("auth/login/switch-workspace", {
          userId: workspace.personalInfo?.userId,
          companyId: workspace.personalInfo?.companyId,
        });
        const refreshToken: string = getRefreshToken.data.refreshToken;
        // Log user in with the info

        await signIn("credentials", {
          redirect: false,
          id: getRefreshToken.data.data.personalInfo?.userId,
          name: getRefreshToken.data.data.personalInfo?.fullname,
          email: getRefreshToken.data.data.personalInfo?.email,
          image: getRefreshToken.data.data.personalInfo?.image.imageURL,
          refreshToken: refreshToken
        });
        // Redirect to dashboard
        router.push('/dashboard');
      } catch (error) {
        toast.error("Something went wrong");
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  // HANDLE SHOW ALL WORKSPACE
  const toggleAllWorkspace = () => {
    setShowAllWorkspaces((current) => !current);
  };

  useEffect(() => { 
    setWorkspacesToShow(user?.workspace || [])
  },[]);

  return (
    <Transition
      mounted={true}
      entryTransition={"slide-right"}
      duration={500}
      exitDuration={300}
    >
      <Box className="relative min-h-[400px]">
        <ComponentOverlay visible={loading} />
        <form className="flex flex-col gap-y-3 xs:gap-y-4 w-full">
          <ScrollArea className="h-fit max-h-[400px] md:max-h-[500px] overflow-auto">
            <Box className="flex flex-col gap-y-3 xs:gap-y-4 w-full">
              {workspaceToShow
                .slice(0, showAllWorkspaces ? undefined : 4)
                .map((item:any, index:number) => (
                  <div key={index} onClick={() => handleSubmitWorkspace(item)}>
                    <Card workspace={item} />
                  </div>
                ))}
            </Box>
          </ScrollArea>
          <div>
            {workspaceToShow.length > 4 && (
              <div
                onClick={toggleAllWorkspace}
                className="flex gap-x-3 cursor-pointer xs:gap-y-4 items-center"
              >
                <p className="text-textBody text-[14px]">
                  {showAllWorkspaces ? "Show less" : `Show ${workspaceToShow.length - 4} more workspaces`}
                </p>
                {showAllWorkspaces ? (
                  <IoIosArrowUp className="text-textBody" size={16} />
                ) : (
                  <IoIosArrowDown className="text-textBody" size={16} />
                )}
              </div>
            )}
          </div>
        </form>
      </Box>
    </Transition>
  );
};

export default Workspace;

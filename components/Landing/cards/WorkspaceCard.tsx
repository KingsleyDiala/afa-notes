'use client';
import React from "react";
import { Avatar } from "@mantine/core";
import { IoIosArrowForward } from "react-icons/io";
import { LoggedInUserType } from "@/types";
import Image from "next/image";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ApiCore } from "@/helpers/api/apiCore";
import { useRedux } from "@/helpers/hooks";
import { setLoading } from "@/redux/loading/LoadingReducer";

const Workspace: React.FC<{ workspace: LoggedInUserType }> = ({ workspace }) => {
  const router = useRouter();
  const api = new ApiCore();
  const { dispatch } = useRedux();

  // Handle submit workspace
  const handleSubmitWorkspace = () => {
    dispatch(setLoading(true));
    toast.loading("Redirecting to dashboard...");
    const timeout = setTimeout(async () => {
      try {
        console.log({
          userId: workspace.personalInfo?.userId,
          companyId: workspace.personalInfo?.companyId,
        });
        // Get refreshToken
        const getRefreshToken = await api.create("auth/login/switch-workspace", {
          userId: workspace.personalInfo?.userId,
          companyId: workspace.personalInfo?.companyId,
        });
        const refreshToken: string = getRefreshToken.data.refreshToken;

        console.log(refreshToken);
        

        router.push("/dashboard");
        dispatch(setLoading(false));
      } catch (error) {
        toast.error("Something went wrong");
        dispatch(setLoading(false));
      }
    }, 500);

    return () => clearTimeout(timeout);
  };

  return (
    <div
      className="group cursor-pointer bg-[#EFEFEF] relative w-full h-[70px] rounded-md md:hover:bg-accent transition-all duration-[.2s] ease-in-out flex items-center px-2 gap-2 sm:w-full sm:gap-x-3 sm:px-4 sm:max-w-[648px] sm:h-[80px] md:h-[100px] active:scale-[0.98]"
    >
      <div className="md:w-[60px] md:h-[60px] rounded-full overflow-hidden relative">
        <Image
          sizes="60px"
          src={workspace.businessInfo?.businessProfileImage?.imageURL as string}
          className="w-full h-auto"
          alt={
            workspace.businessInfo?.businessProfileImage?.filename ||
            "Profile photo"
          }
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="flex flex-col justify-between gap-y-2">
        <p className="text-[11px] text-black font-[600] xs:text-[13px] sm:text-[15px] md:text-[20px] group-hover:text-light">
          {workspace.businessInfo?.businessName.toUpperCase()}
        </p>
        <div className="flex items-center gap-x-2">
          <Avatar.Group spacing={"xs"} variant="transparent">
            {workspace.users?.slice(0, 5).map(
              (
                user,
                index // Only take the first 5 users
              ) => (
                <div
                  key={index}
                  className="md:w-[20px] md:h-[20px] rounded-full overflow-hidden relative"
                >
                  <Image
                    src={user.image.imageURL}
                    className="w-full h-auto"
                    alt={user.image.filename || "Profile photo"}
                    layout="fill"
                    objectFit="cover"
                    quality={1}
                  />
                </div>
              )
            )}
          </Avatar.Group>
          <p className="text-textBody text-[10px] group-hover:text-light">
            {workspace.users?.length} members
          </p>
        </div>
      </div>
      <div className="absolute right-3">
        <IoIosArrowForward
          size={18}
          className="text-accent group-hover:text-light"
        />
      </div>
    </div>
  );
};

export default Workspace;

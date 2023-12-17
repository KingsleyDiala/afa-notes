'use client';
import React from "react";
import { IoIosArrowForward } from "react-icons/io";
import { LoggedInUserType } from "@/types";
import Image from "next/image";
import { toast } from "sonner";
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
    <div className="group cursor-pointer bg-[#EFEFEF] relative w-full h-[75px] rounded-md md:hover:bg-accent transition-all duration-[.2s] ease-in-out flex items-center px-2 gap-2 sm:w-full sm:gap-x-3 sm:px-4 sm:max-w-[648px] sm:h-[80px] md:h-[100px] active:scale-[0.98]">
      <Image
        priority
        width={40}
        height={40}
        src={workspace.businessInfo?.businessProfileImage?.imageURL as string}
        className="rounded-full md:h-[60px] md:w-[60px]"
        alt={
          workspace.businessInfo?.businessProfileImage?.filename ||
          "Profile photo"
        }
        />
      <div className="flex flex-col justify-between gap-y-2">
        <p className="text-[13px] text-black opacity-80 font-[600] xs:text-[13px] sm:text-[15px] md:text-[20px] md:group-hover:text-light">
          {workspace.businessInfo?.businessName}
        </p>
        <div className="flex items-center gap-x-2">
          <div className="flex items-center space-x-[-8px] opacity-90">
            {workspace.users?.slice(0, 5).map(
              (
                user,
                index // Only take the first 5 users
              ) => (
                  <Image
                    key={index}
                    src={user.image.imageURL}
                    className="rounded-full ring-2 ring-primary"
                    alt={user.image.filename || "Profile photo"}
                    width={20}
                  height={20}
                  priority
                  />
              )
            )}
          </div>
          <p className="text-textBody text-[11px] md:group-hover:text-light">
            {workspace.users?.length} members
          </p>
        </div>
      </div>
      <div className="absolute right-3">
        <IoIosArrowForward
          size={18}
          className="text-accent md:group-hover:text-light"
        />
      </div>
    </div>
  );
};

export default Workspace;

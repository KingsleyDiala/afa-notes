'use client';
// Hooks
import { useRedux } from '@/helpers/hooks';

// Components
import Profile from '@/components/Dashboard/forms/profile';
import { ComponentOverlay } from '@/components/Landing/overlays';
import ProfilePicture from '@/components/Dashboard/forms/ProfilePicture';



const Page = () => {
  const {selector} = useRedux();
  const user = selector(state => state.App.Auth.loggedInUser);
  return (
    <div className=" w-[100%] bg-primary flex items-center justify-center rounded-xl sm:px-3 h-fit">
      <div className="flex flex-col justify-center items-center w-[95%] py-[30px] gap-y-10 sm:items-start sm:py-[40px] h-fit">
        <div className="flex flex-col items-center justify-center gap-y-7 sm:items-start ">
          <div className="text-center sm:text-start w-full">
            <h2 className="text-[20px] font-[700] mb-2 xs:text-[26px] sm:text-[25px]">
              Profile Settings
            </h2>
            <p className="text-[12px] xs:text-[17px] opacity-70">
              Manage your account and profile information.
            </p>
          </div>
          <ProfilePicture imageUrl={user?.personalInfo?.image.imageURL as string} />
        </div>

        {/* CONDITIONALLY RENDER THE PROFILE FORM */}
        {/* FORM */}
        {user ? (
          <div className="w-full max-w-[1000px]">
            <Profile />
          </div>
        ) : (
          <div className="relative w-full h-[200px]">
            <ComponentOverlay visible={true} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Page;

'use client'
// Hooks
import { useSession } from 'next-auth/react';
import { useRedux } from '@/helpers/hooks';

// Components
import Image from 'next/image';
import { ButtonOutlineIcon } from '@/components/Dashboard/buttons';
import Profile from '@/components/Dashboard/forms/profile';
import { ChangeProfilePicture } from '@/components/Dashboard/buttons';
import { ComponentOverlay } from '@/components/Landing/overlays';
import Transition from '@/components/Dashboard/animations/Transition';
import Notification from '@/components/Dashboard/notifications/Notification';

// Assets
import profile from '../../public/images/dashboard/profile/Avatar__64.png';
import { BsTrash } from 'react-icons/bs';
import { BiSolidUser } from 'react-icons/bi';


const Page = () => {
  const { data: session } = useSession();
  const {selector} = useRedux();
  const user = selector(state => state.App.Auth.loggedInUser);
  console.log(`DATA: ${user}`)
  const success = selector((state) => state.App.Notification.success);
  const warning = selector((state) => state.App.Notification.warning);
  const error = selector((state) => state.App.Notification.error);

  return (
    <div className=" w-[100%] bg-primary flex items-center justify-center rounded-xl sm:px-3 ">
      <div className="flex flex-col justify-center items-center w-[95%] py-[30px] gap-y-10 sm:items-start sm:py-[40px]">
        <div className="flex flex-col items-center justify-center gap-y-7 sm:items-start ">
          <div className="text-center sm:text-start w-full">
            <h2 className="text-[20px] font-[700] mb-2 xs:text-[26px] sm:text-[25px]">
              Profile Settings
            </h2>
            <p className="text-[12px] xs:text-[17px] opacity-70">
              Manage your account and profile information.
            </p>
          </div>

          <div className="flex flex-col items-center gap-y-7 justify-center sm:items-start sm:mt-3">
            <div className="h-[130px] w-[130px] rounded-full relative overflow-hidden flex justify-center items-center bg-gray-light">
              {session?.user?.image ? (
                <Image
                  src={session?.user?.image || profile}
                  alt="Profile Picture"
                  width={130}
                  height={130}
                  priority
                />
              ) : (
                <BiSolidUser size={80} className="opacity-[0.8]" />
              )}
            </div>
            <div className="flex gap-x-3 items-center w-full justify-center sm:justify-start">
              <div>
                <ChangeProfilePicture />
              </div>
              <ButtonOutlineIcon
                link="#"
                label="Delete"
                icon={<BsTrash size={16} />}
              />
            </div>
            <p className="text-center text-[12px] xs:text-[17px]  sm:text-left sm:text-[17px] opacity-80">
              Add a picture, recommended size: 256x256
            </p>
          </div>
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

      <div
        key={"key"}
        className="w-fit h-fit flex flex-col justify-end space-y-4 fixed bottom-6 right-6 z-50"
      >
        {/* RENDER SUCCESS NOTIFICATION */}
        {success.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={200}
            exitDuration={1000}
            key={index}
            forNotification={true}
          >
            <Notification
              variant="success"
              message={item?.message}
              title={item?.title}
            />
          </Transition>
        ))}

        {/* RENDER ERROR NOTIFICATION */}
        {error.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={200}
            exitDuration={1000}
            key={index}
            forNotification={true}
          >
            <Notification
              variant="error"
              message={item?.message}
              title={item?.title}
            />
          </Transition>
        ))}

        {/* RENDER WARNING NOTIFICATION */}
        {warning.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={200}
            exitDuration={1000}
            key={index}
            forNotification={true}
          >
            <Notification
              variant="warning"
              message={item?.message}
              title={item?.title}
            />
          </Transition>
        ))}
      </div>
    </div>
  );
}

export default Page;

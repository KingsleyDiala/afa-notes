import options from '../api/auth/[...nextauth]/options';

// Hooks
import { getServerSession } from 'next-auth';

// Components
import Image from 'next/image';
import { ButtonOutlineIcon, FileButton } from '@/components/Dashboard/buttons';
import Profile from '@/components/Dashboard/forms/profile';
import {ChangeProfilePicture} from '@/components/Dashboard/buttons';

// Assets
import profile from '../../public/images/dashboard/profile/Avatar__64.png';
import { BsTrash } from 'react-icons/bs';
import { redirect } from 'next/navigation';

// Helper


const Page = async () => {
  const session = await getServerSession(options);

  if (!session) {
    redirect('/login');
  }

  return (
    <div className=" w-[100%] bg-primary flex items-center justify-center rounded-xl sm:px-3 ">
      <div className="flex flex-col justify-center items-center w-[95%] py-[30px] gap-y-10 sm:items-start sm:py-[40px]">
        <div className="flex flex-col items-center justify-center gap-y-7 sm:items-start ">
          <div className="text-center sm:text-start w-full">
            <h2 className="text-[20px] font-[700] mb-2 xs:text-[26px] sm:text-[25px]">
              Profile Settings
            </h2>
            <p className="text-[12px] xs:text-[17px] opacity-70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="flex flex-col items-center gap-y-7 justify-center sm:items-start sm:mt-3">
            <div className="h-[130px] w-[130px] rounded-full relative overflow-hidden flex justify-center items-center">
              {session?.user ? (
                <Image
                  src={session?.user?.image || profile}
                  alt="Profile Picture"
                  width={130}
                  height={130}
                  priority
                />
              ) : null}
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

        {/* FORM */}
        <div className="w-full max-w-[1000px]">
          <Profile />
        </div>
      </div>
    </div>
  );
}

export default Page;

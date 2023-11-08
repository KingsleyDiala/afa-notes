'use client'
import React, {useState, useRef, ChangeEvent, useEffect} from 'react';
import Image from 'next/image';
import { ButtonOutlineIcon } from '@/components/Dashboard/buttons';
import { BsTrash } from 'react-icons/bs';
import { BiSolidUser } from 'react-icons/bi';
import { ApiCore } from '@/helpers/api/apiCore';
import { toast } from 'sonner';
import {HiOutlineCamera} from 'react-icons/hi';
import { setLoggedInUser } from '@/redux/Auth/AuthReducer';
import { useRedux } from "@/helpers/hooks";


// Instantiate ApiCore
const api = new ApiCore();

const ProfilePicture: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const { selector, dispatch } = useRedux();

  // Set the image to the imageUrl prop
  useEffect(() => {
    setImage(imageUrl);
  }, [imageUrl]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    // Display the selected image in the browser
    const file = event.target.files?.[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      setImage(e.target?.result as string);
      setSelectedFile(file || null);
    };
    reader.readAsDataURL(file as Blob);
  };

  const openFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileUpload = async () => {
    // Upload the file to the server
    if (selectedFile) {
      const formData = new FormData();
      formData.append("newProfileImage", selectedFile);
      // Upload the file to the server  and update the image
      const endpoint = "/auth/profile/image";
      const response: any = await api.update(endpoint, formData);

      if (response.status === 200) {
        // Update redux store
        dispatch(setLoggedInUser(response.data.data));
        toast.success(response.data.message);
      }
      else {
        toast.error(response);
      };
    };
  };

  return (
    <div className="flex flex-col items-center gap-y-7 justify-center sm:items-start sm:mt-3 transition-all duration-[.2s] ease-in-out">
      <div
        onClick={openFileInput}
        className="h-[130px] w-[130px] rounded-full relative overflow-hidden flex justify-center items-center cursor-pointer bg-gray-light"
      >
        {image ? (
          <Image
            src={image as string}
            alt="Profile Picture"
            width={130}
            height={130}
            priority={true}
          />
        ) : (
          <BiSolidUser size={80} className="opacity-[0.8]" />
        )}
        <div className="w-full absolute bottom-0 h-[50%] flex justify-center items-center bg-rgb(255, 197, 172) z-10">
          <HiOutlineCamera size={30} className="mb-2 text-accent" />
        </div>
      </div>
      <div className="flex gap-x-3 items-center w-full justify-center sm:justify-start">
        <div>
          <button
            onClick={handleFileUpload}
            className="border-[2px] border-solid border-accent text-md bg-accent px-4 xs:px-6 py-2 xs:py-3 rounded-md text-primary shadow-s md:hover:bg-opacity-0 md:hover:text-accent transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:px-8 lg:py-4 sm:px-7 sm:py-3 hover:bg-opacity-0 hover:text-accent"
          >
            Upload Picture
          </button>
          <input
            ref={fileInputRef}
            className="hidden"
            type="file"
            accept="image/png,image/jpeg,image/jpg"
            onChange={handleFileChange}
          />
        </div>
        <ButtonOutlineIcon
          link="#"
          label="Delete"
          icon={<BsTrash size={16} />}
        />
      </div>
      <p className="text-center text-[12px] xs:text-[17px]  sm:text-left sm:text-[17px] opacity-80">
        Add a picture, recommended size: 5 MB
      </p>
    </div>
  );
}

export default ProfilePicture;

function dispatch(arg0: { payload: import("../../../types").LoggedInUserType; type: "User/setLoggedInUser"; }) {
    throw new Error('Function not implemented.');
}

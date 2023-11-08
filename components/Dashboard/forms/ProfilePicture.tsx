'use client'
import React, {useState, useRef, ChangeEvent, useEffect} from 'react';
import Image from 'next/image';
import { DeleteImage } from '../buttons';
import { BiSolidUser } from 'react-icons/bi';
import { ApiCore } from '@/helpers/api/apiCore';
import { toast } from 'sonner';
import { ComponentOverlay } from '@/components/Landing/overlays';
import { useRedux } from '@/helpers/hooks';
import { setLoggedInUser } from '@/redux/Auth/AuthReducer';
import { FaCamera } from 'react-icons/fa';


// Instantiate ApiCore
const api = new ApiCore();

const ProfilePicture: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { dispatch, } = useRedux();
  const [key, setKey] = useState<number>(0);

  // Set the image to the imageUrl prop
  useEffect(() => {
    setImage(imageUrl + `?${key}`);
    setKey(Date.now());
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
      setLoading(true);
      const loadingNotification = toast.loading("Uploading image...", { duration: 100000 });
      const formData = new FormData();
      formData.append("newProfileImage", selectedFile);
      // Upload the file to the server  and update the image
      const endpoint = "/auth/profile/image";
      const response: any = await api.update(endpoint, formData);

      if (response.status === 200) {
        toast.success("Profile picture updated successfully");
        setSelectedFile(null);
        dispatch(setLoggedInUser(response.data.data));
      } else if (response === "Network Error") {
        toast.warning("Image too large. Please choose another image.");
        console.log(response);
      } else {
        toast.error("An error occurred while updating your profile picture");
        console.log(response);
      }
      setLoading(false);
      toast.dismiss(loadingNotification);
    } else {
      toast.info("Please select an image to upload");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-y-7 justify-center sm:items-start sm:mt-3 transition-all duration-[.2s] ease-in-out">
      <div
        onClick={openFileInput}
        className="h-[130px] w-[130px] rounded-full relative overflow-hidden flex justify-center items-center cursor-pointer bg-gray-light ring-1 ring-gray"
      >
        <div className="upload w-full absolute bottom-0 h-full flex justify-center items-center bg-gray z-10 bg-opacity-40 opacity-0 hover:opacity-100 transition-all duration-200 ease-in-out">
          <FaCamera size={40} className=" text-primary" />
        </div>
        <ComponentOverlay visible={loading} />
        {image !== "undefined?0" && image !== null ? (
          <Image
            key={key}
            src={image as string}
            alt="Profile Picture"
            width={130}
            height={130}
            priority={true}
            blurDataURL={image as string}
            placeholder="blur"
          />
        ) : (
          <BiSolidUser size={80} className="opacity-[0.8]" />
        )}
      </div>
      <div className="flex gap-x-3 items-center w-full justify-center sm:justify-start">
        <div>
          <button
            disabled={loading}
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
        <DeleteImage
          loading={loading}
          setLoading={setLoading}
          image={selectedFile}
        />
      </div>
      <p className="text-center text-[12px] xs:text-[17px]  sm:text-left sm:text-[17px] opacity-80">
        Add a picture, recommended size: 256x256
      </p>
    </div>
  );
}

export default ProfilePicture;
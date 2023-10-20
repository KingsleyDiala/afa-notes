'use client';
import React, { useState, ChangeEvent, useRef } from 'react';


const ChangeProfilePicture = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    console.log(event.target.files);
    return setSelectedFile(file || null);
  };

  const openFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    };
  };

  return (
    <>
      <button onClick={openFileInput} className="border-[2px] border-solid border-accent text-md bg-accent px-4 xs:px-6 py-2 xs:py-3 rounded-md text-primary shadow-s md:hover:bg-opacity-0 md:hover:text-accent transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:px-8 lg:py-4 sm:px-7 sm:py-3 hover:bg-opacity-0 hover:text-accent">
        Upload Picture
      </button>
      <input
        className='hidden'
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg"
        onChange={handleFileChange}
      />
    </>
  );
};

export default ChangeProfilePicture;

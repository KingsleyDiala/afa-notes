import React from "react";
import { BsTrash } from "react-icons/bs";
import { toast } from "sonner";
import { useRedux } from "@/helpers/hooks";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";
import { ApiCore } from "@/helpers/api/apiCore";
import { useDisclosure } from "@mantine/hooks";
import { Modal } from "@mantine/core";

interface Props {
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  loading: boolean;
  image: File | null;
}

const DeleteImage: React.FC<Props> = ({ setLoading, loading, image }) => {
  const { dispatch } = useRedux();
  const api = new ApiCore();
  const [opened, { open, close }] = useDisclosure(false);

  const handleDelete = async () => {
    // Delete the image from the server
    setLoading(true);
    const loadingNotification = toast.loading("Deleting image...", {
      duration: 100000,
    });

    // Upload the file to the server  and update the image
    const endpoint = "/auth/profile/image";
    const response: any = await api.delete(endpoint);
    if (response.status === 200) {
      toast.success("Profile picture deleted successfully");
      dispatch(setLoggedInUser(response?.data?.data));
      close();
    } else {
      toast.error("An error occurred while deleting your profile picture");
      console.log(response);
    }
    toast.dismiss(loadingNotification);
    setLoading(false);
  };

  return (
    <div>
      <button
        onClick={open}
        className={`flex items-center justify-center px-[10px] xs:px-[25px] py-[10px] xs:py-[14px] sm:py-3 sm:px-7 lg:py-4 lg:px-10 bg-primary border-[1px] border-[rgba(0,0,0,.5)] text-center text-[10px] sm:text-[16px] gap-x-[5px] sm:gap-x-[10px] font-[550] rounded-md md:hover:transform xs:text-[14px] xs:w-fit transition-all duration-[.2s] ease-in min-w-[85px]`}
      >
        {<BsTrash size={20} />}
        <p>Delete</p>
      </button>
      <Modal
        opened={opened}
        onClose={close}
        size={"auto"}
        withCloseButton={false}
        centered
        radius={"md"}
        className="overflow-hidden"
      >
        <div className="bg-primary py-4 w-[90vw] h-fit sm:p-6 md:py-7 sm:w-[400px] flex flex-col items-center relative justify-center gap-y-4 overflow-hidden">
          <h3 className="font-[500] text-center text-[17px] xs:text-[18px] sm:text-[20px] opacity-90">
            Are you sure you'd like to proceed?
          </h3>
          <div className="flex flex-col items-center justify-center gap-y-3 w-[100px]">
            <button
              disabled={loading}
              onClick={handleDelete}
              className=" w-[200px] xs:w-[300px] sm:w-[360px] md:w-[380px] m-0 flex items-center justify-center border-[1px] border-solid border-accent text-md bg-accent py-2 xs:py-4 rounded-md gap-x-[5px] sm:gap-x-[10px] text-primary shadow-s md:hover:bg-opacity-0 md:hover:text-accent transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:py-4  hover:bg-opacity-0 hover:text-accent"
            >
              {<BsTrash size={20} />}
              Delete
            </button>

            <button
              onClick={close}
              className={`w-[200px] xs:w-[300px] sm:w-[360px] md:w-[380px] p-0 m-0 flex items-center justify-center border-[1px] border-solid border-accent text-md bg-primary  py-2 xs:py-4 rounded-md gap-x-[5px] sm:gap-x-[10px] text-accent shadow-s md:hover:bg-opacity-0 md:hover:text-accent transition-all duration-[.2s] ease-in active:transform active:scale-[.95]  lg:py-4  hover:bg-opacity-0 hover:text-accent`}
            >
              <p>Cancel</p>
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DeleteImage;

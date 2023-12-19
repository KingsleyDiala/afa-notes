import React, { useState, useEffect } from "react";
import { RadioGroup } from "@headlessui/react";
import { AiOutlineArrowRight } from "react-icons/ai";
import { useRedux } from "@/helpers/hooks";

import { ApiCore } from "@/helpers/api/apiCore";
import { useDisclosure } from "@mantine/hooks";
import { Modal } from "@mantine/core";
import { toast } from "sonner";
import { setLoggedInUser } from "@/redux/Auth/AuthReducer";
import {makePayment} from "@/components/Dashboard/layouts/widgets/flutterwaves";

const plans = [
  {
    name: "AFA Free",
    planId: "afa_free",
    price: "0",
    showCancelButton: false,
  },
  {
    name: "AFA Plus",
    planId: "afa_plus",
    price: "4.75",
    showCancelButton: true,
  },
  {
    name: "AFA Business",
    planId: "afa_business",
    price: "7.25",
    showCancelButton: true,
  },
  {
    name: "AFA Enterprise",
    planId: "afa_enterprise",
    price: "10.45",
    showCancelButton: true,
  },
];

interface Props {}

const MyComponent: React.FC<Props> = (
    {
      /* Destructure props here */
    }
) => {

  const { dispatch, selector } = useRedux();

  // Get logged in user
  const user: any = selector((state) => state.App.Auth.loggedInUser);

  // Check if card is tokenized
  const isCardTokenized: string = user?.payment?.isCardTokenized;

  // user role
  const userRole = user?.personalInfo?.role;

  const api = new ApiCore();

  const currentPlan: string = user?.payment?.billingInfo?.billingId?.planId;
  const currentPlanPrice: number = user?.payment?.billingInfo?.billingId?.amount;

  const [selectedPlan, setSelectedPlan] = useState<string>(user?.payment?.billingInfo?.billingId?.planId);
  const [loading, setLoading] = useState<boolean>(false);

  // Subscription confirmation modal
  const [
    confirmationOpen,
    { open: openConfirmation, close: closeConfirmation },
  ] = useDisclosure(false);
  // Cancel subscription confirmation modal
  const [
    confirmCancel,
    { open: openCancelConfirmation, close: closeCancelConfirmation },
  ] = useDisclosure(false);
  // Plan to change
  const [planToChange, setPlanToChange] = useState<string>("afa_free");

  const promptChangeConfirmation = (newPlan: string) => {
    if (userRole === "superadmin" || userRole === "admin") {
      // new Plan === plan name
      setPlanToChange(newPlan);
      // Open confirmation modal
      openConfirmation();
    } else {
      toast.error("You do not have permission to change the plan.");
    }
  };

  // Update current subscription
  const confirmChange = async () => {
    const currentSubscription = user?.payment?.billingInfo?.billingId?.planId;
    if (userRole === "superadmin" || userRole === "admin") {
      if (isCardTokenized) {
        toast.loading("Updating plan...", { duration: 1000 });
        const timeout = setTimeout(async () => {
          try {
            // Send data to server
            const url = "/auth/subscription/update/";
            const data = {
              newPlan: planToChange,
            };

            // Send data to server
            const response: any = await api.update(url, data);

            if (response.status === 200) {
              dispatch(setLoggedInUser(response?.data?.data));
              setSelectedPlan(planToChange);

              // Display notification
              toast.success(response?.data?.message);

              // close modal
              closeConfirmation();
            } else {
              setSelectedPlan(currentSubscription);
              setPlanToChange(currentSubscription);
              // Display notification
              toast.warning(response);

              // close modal
              closeConfirmation();
            }
          } catch (error) {
            toast.error("Something went wrong");
          }
          setLoading(false);
        }, 500);

        return () => clearTimeout(timeout);
      } else {
        setSelectedPlan(selectedPlan);
        setPlanToChange(selectedPlan);
        makePayment({
          personalEmail: user?.personalInfo?.email,
          personalFullName: user?.personalInfo?.fullname,
          personalPhoneNumber: user?.personalInfo?.personalNumber,
          planId: selectedPlan
        });
      }
    } else {
      toast.error("You do not have permission to change the plan.");
    }
    closeConfirmation();
  };

  const cancelSubscription = async () => {
    if (userRole === "superadmin" || userRole === "admin") {
      const timeout = setTimeout(async () => {
        try {
          // Send data to server
          const url = "/auth/subscription/cancel/";

          // Send data to server
          const response: any = await api.update(url, {});

          if (response.status === 200) {
            // Update redux store
            dispatch(setLoggedInUser(response?.data?.data));

            // Display notification
            toast.success(response?.data?.message);

            // close modal
            closeCancelConfirmation();
          } else {
            // Display notification
            toast.error(response);
          }
        } catch (error) {
          toast.error("Something went wrong");
        }
        setLoading(false);
      }, 500);

      return () => clearTimeout(timeout);
    } else {
      toast.error("You do not have permission to change the plan.");
    }
    closeConfirmation();
  };

  // Reactivate canceled subscription
  const reactivateSubscription = async () => {
    // Display loading toast
    toast.loading("Activating subscription...", { duration: 1000 });
    // current user role

    if (userRole === "superadmin" || userRole === "admin") {
      // Check if card is tokenized
      if (isCardTokenized) {
        const timeout = setTimeout(async () => {
          try {
            // Send data to server
            const url = "/auth/subscription/activate/";

            // Send data to server
            const response: any = await api.update(url, {});

            if (response.status === 200) {
              // Update redux store
              dispatch(setLoggedInUser(response?.data?.data));

              // Display notification
              toast.success(response?.data?.message);

              // close modal
              closeConfirmation();
            } else {
              // Display notification
              toast.error(response);
            }
          } catch (error) {
            toast.error("Something went wrong");
          }
          setLoading(false);
        }, 500);

        return () => clearTimeout(timeout);
      } else {
        console.log(`Data: ${currentPlan} \t ${planToChange}`)
        makePayment({
          personalEmail: user?.personalInfo?.email,
          personalFullName: user?.personalInfo?.fullname,
          personalPhoneNumber: user?.personalInfo?.personalNumber,
          planId: planToChange?.toString()
        });
        setSelectedPlan(planToChange);
        setPlanToChange(planToChange);
      }
    } else {
      toast.error("You do not have permission to change the plan.");
    }
    closeConfirmation();
  };

  const handleCancelSubscriptionClick = () => {
    // check if user authorized to cancel subscription
    if (userRole === "superadmin" || userRole === "admin") {
      cancelSubscription();
    } else {
      toast.error("You do not have permission to change the plan.");
    }
  };

  useEffect(() => {
    // Set selected plan to current plan
    setSelectedPlan(user?.payment?.billingInfo?.billingId?.planId)

    // Dynamically load the Flutterwave script when the component mounts
    const script = document.createElement("script");
    script.src =
        "https://api.ravepay.co/flwv3-pug/getpaidx/api/flwpbf-inline.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
      <div className="flex flex-col gap-y-5 items-start justify-center w-[100%] h-fit px-3 md:px-7 py-10 bg-primary rounded-2xl">
        <h3 className="font-[600] text-[22px] text-left">Current Plan</h3>
        <RadioGroup
            value={currentPlan}
            onChange={(value) => promptChangeConfirmation(value)}
            className={"w-full"}
        >
          <RadioGroup.Label className="sr-only">Plan</RadioGroup.Label>
          <div className="space-y-2 w-[100%] relative flex flex-col gap-y-2 md:flex-row md:gap-x-3 lg:items-center md:flex-wrap">
            {plans.map((plan: any) => (
                <RadioGroup.Option
                    key={plan.planId}
                    value={plan.planId}
                    className={({ active, checked }) =>
                        `w-full
                  ${checked ? "ring-[2.5px] ring-accent" : "bg-white"}
                    relative flex cursor-pointer rounded-lg px-3 h-[80px] xs:h-[90px] shadow-[0px_0px_15px_0px_rgba(0,0,0,0.1)] focus:outline-none ${
                            checked
                                ? "lg:w-[35%] md:min-w-[320px] "
                                : "lg:w-[20%] md:min-w-[200px]"
                        }`
                    }
                >
                  {({ active, checked }) => (
                      <>
                        <div className="flex w-[100%] items-center justify-between">
                          <div className="flex items-center w-full">
                            <div className="text-sm w-full flex flex-col gap-y-2 xs:gap-y-3 h-full">
                              <RadioGroup.Label
                                  as="p"
                                  className={`font-[700] text-[15px] xs:text-[19px]`}
                              >
                                {plan.name}
                              </RadioGroup.Label>
                              <RadioGroup.Description
                                  as="span"
                                  className={
                                    "flex items-center justify-between h-[40px] sm:h-[60px"
                                  }
                              >
                                {checked ? (
                                    <p
                                        className="text-[11px] xs:text-[15px] text-accent underline cursor-pointer"
                                        onClick={() =>
                                            user?.payment?.isSubscriptionActive
                                                ? openCancelConfirmation()
                                                : openConfirmation()
                                        }
                                    >
                                      {user?.payment?.isSubscriptionActive === true
                                          ? "Cancel Subscription"
                                          : "Reactivate Subscription"}
                                    </p>
                                ) : (
                                    <p className=" font-[800] text-accent text-[15px] cursor-pointer opacity-80 xs:text-[20px]">
                                      ${plan.price}
                                    </p>
                                )}

                                {checked ? (
                                    <p
                                        className={`px-3 py-1 rounded-full text-[10px] xs:text-[13px] font-[600] transition-all duration-200 ease-in-out cursor-pointer ${
                                            user?.payment?.isSubscriptionActive
                                                ? "bg-accent text-primary"
                                                : "bg-gray text-primary"
                                        }`}
                                    >
                                      {user?.payment?.isSubscriptionActive === true
                                          ? "Currently active"
                                          : "Currently inactive"}
                                    </p>
                                ) : (
                                    <p className="text-accent text-[12px] xs:text-[15px] underline flex justify-center items-center gap-x-1 transition-all duration-200 ease-in-out">
                                      {Math.floor(currentPlanPrice) > Math.floor(plan.price)
                                          ? "Downgrade Now "
                                          : "Upgrade Now "}
                                      <AiOutlineArrowRight className="text-[13px] xs:text-[15px]" />
                                    </p>
                                )}
                              </RadioGroup.Description>
                            </div>
                          </div>
                        </div>
                      </>
                  )}
                </RadioGroup.Option>
            ))}
          </div>
        </RadioGroup>

        <Modal
            opened={confirmationOpen}
            onClose={closeConfirmation}
            size={"md"}
            withCloseButton={false}
            centered
            radius={"md"}
            className="overflow-hidden"
        >
          <div className="bg-primary py-4 h-fit sm:p-6 md:py-7 sm:w-[400px] flex flex-col items-center relative justify-center gap-y-4 overflow-hidden">
            <h3 className="font-[500] text-center text-[17px] xs:text-[18px] sm:text-[20px] opacity-90">
              Your plan will be changed to{" "}
              {planToChange?.toUpperCase().split("_").join(" ") ||
                  selectedPlan?.toUpperCase().split("_").join(" ")}
            </h3>
            <div className="flex flex-col items-center justify-center gap-y-3 w-full">
              <button
                  onClick={() =>
                      user?.payment?.isSubscriptionActive
                          ? confirmChange() : reactivateSubscription()
                  }
                  className="w-full md:w-[380px] flex items-center justify-center border-[1px] border-solid border-accent text-md bg-primary py-2 xs:py-4 rounded-md gap-x-[5px] sm:gap-x-[10px] text-accent shadow-s transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:py-4 "
              >
                Accept
              </button>
              <button
                  onClick={closeConfirmation}
                  className="w-full md:w-[380px] flex items-center justify-center border-[1px] border-solid border-accent text-md bg-accent py-2 xs:py-4 rounded-md gap-x-[5px] sm:gap-x-[10px] text-primary shadow-s  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:py-4 "
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>

        <Modal
            opened={confirmCancel}
            onClose={closeCancelConfirmation}
            size={"md"}
            withCloseButton={false}
            centered
            radius={"md"}
            className="overflow-hidden"
        >
          <div className="bg-primary py-4 h-fit sm:p-6 md:py-7 sm:w-[400px] flex flex-col items-center relative justify-center gap-y-4 overflow-hidden">
            <h3 className="font-[500] text-center text-[17px] xs:text-[18px] sm:text-[20px] opacity-90">
              Your plan will be cancelled
            </h3>
            <div className="flex flex-col items-center justify-center gap-y-3 w-full">
              <button
                  onClick={handleCancelSubscriptionClick}
                  className="w-full md:w-[380px] flex items-center justify-center border-[1px] border-solid border-accent text-md bg-primary py-2 xs:py-4 rounded-md gap-x-[5px] sm:gap-x-[10px] text-accent shadow-s transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:py-4 "
              >
                Accept
              </button>
              <button
                  onClick={closeCancelConfirmation}
                  className="w-full md:w-[380px] flex items-center justify-center border-[1px] border-solid border-accent text-md bg-accent py-2 xs:py-4 rounded-md gap-x-[5px] sm:gap-x-[10px] text-primary shadow-s  transition-all duration-[.2s] ease-in active:transform active:scale-[.95] lg:py-4 "
              >
                Cancel
              </button>
            </div>
          </div>
        </Modal>
      </div>
  );
};

export default MyComponent;
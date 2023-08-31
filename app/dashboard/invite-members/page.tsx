'use client';

import React from 'react';

// Components
import Invite from '@/components/Dashboard/forms/invite';
import Transition from '@/components/Dashboard/animations/Transition';
import Notification from '@/components/Dashboard/notifications/Notification';

// Hooks
import { useRedux } from '@/helpers/hooks';


const page = () => {
  const { selector } = useRedux();

  const success = selector((state) => state.App.Notification.success);
  const warning = selector((state) => state.App.Notification.warning);
  const error = selector((state) => state.App.Notification.error);

  return (
    <>
      <div className="min-h-[calc(100vh-120px)] bg-primary rounded-xl px-2 py-5 sm:px-5 sm:py-10 md:px-10">
        <div>
          <h4 className="font-[700] text-center text-[23px] mb-3 sm:text-[25px] sm:text-left">
            Invite Members
          </h4>
          <p className="text-[18px] text-textBody text-center mb-10 sm:text-[22px] sm:text-left">
            Add teammates by email
          </p>
          <Invite />
        </div>
      </div>
      <div className="w-fit h-fit flex flex-col justify-end space-y-4 fixed bottom-9 right-3 z-50">
        {/* RENDER SUCCESS NOTIFICATION */}
        {success.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={500}
            exitDuration={300}
            key={index}
          >
            <Notification variant="success" message={item?.message} />
          </Transition>
        ))}

        {/* RENDER ERROR NOTIFICATION */}
        {error.map((item, index) => (
          <Transition
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={500}
            exitDuration={300}
            key={index}
          >
            <Notification variant="error" message={item?.message} />
          </Transition>
        ))}

        {/* RENDER WARNING NOTIFICATION */}
        {warning.map((item, index) => (
          <Transition
            key={index}
            mounted={item?.notify || false}
            entryTransition={"slide-right"}
            duration={100}
            exitDuration={300}
          >
            <Notification
              key={index}
              variant="warning"
              message={item?.message}
            />
          </Transition>
        ))}
      </div>
    </>
  );
}

export default page;
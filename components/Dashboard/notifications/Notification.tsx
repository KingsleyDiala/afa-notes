'use client';
import React from 'react';
import { Notification as NotificationComponent } from "@mantine/core";
import { AiOutlineCheck } from 'react-icons/ai';
import { LiaTimesSolid } from 'react-icons/lia';
import { PiWarningCircle } from 'react-icons/pi';

enum Variant {
  success = 'success',
  error = 'error',
  warning = 'warning'
};

interface NotificationTypes {
  variant?: string;
  message?: string;
  title?: string;
};

const Notification = ({ variant, message, title }: NotificationTypes) => {

  const Success = () => (
    <NotificationComponent
      className="min-w-[200px] xs:min-w-[250px] sm:min-w-[250px] md:min-w-[300px]"
      icon={<AiOutlineCheck size="1.1rem" />}
      color="teal"
      title={title ? title : "Success!"}
    >
      {message}
    </NotificationComponent>
  );

  const Error = () => (
    <NotificationComponent
      className="min-w-[200px] xs:min-w-[250px] sm:min-w-[250px] md:min-w-[300px]"
      icon={<LiaTimesSolid size="1.1rem" />}
      title={title ? title : "Error!"}
      color="red"
    >
      {message}
    </NotificationComponent>
  );

  const Warning = () => (
    <NotificationComponent
      className="min-w-[200px] xs:min-w-[250px] sm:min-w-[250px] md:min-w-[300px]"
      icon={<PiWarningCircle size="1.1rem" />}
      title={title ? title : "Warning!"}
      color="yellow"
    >
      {message}
    </NotificationComponent>
  );

  return variant === Variant.success ? <Success /> : Variant.error ? <Error /> : <Warning />
}

export default Notification;
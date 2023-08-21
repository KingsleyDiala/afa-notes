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
  variant: string;
  message: string;
  title?: string;
};

const Notification = ({ variant, message, title }: NotificationTypes) => {

  const Success = () => (
    <NotificationComponent
      icon={<AiOutlineCheck size="1.1rem" />}
      color="teal"
      title={title ? title : "Success!"}
    >
      {message}
    </NotificationComponent>
  );

  const Error = () => (
    <NotificationComponent
      icon={<LiaTimesSolid size="1.1rem" />}
      title={title ? title : "Error!"}
      color="red"
    >
      {message}
    </NotificationComponent>
  );

  const Warning = () => (
    <NotificationComponent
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
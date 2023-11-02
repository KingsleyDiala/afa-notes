'use client';
import { LoadingOverlay } from "@mantine/core";
import { Transition } from "@headlessui/react";

const customLoader = (
  <svg
    width="54"
    height="54"
    viewBox="0 0 38 38"
    xmlns="http://www.w3.org/2000/svg"
    className=" stroke-accent"
    // stroke={DEFAULT_THEME.colors.blue[6]}
  >
    <g fill="none" fillRule="evenodd">
      <g transform="translate(1 1)" strokeWidth="2">
        <circle strokeOpacity=".5" cx="18" cy="18" r="18" />
        <path d="M36 18c0-9.94-8.06-18-18-18">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 18 18"
            to="360 18 18"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
      </g>
    </g>
  </svg>
);

interface OverlayProps {
  visible: boolean;
}

const ComponentOverlay = ({ visible }:OverlayProps) => {
  return (
    <Transition
      show={visible}
      enter="transition-opacity duration-200"
      enterFrom="opacity-0"
      enterTo="opacity-100"
      leave="transition-opacity duration-500"
      leaveFrom="opacity-100"
      leaveTo="opacity-0"
    >
      <LoadingOverlay loader={customLoader} visible={true} />
    </Transition>
  );
};

export default ComponentOverlay;

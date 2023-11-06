'use client'

import { useHover as Hover } from "@mantine/hooks";

const useHover = () => {
  const { hovered, ref } = Hover();

  return { hovered, ref }
};

export default useHover;
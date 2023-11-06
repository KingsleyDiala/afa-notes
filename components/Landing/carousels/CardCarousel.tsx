import { Carousel } from "@mantine/carousel";
import { useMediaQuery } from "@mantine/hooks";
import {
  useMantineTheme,
  rem,
} from "@mantine/core";
import React, {ReactNode} from "react";

interface CardCarouselProps {
  children: ReactNode[];
}

const CardCarousel: React.FC<CardCarouselProps> = ({ children }) => {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);


  return (
    <Carousel
      className="md:hidden"
      slideSize="50%"
      breakpoints={[{ maxWidth: "sm", slideSize: "100%", slideGap: rem(1) }]}
      slideGap="xl"
      align="start"
      slidesToScroll={mobile ? 1 : 2}
    >
      {children.map((item, index) => (
        <Carousel.Slide key={index}>
          {item}
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}

export default CardCarousel
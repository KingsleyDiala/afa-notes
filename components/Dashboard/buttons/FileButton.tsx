'use client'
import { useState } from "react";
import { FileButton as File, Button, Group, Text } from "@mantine/core";

// component
import { ButtonFilled } from ".";

export default function FileButton() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <>
      <Group position="center">
        <File onChange={setFile} accept="image/png,image/jpeg">
          {(props: any) => {
            return <ButtonFilled label="Upload Image" link="#" {...props} />
          }}
        </File>
      </Group>

      {file && (
        <Text size="sm" align="center" mt="sm">
          Picked file: {file.name}
        </Text>
      )}
    </>
  );
}

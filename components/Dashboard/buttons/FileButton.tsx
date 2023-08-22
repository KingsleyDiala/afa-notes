'use client'
import { useState } from "react";
import { FileButton as File, Group, Button } from "@mantine/core";

// component
import { ButtonFilled } from ".";

export default function FileButton() {
  const [file, setFile] = useState<File | null>(null);
  return (
    <>
      <Group position="center">
        <File onChange={setFile} accept="image/png,image/jpeg">
          {(props: any) => {
            return (
              <Button
                style={{
                  borderWidth: "2px",
                  borderStyle: "solid",
                  borderColor: "#EA4E43",
                  fontSize: "1rem",
                  backgroundColor: "#EA4E43",
                  padding: "0px 1.5rem",
                  borderRadius: "0.25rem",
                  color: "white",
                  boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.1)",
                  transition: "all 0.2s ease-in",
                  cursor: "pointer",
                  height: '50px'
                }}
                {...props}
              >
                Upload Image
              </Button>
            );
          }}
        </File>
      </Group>
    </>
  );
}

'use client';
import React, { ReactNode } from 'react';
import {
  Header as Topbar,
  Sidebar,
  MobileTopbar,
} from "@/components/Dashboard/layouts";

// Component
import { AppShell as Shell, Navbar, Header, MediaQuery } from "@mantine/core";

interface AppShellProps {
  children: ReactNode;
}


const AppShell: React.FC<AppShellProps> = ({children}) => {
  return (
    <div>
        <Shell
          navbarOffsetBreakpoint={"sm"}
          navbar={
            <Navbar
              width={{ base: 200 }}
              height={"100vh"}
              className="shadow-[0px_0px_20px_0px_rgba(0,0,0,0.1)] hidden md:block"
              zIndex={1}
              hiddenBreakpoint={"md"}
            >
              <Sidebar />
            </Navbar>
          }
          header={
            <Header fixed height={100}>
              <MobileTopbar />
              <Topbar />
            </Header>
          }
          styles={(theme) => ({
            main: {
              backgroundColor:
                theme.colorScheme === "dark"
                  ? theme.colors.dark[8]
                  : theme.colors.gray[0],
            },
          })}
        >
          <main className="bg-light md:py-6 md:px-5">{children}</main>
        </Shell>
    </div>
  );
}

export default AppShell;
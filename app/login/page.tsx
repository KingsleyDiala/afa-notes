import React from "react";
import { ApiCore } from "@/helpers/api/apiCore";
import options from "../api/auth/[...nextauth]/options";

// Components
import Image from "next/image";
import { Login as LoginForm } from "@/components/Landing/forms";
import { redirect } from "next/navigation";

// Hooks
import { getServerSession } from "next-auth";

import Link from "next/link";

// Assets
import logo from "../../public/images/afa-note-logo.png";
import { BiLogIn } from "react-icons/bi";

// Instantiate ApiCore
const api = new ApiCore();

// Check if user logged in before displaying page
// If user is logged in, redirect to dashboard

const Login = async () => {
  const session = await getServerSession(options);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <section className="bg-accent w-full min-h-[100vh] flex items-center justify-center">
      <div className="w-full h-full min-h-[100vh] bg-primary rounded-tr-[400px] relative flex flex-col justify-start items-center pb-[40px] xs:rounded-tr-[350px] sm:rounded-tr-[400px] md:rounded-tr-[500px] lg:rounded-tr-[600px] lg:pb-0">
        <div className="flex flex-col w-[90%] h-full">
          <div className="w-[120px] flex items-center justify-center h-[120px] bg-primary border-accent rounded-full border-[10px] absolute top-[50px] right-[20px] sm:right-[50px] md:right-[80px] md:top-[60px] md:w-[150px] md:h-[150px] md:border-[12px]">
            <BiLogIn size={65} />
          </div>
          <div className="relative w-[60px] h-[60px] mt-[10px] lg:absolute cursor-pointer">
            <Link href={"/"}>
              <Image width={100} height={100} src={logo} alt="Logo" />
            </Link>
          </div>
          <div className="lg: flex flex-col justify-center lg:min-h-[100vh] w-full lg:w-[80%] lg:ml-[5%]">
            <div className="mt-[100px] w-[90%] lg:mt-0">
              <h1 className="text-[32px] font-[700] sm:text-[43px]">
                Welcome Back
              </h1>
              <p className="text-[24px]">Work with email.</p>
            </div>
            <div className="mt-[30px] xs:mt-[50px] sm:w-[80%] sm:mt-[70px] md:w-[62%] max-w-[600px]">
              <LoginForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;

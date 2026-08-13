"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { logo } from "@/assets";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import { ArrowRight, Zap } from "lucide-react";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { Button } from "./button";

const Header = () => {
  return (
    <header className="fixed inset-x-0 top-0 left-0 z-50 w-full h-16 border-b border-white/10  backdrop-blur-md  ">
      <nav className=" common-container flex h-full  items-center justify-between w-full">
        <Link href={"/"} className=" inline-flex shrink-0 items-center p-0.5">
          <Image
            src={logo}
            alt="logo-image"
            className="h-50 w-full cover-full"
            priority
          />
        </Link>
        <NavigationMenu>
          <NavigationMenuList className={"w-full flex justify-between"}>
            <NavigationMenuItem className="inline-flex ">
              <NavigationMenuLink
                render={<Link href="/" />}
                className="px-3 py-2 text-lg font-medium text-white hover:text-white/70"
              >
                Projects
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem className="inline-flex ">
              <NavigationMenuLink
                render={<Link href="/" />}
                className="px-3 py-2 text-lg font-medium text-white hover:text-white/70"
              >
                service
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem className="inline-flex ">
              <NavigationMenuLink
                render={<Link href="/" />}
                className="px-3 py-2 text-lg font-medium text-white hover:text-white/70"
              >
                pricing
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <div className="credits p-2 flex gap-2 items-center">
          <div className="authenticationButton flex items-center">
            <Show when="signed-out">
              <div className="flex gap-2">
                <SignInButton mode="modal">
                  <Button
                    className="
                  bg-transparent
                  border border-blue-[#6c47ff]
                  text-white
                  rounded-full
                  font-medium
                  text-sm sm:text-base
                  h-10 sm:h-12
                  px-4 sm:px-5
                  cursor-pointer
                "
                    variant={"ghost"}
                  >
                    Sign In
                  </Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button
                    className="
                  bg-[#6c47ff]
                  text-white
                  rounded-full
                  font-medium
                  text-sm sm:text-base
                  h-10 sm:h-12
                  px-4 sm:px-5
                  cursor-pointer
                  active:scale-95
                "
                  >
                    Get Started
                    <ArrowRight className="h-9 w-9 opacity-40" />
                  </Button>
                </SignUpButton>
              </div>
            </Show>
            <Show when="signed-in">
              <div className="flex gap-2 p-2 mr-2 items-center bg-white/10 border-2 rounded-3xl">
                <Zap />
                3/40 Credits left today
              </div>
              <UserButton />
            </Show>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;

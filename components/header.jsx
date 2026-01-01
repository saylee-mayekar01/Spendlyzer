import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "./ui/button";
import { LayoutDashboard, PenBox, SplitIcon } from "lucide-react";
import { checkUser } from "@/lib/checkUser";

const Header = async () => {
  await checkUser();

  return (
    <div className="fixed top-0 w-full bg-black/20 backdrop-blur-md z-50 border-b">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <div className="conatiner flex items-center justify-between">
            <Image
              src={"/logo.png"}
              alt="logo"
              height={60}
              width={200}
              className="h-10 w-auto object-contain"
            />
            <p className="px-1 text-xl font-bold text-blue-950">SPENDLYZER</p>
          </div>
        </Link>

        <div className="flex items-center space-x-4">
          <SignedIn>
            <Link
              href={"/split"}
              className="text-gray-600 flex items-center gap-2"
            >
              <Button variant="outline">
                <SplitIcon size={18} />
                <span className="hidden md:inline">Splits</span>
              </Button>
            </Link>
            <Link
              href={"/dashboard"}
              className="text-gray-600 flex items-center gap-2"
            >
              <Button variant="outline">
                <LayoutDashboard size={18} />
                <span className="hidden md:inline">Dashboard</span>
              </Button>
            </Link>
            <Link href={"/transaction/create"}>
              <Button className="flex items-center gap-2">
                <PenBox size={18} />
                <span className="hidden md:inline">Transaction</span>
              </Button>
            </Link>
          </SignedIn>
          <SignedOut>
            <SignInButton forceRedirectUrl="/">
              <Button variant="outline">LOGIN</Button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
          </SignedIn>
        </div>
      </nav>
    </div>
  );
};

export default Header;

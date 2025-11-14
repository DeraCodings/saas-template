"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import type { User as SupabaseUser } from "@supabase/supabase-js";

interface LandingNavViewProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  user: SupabaseUser | null;
  userAvatar: string;
  onSignOut: () => void;
}

// const navItems = [{ label: "Pricing", href: "/pricing" }];
const navItems = [
  { label: "Features", href: "/features" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

export function LandingNavView({
  isOpen,
  setIsOpen,
  user,
  userAvatar,
  onSignOut,
}: LandingNavViewProps) {
  return (
    <nav className="border-b border-border-gray bg-white sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center">
                <Image
                  src="https://res.cloudinary.com/dh9eruuou/image/upload/v1762008110/Cool_Blues_and_Greens_Logo_for_RepurposeAI_oeuyak.png"
                  alt="RepurposeAI"
                  width={100}
                  height={100}
                />
              </div>
              <span className="text-xl font-bold text-foreground">
                RepurposeAI
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-text-gray hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Button
                  size="sm"
                  className="bg-primary-blue hover:bg-primary-blue/90"
                  asChild
                >
                  <Link href="/samples">Start repurposing your content</Link>
                </Button>
                <Link href="/dashboard" title="Go to dashboard">
                  {userAvatar ? (
                    <div className="w-8 h-8 relative overflow-hidden rounded-full">
                      <Image
                        src={userAvatar}
                        alt="User Avatar"
                        className="object-cover"
                        //   fill
                        width={100}
                        height={100}
                        sizes="32px"
                      />
                    </div>
                  ) : (
                    <span className="text-sm text-text-gray">{user.email}</span>
                  )}
                </Link>
                <Button
                  variant="ghost"
                  className="cursor-pointer hover:bg-dark-navy hover:text-gray-100 duration-200 transition-colors"
                  size="sm"
                  onClick={onSignOut}
                  title="Log out"
                >
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/auth/login">Log In</Link>
                </Button>
                <Button
                  size="sm"
                  className="bg-primary-blue hover:bg-primary-blue/90"
                  asChild
                >
                  <Link href="/auth/signup">Get started</Link>
                </Button>
              </>
            )}
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8 px-5">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="text-base font-medium text-text-gray hover:text-foreground transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-4 space-y-2">
                  {user ? (
                    <>
                      {userAvatar ? (
                        <Link
                          href="/dashboard"
                          title="Go to dashboard"
                          className=""
                        >
                          <div className="w-8 h-8 my-5 relative overflow-hidden rounded-full">
                            <Image
                              src={userAvatar}
                              alt="User Avatar"
                              className="object-cover"
                              //   fill
                              width={100}
                              height={100}
                              sizes="32px"
                            />
                          </div>
                        </Link>
                      ) : (
                        <span className="text-sm text-text-gray hidden sm:inline">
                          {user.email}
                        </span>
                      )}
                      <Button
                        variant="default"
                        className="w-full cursor-pointer hover:bg-darker-navy hover:text-gray-300"
                        onClick={onSignOut}
                      >
                        Sign out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="outline" className="w-full" asChild>
                        <Link href="/auth/login">Log In</Link>
                      </Button>
                      <Button
                        className="w-full bg-primary-blue hover:bg-primary-blue/90"
                        asChild
                      >
                        <Link href="/auth/signup">Get started</Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

'use client'

import React from 'react'
import Link from "next/link"
import {Button, buttonVariants} from "@/components/ui/button";
import {ThemeToggle} from "@/components/web/theme-toggle";
import {useConvexAuth} from "convex/react";
import {authClient} from "@/lib/auth-client";
import {toast} from "sonner";
import {useRouter} from "next/navigation"
import SearchInput from "@/components/web/search-input";

const Navbar = () => {
    const {isAuthenticated, isLoading} = useConvexAuth()
    const router = useRouter()

    return (
        <nav aria-label="Main Navigation" className="w-full py-5 flex items-center justify-between">
            <div className="flex items-center gap-8">
                <Link href="/">
                    <h1 className="text-3xl font-bold">Next<span className="text-primary">Blog</span></h1>
                </Link>

                <ul className="flex items-center gap-2 list-none">
                    <li><Link className={buttonVariants({variant: "ghost"})} href="/create">Create</Link></li>
                </ul>
            </div>

            <div className="flex items-center gap-2">
                <div className="hidden md:block mr-2">
                    <SearchInput />
                </div>
                {
                    isLoading ? null : (
                        isAuthenticated ? (
                            <Button
                                variant={"default"}
                                className='cursor-pointer'
                                onClick={() => authClient.signOut({
                                    fetchOptions: {
                                        onSuccess: () => {
                                            toast.success("Logged out successfully");
                                            router.push("/");
                                        },
                                        onError: (err) => {
                                            toast.error(err.error.message);
                                        }
                                    }
                                })}
                            >
                                Logout
                            </Button>
                        ) : null
                    )
                }
                <ThemeToggle/>
            </div>
        </nav>
    )
}
export default Navbar

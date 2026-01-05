import React, {useState} from 'react'
import {Loader2, Search} from "lucide-react";
import {Input} from "@/components/ui/input";
import {useQuery} from "convex/react";
import {api} from "@/convex/_generated/api";
import Link from "next/link";

const SearchInput = () => {
    const [searchTerm, setSearchTerm] = useState<string>('')
    const [open, setOpen] = useState<boolean>(false)

    const results = useQuery(api.posts.searchPosts, searchTerm.length >= 2 ? {limit: 5, term: searchTerm} : "skip")

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value)
        setOpen(true)
    }

    return (
        <div className="relative w-full max-w-sm">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 size-4 text-muted-foreground"/>
                <Input
                    className="w-full pl-8 bg-background"
                    type="search"
                    placeholder="Search Posts..."
                    value={searchTerm}
                    onChange={event => handleInputChange(event)}
                />
            </div>

            {open && searchTerm.length >= 2 && (
                <div
                    className="z-10 absolute top-full mt-2  rounded-md border bg-popover text-popover-foreground outline-none animate-in fade-in-0 zoom-in-95">
                    {
                        results === undefined ? (
                            <div className="flex items-center justify-center p-4 text-sm text-muted-foreground">
                                <Loader2 className="size-4 mr-2 animate-spin"/>
                                Searching...
                            </div>
                        ) : results.length === 0 ? (
                            <p className="p-4 text-sm text-muted-foreground text-center">No results found!</p>
                        ) : (
                            <div className="py-1">
                                {
                                    results.map(post =>
                                            <Link
                                                onClick={() => {
                                                    setOpen(false)
                                                    setSearchTerm('')
                                                }}
                                                className="flex flex-col px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer"
                                                key={post._id}
                                                href={`/blog/${post._id}`}
                                            >
                                                <p className="font-medium truncate">{post.title}</p>
                                                <p className="text-xs text-muted-foreground">{post.body.substring(0, 60)}</p>
                                            </Link>)
                                }
                            </div>
                        )
                    }
                </div>
            )}

        </div>
    )
}
export default SearchInput

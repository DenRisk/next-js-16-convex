import React, {Suspense} from "react"
import {api} from "@/convex/_generated/api"
import {Card, CardContent, CardFooter} from "@/components/ui/card";
import Image from 'next/image'
import Link from "next/link";
import {buttonVariants} from "@/components/ui/button";
import {fetchQuery} from "convex/nextjs";
import {Skeleton} from "@/components/ui/skeleton";
import {cacheTag} from "next/cache";

const BlogOverview = () => {
    return (
        <Suspense
            fallback={<SkeletonLoadingUi/>}>
            <LoadBlogArticles/>
        </Suspense>
    )
}

export default BlogOverview

async function LoadBlogArticles() {
    'use cache'
    cacheTag('blog')

    const posts = await fetchQuery(api.posts.getPosts)

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
                <Card key={post._id} className="pt-0 rounded-lg">
                    <div className="relative h-48 max-h-48 w-full overflow-hidden">
                        <Image
                            className="rounded-t-lg object-cover"
                            src={post.imageUrl ?? "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                            alt="Blog post"
                            fill
                            loading="eager"
                        />
                    </div>

                    <CardContent>
                        <Link href={`/blog/${post._id}`}>
                            <h1 className="text-2xl hover:text-primary">{post.title}</h1>
                        </Link>
                        <p className="text-muted-foreground line-clamp-3"></p>
                    </CardContent>
                    <CardFooter>
                        <Link className={buttonVariants({variant: "default", className: "w-full"})}
                              href={`/blog/${post._id}`}>Read more</Link>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}

function SkeletonLoadingUi() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {
                [...Array(4)].map((_, i) => (
                    <div key={i} className="flex flex-col space-y-3">
                        <Skeleton className="h-48 w-full rounded-xl"/>
                        <div className="space-y-2 flex flex-col">
                            <Skeleton className="h-6 w-1/2"/>
                            <Skeleton className="h-4 w-full"/>
                            <Skeleton className="h-4 w-full"/>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

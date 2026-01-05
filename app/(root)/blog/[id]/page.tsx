import React from 'react'
import Link from "next/link";
import {buttonVariants} from "@/components/ui/button";
import {ArrowLeft} from "lucide-react";
import Image from "next/image";
import {fetchQuery, preloadQuery} from "convex/nextjs";
import {api} from "@/convex/_generated/api";
import {Id} from "@/convex/_generated/dataModel";
import {Separator} from "@/components/ui/separator";
import CommentSection from "@/components/web/comment-section";
import {Metadata} from "next";
import PostPresence from "@/components/web/post-presence";
import {getToken} from "@/lib/auth-server";
import {redirect} from "next/navigation";

interface PageProps {
    params: Promise<{
        id: Id<"posts">
    }>
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const {id} = await params;
    const post = await fetchQuery(api.posts.getPostById, {postId: id})

    if (!post) {
        return {
            title: "Post not found",
            description: "Post not found",
        }
    }

    return {
        title: post.title,
        description: post.body,
    }
}


const BlogIdPage = async ({params}: PageProps) => {
    const {id} = await params;
    const token = await getToken()

    if (!token) {
        return null
    }

    const {post, preloadedComments, userId} = await getPostData(id, token)

    if (!userId) {
        redirect("/login")
    }

    if (!post) {
        return (
            <div>
                <h1 className="text-6xl font-bold text-red-500 p-20">No post found</h1>
            </div>
        )
    }


    return (
        <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in">
            <Link href="/" className={buttonVariants({variant: "ghost"})}>
                <ArrowLeft className="size-4"/>
                <span>Back to Blog</span>
            </Link>

            <div className="mt-8 relative w-full h-100 mb-8 rounded-xl overflow-hidden shadow-sm">
                <Image
                    src={post.imageUrl ?? "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?q=80&w=1744&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                    alt={post.title} className="object-cover hover:scale-105 transition-transform duration-500" fill/>
            </div>

            <div className="space-y-4 flex flex-col">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">{post.title}</h1>
                <div className="flex flex-col gap-y-4">
                    <p className="text-sm text-muted-foreground">Postest
                        on: {new Date(post._creationTime).toLocaleDateString("de-DE")}
                    </p>
                    {userId && <PostPresence roomId={post._id} userId={userId}/>}
                </div>


                <Separator className="my-8"/>

                <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">{post.body}</p>

                <Separator className="my-8"/>

                <CommentSection preloadedComments={preloadedComments}/>
            </div>
        </div>
    )
}
export default BlogIdPage


async function getPostData(id: Id<"posts">, token: string) {
    const [post, preloadedComments, userId] = await Promise.all([
        await fetchQuery(api.posts.getPostById, {postId: id}),
        await preloadQuery(api.comments.getCommentsByPostId, {
            postId: id
        }),
        await fetchQuery(api.presence.getUserId, {}, {token})
    ])

    return {
        post,
        preloadedComments,
        userId
    }
}
'use client'

import React, {useTransition} from 'react'
import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {Loader2, MessageSquare} from "lucide-react";
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {commentSchema} from "@/app/schemas/comment";
import {z} from "zod";
import {Field, FieldError, FieldGroup, FieldLabel} from "@/components/ui/field";
import {Textarea} from "@/components/ui/textarea";
import {useParams} from "next/dist/client/components/navigation";
import {Id} from "@/convex/_generated/dataModel";
import {useMutation, usePreloadedQuery, useQuery} from "convex/react";
import {api} from "@/convex/_generated/api";
import {toast} from "sonner";
import {Button} from "@/components/ui/button";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Separator} from "@/components/ui/separator";
import {Preloaded} from "convex/react";

const CommentSection = (props: {
    preloadedComments: Preloaded<typeof api.comments.getCommentsByPostId>
}) => {
    const params = useParams<{ id: Id<"posts"> }>();
    const comments = usePreloadedQuery(props.preloadedComments)
    const [isPending, startTransition] = useTransition()
    const createComment = useMutation(api.comments.createComment)
    const form = useForm({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            body: "",
            postId: params.id,
        }
    })

    const onSubmit = (values: z.infer<typeof commentSchema>) => {
        startTransition(async () => {
            try {
                await createComment(values)
                form.reset();
            } catch {
                toast.error("Failed to create toast")
            }
        })
    }


    if (!comments) {
        return <p>Loading...</p>
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-2 border-b">
                <MessageSquare className="size-5"/>
                <h2 className="text-xl font-bold">{comments.length} Comments</h2>
            </CardHeader>
            <CardContent className="space-y-8">
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-y-4">
                        <Controller name="body" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Full Name</FieldLabel>
                                <Textarea aria-invalid={fieldState.invalid}
                                          placeholder="Share your thoughts" {...field} />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>


                        <Button disabled={isPending || !form.formState.isValid} variant="default">
                            {isPending ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin"/>
                                        <span>Loading...</span>
                                    </>
                                ) :
                                (
                                    <span>Comment</span>
                                )
                            }
                        </Button>
                    </FieldGroup>
                </form>

                {
                    comments?.length > 0 && <Separator className="gap-y-8"/>
                }

                <section className="space-y-6">
                    {
                        comments?.map(comment => (
                            <div key={comment._id} className="flex gap-4">
                                <Avatar>
                                    <AvatarImage src={`https://avatar.vercel.sh/${comment.authorName}`}
                                                 alt={comment.authorName}/>
                                    <AvatarFallback>
                                        {comment.authorName.slice(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 space-y-0.5">
                                    <div className="flex items-center justify-between">
                                        <p className="font-semibold text-sm">{comment.authorName}</p>
                                        <p className="text-muted-foreground text-xs">{new Date(comment._creationTime).toLocaleDateString("de-DE")}</p>
                                    </div>

                                    <p className="text-sm text-foreground/90">
                                        {comment.body}
                                    </p>
                                </div>
                            </div>
                        ))
                    }
                </section>
            </CardContent>
        </Card>
    )
}
export default CommentSection

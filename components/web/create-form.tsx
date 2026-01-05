'use client'

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Field, FieldError, FieldGroup, FieldLabel} from "@/components/ui/field";
import {Controller, useForm} from "react-hook-form";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import {zodResolver} from "@hookform/resolvers/zod";
import {postSchema} from "@/app/schemas/blog";
import {Button} from "@/components/ui/button";
import {z} from "zod";
import React, {useTransition} from "react";
import {Loader2} from "lucide-react";
import {createBlogAction} from "@/app/actions";

const CreateForm = () => {
    const [isPending, startTransition] = useTransition()
    const form = useForm({
        resolver: zodResolver(postSchema),
        mode: "onChange",
        defaultValues: {
            title: "",
            content: "",
            image: undefined
        }
    })

    const onSubmit = (values: z.infer<typeof postSchema>) => {
        startTransition(async () => {
            await createBlogAction(values)
        })
    }

    return (
        <Card className="w-full max-w-xl mx-auto">
            <CardHeader>
                <CardTitle className="text-xl">Create Blog Article</CardTitle>
                <CardDescription>Create a new blog article</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-y-4">
                        <Controller name="title" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Title</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="Your Title"
                                       type="text" {...field} />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>
                        <Controller name="content" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Content</FieldLabel>
                                <Textarea className="min-h-48" aria-invalid={fieldState.invalid}
                                          placeholder="Your Content..."{...field} />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>

                        <Controller name="image" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Content</FieldLabel>
                                <Input
                                    type="file"
                                    aria-invalid={fieldState.invalid}
                                    accept="image/*"
                                    onChange={(event) => {
                                        const file = event.target.files?.[0]
                                        field.onChange(file)
                                    }}
                                />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>


                        <Button disabled={isPending || !form.formState.isValid} variant="default"
                                className="cursor-pointer">
                            {isPending ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin"/>
                                        <span>Loading...</span>
                                    </>
                                ) :
                                (
                                    <span>Post your article</span>
                                )
                            }
                        </Button>
                    </FieldGroup>
                </form>
            </CardContent>
        </Card>
    )
}
export default CreateForm

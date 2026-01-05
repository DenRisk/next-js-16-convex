'use client'

import React, {useTransition} from 'react'
import {Controller, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {signUpSchema} from "@/app/schemas/auth";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Field, FieldError, FieldGroup, FieldLabel} from "@/components/ui/field";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {z} from "zod";
import {authClient} from "@/lib/auth-client";
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import {Loader2} from "lucide-react";
import Link from "next/link";

const SignUpForm = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition()

    const form = useForm({
        resolver: zodResolver(signUpSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
            name: "",
            password: "",

        }
    })

    const onSubmit = (data: z.infer<typeof signUpSchema>) => {
        startTransition(async () => {
            await authClient.signUp.email({
                email: data.email,
                password: data.password,
                name: data.name,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Sign up successfully");
                        router.push("/")
                    },
                    onError: (err) => {
                        toast.error(err.error.message);
                    }
                }
            },)
        })
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Sign Up</CardTitle>
                <CardDescription>Create an account to get started</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-y-4">
                        <Controller name="name" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Full Name</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="John Doe" {...field} />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>

                        <Controller name="email" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Email</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="john@doe.com" type="email" {...field} />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>

                        <Controller name="password" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Password</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="*****" type="password"{...field} />
                                {
                                    fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )
                                }
                            </Field>
                        )}/>

                        <Button disabled={isPending || !form.formState.isValid} variant="default" className="cursor-pointer">
                            {isPending ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin"/>
                                        <span>Loading...</span>
                                    </>
                                ) :
                                (
                                    <span>Sign Up</span>
                                )
                            }
                        </Button>
                    </FieldGroup>
                </form>

                <Link href="/login">
                    <div className="mt-2 text-sm">
                        <span className="text-muted-foreground">Have an account? </span>
                        <span className="text-primary hover:text-primary/80">Login here</span>
                    </div>
                </Link>
            </CardContent>
        </Card>
    )
}
export default SignUpForm

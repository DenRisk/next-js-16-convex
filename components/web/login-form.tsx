'use client'

import React, {useTransition} from 'react'
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Field, FieldError, FieldGroup, FieldLabel} from "@/components/ui/field";
import {Controller, useForm} from "react-hook-form";
import {Input} from "@/components/ui/input";
import {Button, buttonVariants} from "@/components/ui/button";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {signInSchema} from "@/app/schemas/auth";
import {authClient} from "@/lib/auth-client";
import {toast} from "sonner";
import {useRouter} from "next/navigation";
import {Loader2} from "lucide-react";
import Link from "next/link";

const LoginForm = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const form = useForm({
        resolver: zodResolver(signInSchema),
        mode: "onChange",
        defaultValues: {
            email: '',
            password: ''
        }
    });

    const onSubmit = (data: z.infer<typeof signInSchema>) => {
        startTransition(async () => {
            await authClient.signIn.email({
                email: data.email,
                password: data.password,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success("Logged in successfully");
                        router.push("/")
                    },
                    onError: (err) => {
                        toast.error(err.error.message);
                    }
                }
            })
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>Login to see beautiful posts</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup className="gap-y-4">
                        <Controller name="email" control={form.control} render={({field, fieldState}) => (
                            <Field>
                                <FieldLabel>Email</FieldLabel>
                                <Input aria-invalid={fieldState.invalid} placeholder="john@doe.com"
                                       type="email" {...field} />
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
                                <Input aria-invalid={fieldState.invalid} placeholder="*****"
                                       type="password"{...field} />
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
                                    <span>Sign In</span>
                                )
                            }
                        </Button>
                    </FieldGroup>
                </form>

                <Link href="/sign-up">
                    <div className="mt-2 text-sm">
                        <span className="text-muted-foreground">No Account? </span>
                        <span className="text-primary hover:text-primary/80">Register here</span>
                    </div>
                </Link>
            </CardContent>
        </Card>
    )
}
export default LoginForm

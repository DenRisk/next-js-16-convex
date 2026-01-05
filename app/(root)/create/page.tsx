import React from 'react'
import CreateForm from "@/components/web/create-form";

const CreatePage = () => {
    return (
        <div className="py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Create Post</h1>
                <p className="text-xl text-muted-foreground mt-4">Share your thoughts with the world</p>
            </div>

            <CreateForm/>
        </div>
    )
}
export default CreatePage

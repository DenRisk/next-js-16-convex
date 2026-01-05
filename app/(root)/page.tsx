import BlogOverview from "@/components/web/blog-overview";
import React from "react";
import {Metadata} from "next";

export const metadata: Metadata = {
  title: 'Blog | The latest thoughts in the world',
  description: 'The Blog Page shows the latest thoughts in the world',
}


const BlogPage = () => {
  return (
      <div className="py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Blog</h1>
          <p className="text-xl text-muted-foreground mt-4">Share your thoughts with the world</p>
        </div>

        <BlogOverview/>
      </div>
  )
}
export default BlogPage

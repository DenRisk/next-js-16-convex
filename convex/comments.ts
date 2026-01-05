import {mutation, query} from "@/convex/_generated/server";
import {ConvexError, v} from "convex/values";
import {authComponent} from "@/convex/auth";

export const getCommentsByPostId = query({
    args: {
        postId: v.id("posts")
    },
    handler: async (ctx, args) => {
        return await ctx.db
            .query('comments')
            .filter((q) => q.eq(q.field("postId"), args.postId))
            .order('desc')
            .collect()
    }
})

export const createComment = mutation({
    args: {
        body: v.string(),
        postId: v.id("posts")
    },
    handler: async (ctx, args) => {

        const user = await authComponent.safeGetAuthUser(ctx)

        if (!user) {
            throw new ConvexError('No authenticated')
        }

        return await ctx.db.insert("comments", {
            postId: args.postId,
            body: args.body,
            authorId: user._id,
            authorName: user.name
        })
    }
})
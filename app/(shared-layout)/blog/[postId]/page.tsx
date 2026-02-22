import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CommentSection } from "@/components/web/CommentSection";
import { PostPresence } from "@/components/web/PostPresence";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { getToken } from "@/lib/auth-server";
import { fetchQuery, preloadQuery } from "convex/nextjs";
import { ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

interface PostIdRouteProps {
    params: Promise<{ postId: Id<"posts"> }>;
}

export async function generateMetadata({ params }:PostIdRouteProps) {
    const {postId} = await params;

    const post = await fetchQuery(api.posts.getPostById, { postId: postId })

    if(!post){
        return {
            title:"Post not found",
        }
    }

    return {
        title: post.title,
        description: post.body,
    }
}

export default async function PostIdRoute(props: PostIdRouteProps) {
    const { postId } = await props.params;

    const token = await getToken()
    const [post, preloadedComments,userId] = await Promise.all([
        await fetchQuery(api.posts.getPostById, { postId: postId }), await preloadQuery(api.comments.getCommentsByPost, {
            postId
        }),
        await fetchQuery(api.presence.getUserId,{}, {token})
    ])

    if(!userId){
        return redirect("/auth/login")
    }
    if (!post) {
        return (
            <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in duration-500 relative">
                <Link href="/blog" className={buttonVariants()}>
                    <ArrowLeft className="size-4" /> Back to Blog
                </Link>
                <h1 className="text-2xl font-bold mt-4">Post not found</h1>
            </div>
        )
    }

    return (
        <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in duration-500 relative">
            <Link href="/blog" className={buttonVariants({ variant: "outline", className: "mb-4" })}>
                <ArrowLeft className="size-4" /> Back to Blog
            </Link>

            <div className="relative w-full h-100  mb-8 rounded-xl overflow-hidden shadow-sm">
                <Image unoptimized fill className="object-cover hover:scale-105 transition-transform duration-300" src={post.imageUrl ?? "https://img2.akspic.ru/crops/1/8/5/1/8/181581/181581-sammit-sammit_v_kalifornii-neveroyatnyj-ezhednevnoe_molitvennoe-ispolzoval-3840x2160.jpg"} alt={post.title} />
            </div>

            <div className="space-y-4 flex flex-col">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">
                    {post.title}
                </h1>
                <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground">Posted on {new Date(post._creationTime).toLocaleString("ru")}</p>
                    {userId && <PostPresence roomId={post._id} userId={userId} />}
                </div>
            </div>
            <Separator className="my-8" />

            <CommentSection preloadedComments={preloadedComments} />
        </div>
    )
}
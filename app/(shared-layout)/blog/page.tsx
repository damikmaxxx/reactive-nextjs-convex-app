import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { api } from "@/convex/_generated/api";
import { fetchQuery } from "convex/nextjs";
import { useQuery } from "convex/react";
import Link from "next/dist/client/link";
import Image from "next/image";
import { Suspense } from "react";
import LoadingBlog from "./loading";
import { Skeleton } from "@/components/ui/skeleton";
import { Metadata } from "next";
import { connection } from "next/server";

// export const dynamic = "force-static";
// export const revalidate = 30;

export const metadata: Metadata = {
    title: "Blog | Next.js 16",
    description:'Read our lastes articles'
}

export default async function BlogPage() {
    // const data = useQuery(api.posts.getPosts);
    return (
        <div className="py-12">
            <div className="text-center pb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Our Blog
                </h1>
                <p className="pt-4 max-w-2xl mx-auto text-xl text-muted-foreground">Read our latest articles and updates.</p>
            </div>
            <Suspense fallback={SkeletonLoadingUI()}>
                <LoadBlogList />
            </Suspense>
        </div>
    );
}

async function LoadBlogList() {
    await connection()
    const data = await fetchQuery(api.posts.getPosts);

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data?.map((post) => (
                <Card key={post._id} className="border">
                    <div className="relative h-48 w-full overflow-hidden">
                       
                        <Image className="rounded-t-lg object-cover" unoptimized fill src={post.imageUrl ?? "https://img2.akspic.ru/crops/1/8/5/1/8/181581/181581-sammit-sammit_v_kalifornii-neveroyatnyj-ezhednevnoe_molitvennoe-ispolzoval-3840x2160.jpg"} alt="image" />
                    </div>
                    <CardContent>
                        <Link href={`/blog/${post._id}`} className="text-lg font-semibold">
                            <h1 className="text-lg font-semibold hover:text-primary">{post.title}</h1>
                        </Link>
                    </CardContent>
                    <CardFooter>
                        <Link href={`/blog/${post._id}`} className={buttonVariants({ variant: "outline", className: "w-full" })}>
                            Read more
                        </Link>
                    </CardFooter>
                </Card>
            ))}
        </div>
    )
}

function SkeletonLoadingUI() {
    return (
        <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
            {[...Array(6)].map((_, index) => <div key={index} className="flex flex-col space-y-3" ><Skeleton className="h-48 w-full rounded-xl" />
                <div className="space-y-2 flex flex-col">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                </div>
            </div>)}
        </div>
    );
}
"use client";

import { MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@/app/schemas/comments";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { Preloaded, useMutation, usePreloadedQuery} from "convex/react";
import { api } from "@/convex/_generated/api";
import z from "zod";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";


export function CommentSection(props: {
    preloadedComments:Preloaded<typeof api.comments.getCommentsByPost>;
}) {
    const params = useParams<{ postId: Id<"posts"> }>();
    const data = usePreloadedQuery(props.preloadedComments);
    const createComment = useMutation(api.comments.createComment)
    const form = useForm({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            body: "",
            postId: params.postId,
        }

    })
    async function onSubmit(data: z.infer<typeof commentSchema>) {
        try {
            await createComment(data);
            toast.success("Comment posted successfully");
            form.reset();
        } catch (error) {
            toast.error('Failed to post comment');
        }
    }

    if(data === undefined){
        return <p>loading...</p>
    }

    return (
        <Card>
            <CardHeader>
                <MessageSquare className="mr-2 h-4 w-4" />
                <h2 className="text-lg font-semibold">{data?.length || 0} Comments</h2>
            </CardHeader>
            <CardContent className="space-y-8">
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <Controller name="body" control={form.control} render={({ field, fieldState }) => (
                        <Field>
                            <FieldLabel>Comment</FieldLabel>
                            <Textarea aria-invalid={fieldState.invalid} placeholder="Write a comment..." {...field} />
                            {fieldState.invalid && (<FieldError errors={[fieldState.error]} />)}
                        </Field>
                    )} />
                    <Button className="space-y-5" type="submit">Post Comment</Button>
                </form>

                {data?.length > 0 && <Separator /> }

                <section className="space-y-6">
                    {
                        data?.map((comment) => (
                            <div key={comment._id} className="flex gap-4">
                                <Avatar className="size-10 shrink-0">
                                    <AvatarImage src={`https://avatar.vercel.sh/${comment.authorName}`} alt={comment.authorName}/>
                                    <AvatarFallback>
                                        {comment.authorName.slice(0,2).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex item-center justify-between">
                                        <p className="font-semibold text-sm">{comment.authorName}</p>
                                        <p className="text-muted-foreground text-xs">{new Date(comment._creationTime).toLocaleDateString("en-US")}</p>
                                    </div>
                                    <p className="text-sm text-foreground/90 whitespace-pre-wra leading-relaxed">{comment.body}</p>
                                </div>
                            </div>
                        ))
                    }

                </section>
            </CardContent>
        </Card>
    )
}
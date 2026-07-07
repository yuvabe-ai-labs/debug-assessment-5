"use client"

import * as React from "react"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Icons } from "@/components/icons"
import type { User } from "@/types/shop"

const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(32),
  bio: z.string().max(160).optional(),
})

type FormValues = z.infer<typeof schema>

interface UserNameFormProps extends React.HTMLAttributes<HTMLFormElement> {
  user: User
  onSave?: (values: FormValues) => void
}

export function UserNameForm({ user, onSave, className, ...props }: UserNameFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: user.name, bio: user.bio ?? "" },
  })

  const [isSaving, setIsSaving] = React.useState(false)

  useEffect(() => {
    if (!user) return
    reset({
      name: user.name,
      bio: user.bio ?? "",
    })
  }, [user, reset])

  function onSubmit(values: FormValues) {
    setIsSaving(true)
    onSave?.(values)
    setIsSaving(false)
  }

  return (
    <form
      className={cn(className)}
      onSubmit={handleSubmit(onSubmit)}
      {...props}
    >
      <Card>
        <CardHeader>
          <CardTitle>Your Name</CardTitle>
          <CardDescription>
            Please enter your full name or a display name you are comfortable
            with.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-1">
            <Label className="sr-only" htmlFor="name">
              Name
            </Label>
            <Input
              id="name"
              className="w-[400px]"
              placeholder="Your name"
              {...register("name")}
            />
            {errors.name && (
              <p className="px-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>
          <div className="grid gap-1">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell us about yourself"
              className="resize-none w-[400px]"
              {...register("bio")}
            />
            {errors.bio && (
              <p className="px-1 text-xs text-red-600">{errors.bio.message}</p>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <button
            type="submit"
            className={cn(buttonVariants(), className)}
            disabled={isSaving}
          >
            {isSaving && (
              <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
            )}
            <span>Save Changes</span>
          </button>
        </CardFooter>
      </Card>
    </form>
  )
}

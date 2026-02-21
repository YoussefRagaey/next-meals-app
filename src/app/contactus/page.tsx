"use client"
import React, { useState } from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { log } from 'console'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { formi } from '@/types/form.type'

export default function Contact() {

const router = useRouter();
  const [isloading, setIsloading] = useState(false);
  let schema = z
    .object({
      name: z
        .string()
        .min(3, "minimum length is 3")
        .max(12, "maximum length is 12"),
      email: z.string().email("Email not valid *exemple@yyy.zzz"),
      password: z
        .string()
        .regex(
          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
          "password must start with capital letter and conssist of 8 chars..."
        ),
      rePassword: z.string(),
      phone:z.string().regex(/^(010|011|012|015)[0-9]{8}$/,"Enter valid Phone Number"),
      age:z.coerce.number().int().min(10,"minimum age is 10").max(60,"maximum age is 60"),
    })
    .refine((obj) => obj.password === obj.rePassword, {
      message: "Enter valid repassword",
      path: ["rePassword"],
    });

type FormData = z.infer<typeof schema>;

let form = useForm<FormData>({    defaultValues:{
      name:"",
      email:"",
      password:"",
      rePassword:"",
      phone:"",
      age:0
    },resolver:zodResolver(schema)as any,
    mode:"onTouched"
  })


  async function onSubmit(value:z.infer<typeof schema>) {
console.log(value);


  }
  return <>
  <div className="min-h-screen flex justify-center items-center">
    <Card className="w-[60%] bg-transparent border-0">
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <div className="flex gap-2">
              <div className="w-1/2">
                <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                  className="bg-white"
                    {...field}
                    type="text"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Your Name"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <p className='text-center bg-red-200 py-2 text-red-800 rounded-l'>
                    <FieldError errors={[fieldState.error]} />
                    </p>
                  )}
                </Field>
              )}
            />
              </div>
              <div className="w-1/2">
                            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                  className="bg-white"
                    {...field}
                    type="email"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Your Email"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <p className='text-center bg-red-200 py-2 text-red-800 rounded-l'>
                    <FieldError errors={[fieldState.error]} />
                    </p>
                  )}
                </Field>
              )}
            />
              </div>
            </div>
              <div className="flex gap-2">
                <div className="w-1/2">
                              <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                  className="bg-white"
                    {...field}
                    type="tel"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Your Phone"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <p className='text-center bg-red-200 py-2 text-red-800 rounded-l'>
                    <FieldError errors={[fieldState.error]} />
                    </p>
                  )}
                </Field>
              )}
            />

                </div>
                <div className="w-1/2">
            <Controller
  name="age"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <Input
        className="bg-white"
        type="number"
        id="form-rhf-demo-title"
        aria-invalid={fieldState.invalid}
        placeholder="Enter Your Age"
        autoComplete="off"
        value={field.value ?? ""}
        onChange={(e) => field.onChange(e.target.valueAsNumber)} 
        onBlur={field.onBlur}
        name={field.name}
        ref={field.ref}
      />
      {fieldState.invalid && (
        <p className="text-center bg-red-200 py-2 text-red-800 rounded-l">
          <FieldError errors={[fieldState.error]} />
        </p>
      )}
    </Field>
  )}
/>

                </div>
              </div>
              <div className="flex gap-2">
              <div className="w-1/2">
                            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                  className="bg-white"
                    {...field}
                    type="password"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter Your Password"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <p className='text-center bg-red-200 py-2 text-red-800 rounded-l'>
                    <FieldError errors={[fieldState.error]} />
                    </p>
                  )}
                </Field>
              )}
            />
              </div>
              <div className="w-1/2">
                            <Controller
              name="rePassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                  className="bg-white"
                    {...field}
                    type="password"
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Repassword"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <p className='text-center bg-red-200 py-2 text-red-800 rounded-l'>
                    <FieldError errors={[fieldState.error]} />
                    </p>
                  )}
                </Field>
              )}
            />
              </div>
              </div>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button type="submit" form="form-rhf-demo" className={`mx-auto cursor-pointer ${isloading&&"opacity-50"} text-red-500 bg-transparent border border-red-500 hover:bg-red-500 hover:text-white`} disabled={isloading||!form.formState.isValid}>
            {isloading? <Loader2 className="animate-spin"/>:""}Submit
          </Button>
        </Field>
      </CardFooter>
    </Card>
  </div>
  </>
}

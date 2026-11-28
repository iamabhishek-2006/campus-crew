"use client"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

import { FcGoogle } from "react-icons/fc";
import { AuthRegistryPanel } from "@/components/shared/auth-registery-panel";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema } from "../schemas/signin";
import type { ISignInData } from "../schemas/signin";
import { useForm } from "react-hook-form";
// import InputField from "../_components/InputField";
import InputField from "./_components/InputField";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "@/components/ui/toast";

export default function SignInPage() {
const router = useRouter();
const params = useSearchParams();
  // const {register,trigger,formState,handleSubmit} =useForm<signInCollegeTypes>({mode:"all",resolver:zodResolver(signInCollegeSchema),defaultValues:{
  //   collegeEmail:"",
  //   password_hash:""
  // }})
const { handleSubmit, register, formState } = useForm<ISignInData>({
  mode: "all",
  resolver: zodResolver(signInSchema),
  defaultValues: {
    email: "",
    password: "",
  },
});
  const errors=formState.errors;

  // const isValid=async()=>{
  //   const isValid=await trigger(["collegeEmail","password_hash"]);
  //   if (!isValid) return;
  // }

  const onSubmit = async (data: ISignInData) => {
    try {
      console.log("Api hit successfully");
      const response = await fetch(
        "http://localhost:5000/api/v1/auth/sign-in",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );
      const jsonData = await response.json();

      if (!jsonData.success || !jsonData.data.access_token) {
        toast.add({
          type: "error",
          description: jsonData.message || "Something went wrong!",
        });
        return;
      }

      const token = jsonData.access_token;
      localStorage.setItem("token", token);

      toast.add({
        type: "success",
        description: jsonData.message,
      });
      router.replace(params.get("next") || "/dashboard");

    } catch (error) {
      console.log(error,"error");
     toast.add({
       type: "error",
       description: "Something went wrong!",
     });
    }
  };

  return (
    <div className="flex min-h-screen">
      <AuthRegistryPanel />

      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="flex items-center gap-2 lg:hidden mb-8">
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-display font-semibold text-caption">
              CC
            </div>
            <span className="font-display font-semibold text-body-md">
              CampusConnect
            </span>
          </div>

          <Button variant="outline" size="lg" className="w-full gap-2.5">
            <FcGoogle className="h-5 w-5" />
            Continue with Google
          </Button>

          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-caption text-muted-foreground">
              or sign in with email
            </span>
            <Separator className="flex-1" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email">College email</Label>
              <InputField
                id="email"
                type="email"
                placeholder="you@college.edu"
                name="email"
                register={register}
                errors={errors}
              />
              {/* {errors.collegeEmail && (
                <p className="text-red-600 text-sm">
                  {errors.collegeEmail.message}
                </p>
              )} */}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <InputField
                id="password"
                type="password"
                placeholder="*********"
                name="password"
                register={register}
                errors={errors}
              />
              {/* {errors.password_hash && (
                <p className="text-red-600 text-sm">
                  {errors.password_hash.message}
                </p>
              )} */}
            </div>

            <div className="flex items-center justify-end">
              <Link
                href="#"
                className="text-caption text-primary hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <Label
                htmlFor="remember"
                className="font-normal text-muted-foreground"
              >
                Remember me for 30 days
              </Label>
            </div>

            <Button
              type="submit"
              size="lg"
              // onClick={isValid}
              className="w-full text-primary-foreground"
            >
              <Link href="/about">signIn</Link>
              {/* <Link href="/about">about</Link> */}
            </Button>
          </form>

          <p className="text-center text-body-sm text-muted-foreground">
            New to CampusConnect?
            <Link
              href="/register-college"
              className="text-primary font-medium hover:underline"
            >
              Register your college
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}





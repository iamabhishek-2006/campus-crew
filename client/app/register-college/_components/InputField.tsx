import { registerCollegeTypes } from "@/app/schemas/register-college"
import { Input } from "@/components/ui/input"
import { Eye, EyeClosed } from "lucide-react"
import { useState } from "react"
import { FieldErrors, UseFormRegister } from "react-hook-form"

const InputField=({id,register ,name,errors,placeholder,type="text"}:{
    id:string,
    register:UseFormRegister<registerCollegeTypes>,
    name:keyof registerCollegeTypes,
    errors:FieldErrors<registerCollegeTypes>,
    placeholder:string,
    type?:string
})=>{
    const [open, setOpen] = useState(false);
    return (
      <div className="relative">
        <Input
          id={id}
          type={type === "password" && open ? "text" : type}
          placeholder={placeholder}
          {...register(name)}
        />
        {errors[name] && (
          <p className="text-red-600 text-sm">{errors[name].message}</p>
        )}
        {type === "password" && (
          // <div className="absolute top-2.5 right-2">
          //   {open ? (
          //     <Eye className="w-4 h-4" onClick={() => setOpen(false)} />
          //   ) : (
          //     <EyeClosed className="w-4 h-4" onClick={() => setOpen(true)} />
          //   )}
          // </div>
          <div className="absolute top-1.5 right-2">
            {open ? <Eye onClick={() => setOpen(false)} /> : <EyeClosed onClick={() => setOpen(true)} />}
          </div>
        )}
      </div>
    );
}

export default InputField
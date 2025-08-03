import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import imgRegister from "../../assets/Sign up-amico.png";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod/src/zod.js";
const RegisterPage = () => {
  const navigate = useNavigate();
  const registerSchema = z.object({
    email: z.string().email("Enter valid email"),
    password: z
      .string()
      .regex(/^(?=.*[A-Z_])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,}$/, "Password must be strong (min 8 chars, uppercase, lowercase, digit, symbol)"),

    name: z.string().min(2, "The min length is 2 chars").max(20, "The max length is 20 char"),
  });
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
    resolver: zodResolver(registerSchema),
  });
  const { handleSubmit, register } = form;
  const Register = (values) => {
    axios
      .post("https://todoapp.cleverapps.io/api/v1/auth/register", values)
      .then(({ data }) => {
        console.log("Register successfully", data);
        toast.success("Registered successfully");
        navigate("/login");
      })
      .catch((error) => {
        toast.error("failed to Register");
        console.log("fail to Register ", error);
      });
  };
  const {
    formState: { errors, touchedFields },
  } = form;
  return (
    <div className="grid md:grid-cols-4 overflow-hidden">
      <div className="col-span-2 max-md:hidden">
        <img src={imgRegister} alt="" className="w-10/12" />
      </div>
      <div className="col-span-2 flex justify-center items-center">
        <form onSubmit={handleSubmit(Register)} className=" flex flex-col gap-4  shadow-lg p-4 rounded-md w-11/12">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="name">Your name</Label>
            </div>
            <TextInput id="name" type="text" placeholder="name" {...register("name")} />
          </div>
          {touchedFields.name && errors.name?.message && (
            <p className="bg-red-200 border-1 border-red-600 text-red-600 p-2 rounded-md">{errors.name?.message}</p>
          )}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email">Your email</Label>
            </div>
            <TextInput id="email" type="email" {...register("email")} />
          </div>
          {touchedFields.email && errors.email?.message && (
            <p className="bg-red-200 border-1 border-red-600 text-red-600 p-2 rounded-md">{errors.email?.message}</p>
          )}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password1">Your password</Label>
            </div>
            <TextInput id="password1" type="password" {...register("password")} />
          </div>
          {touchedFields.password && errors.password?.message && (
            <p className="bg-red-200 border-1 border-red-600 text-red-600 p-2 rounded-md">{errors.password?.message}</p>
          )}
          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember">Remember me</Label>
          </div>
          <Button type="submit">Register</Button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;

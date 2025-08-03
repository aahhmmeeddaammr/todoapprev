import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import imgLogin from "../../assets/Tablet login-amico.png";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

const LoginPage = () => {
  const navigate = useNavigate();
  const loginSchema = z.object({
    email: z.string().email("Enter valid email"),
    password: z
      .string()
      .regex(/^(?=.*[A-Z_])(?=.*[a-z])(?=.*\d)(?=.*\W).{8,}$/, "Password must be strong (min 8 chars, uppercase, lowercase, digit, symbol)"),
  });
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });
  const { handleSubmit, register, formState } = form;
  const { errors, touchedFields } = formState;

  const login = (values) => {
    console.log(values);

    axios
      .post("https://todoapp.cleverapps.io/api/v1/auth/login", values)
      .then(({ data }) => {
        console.log(data);
        toast.success("login successfully");
        navigate("/");
      })
      .catch((error) => {
        toast.error("in-valid email or password");
        console.log("fail to login ", error);
      });
  };
  return (
    <div className="grid md:grid-cols-4 overflow-hidden">
      <div className="col-span-2 max-md:hidden">
        <img src={imgLogin} alt="" className="w-10/12" />
      </div>
      <div className="col-span-2 flex justify-center items-center">
        <form onSubmit={handleSubmit(login)} className=" flex flex-col gap-4  shadow-lg p-4 rounded-md w-11/12">
          <div>
            <div className="mb-2 block">
              <Label htmlFor="email1">Your email</Label>
            </div>
            <TextInput
              id="email1"
              type="email"
              placeholder="name@flowbite.com"
              {...register("email")}
              color={touchedFields.email && errors.email?.message && "failure"}
            />
          </div>
          {touchedFields.email && errors.email?.message && (
            <p className="bg-red-200 border-1 border-red-600 text-red-600 p-2 rounded-md">{errors.email?.message}</p>
          )}
          <div>
            <div className="mb-2 block">
              <Label htmlFor="password1">Your password</Label>
            </div>
            <TextInput
              id="password1"
              type="password"
              {...register("password")}
              color={touchedFields.password && errors.password?.message && "failure"}
            />
          </div>
          {touchedFields.password && errors.password?.message && (
            <p className="bg-red-200 border-1 border-red-600 text-red-600 p-2 rounded-md">{errors.password?.message}</p>
          )}{" "}
          <div className="flex items-center gap-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember">Remember me</Label>
          </div>
          <Button type="submit">Submit</Button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;

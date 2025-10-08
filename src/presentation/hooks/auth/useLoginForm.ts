import { zodResolver } from "@hookform/resolvers/zod";
import { useAuthStore } from "../../../store/use_auth_store";
import { loginSchema, type LoginFormData } from "../../schemas/auth_schemas";
import { useForm } from "react-hook-form";
import { useAdminStore } from "../../../store/auth_store";

export const useLoginForm = () => {
  const { setAuth } = useAuthStore();
  const { login } = useAdminStore();
  const methods = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: LoginFormData): Promise<boolean> => {
    try {
      const response = await login(data);
      setAuth(response);
      // methods.reset();
      return true;
    } catch (error) {
      console.error("Error during registration:", error);
      methods.setError("root", {
        message: "Error en el registro. Intenta nuevamente.",
      });
      return false;
    }
  };

  // handleSubmit will return a Promise<boolean>
  const handleSubmit = (event?: React.BaseSyntheticEvent) => {
    return methods.handleSubmit(onSubmit)(event) as unknown as Promise<boolean>;
  };

  return {
    ...methods,
    handleSubmit,
  };
};

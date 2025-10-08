import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/auth_schemas";
import { useAdminStore } from "../../../store/auth_store";
import { useAuthStore } from "../../../store/use_auth_store";
export const useRegisterForm = () => {
  const { setAuth } = useAuthStore();
  const { createAdmin } = useAdminStore();
  const methods = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: RegisterFormData): Promise<boolean> => {
    try {
      const response = await createAdmin(data);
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

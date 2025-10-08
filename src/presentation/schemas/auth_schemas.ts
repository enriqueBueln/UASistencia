import { z } from "zod";
import { emailValidator } from "../../infrastructure/validators/findByEmail";

const UniqueEmailSchema = z.email().refine(
  async (email) => {
    /*
     * Replace this simulation with a real
     * async operation (e.g., database check)
     */
    const existingUserEmails = await emailValidator.isUnique(email);
    return existingUserEmails;
  },
  {
    message: "Email already in use!",
  }
);

export const registerSchema = z
  .object({
    school_name: z
      .string("El nombre de la escuela es requerido")
      .min(1, "El nombre de la escuela es requerido"),
    first_name: z
      .string("El nombre es requerido")
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(20, "El nombre es demasiado largo"),
    last_name: z
      .string("El apellido es requerido")
      .min(3, "El apellido debe tener al menos 3 caracteres")
      .max(20, "El apellido es demasiado largo"),
    email: UniqueEmailSchema,
    password: z
      .string("La contraseña es requerida")
      .min(8, "La contraseña debe tener al menos 8 caracteres")
      .regex(/[A-Z]/, "Debe contener al menos una mayúscula")
      .regex(/[a-z]/, "Debe contener al menos una minúscula")
      .regex(/\d/, "Debe contener al menos un número"),
    confirmPassword: z.string("La confirmación de la contraseña es requerida"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.email("El correo electrónico no es válido"),
  password: z.string("La contraseña es requerida"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

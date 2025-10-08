import { GraduationCap } from "lucide-react";
import { Card } from "../../components/ui/card";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";
import { useLoginForm } from "../../hooks/auth/useLoginForm";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Spinner } from "../../components/ui/spinner";
import { useAdminStore } from "../../../store/auth_store";
const Login = () => {
  const methods = useLoginForm();
  const { isLoading } = useAdminStore();

  return (
    <Card className="max-w-md w-full mx-auto">
      <header>
        <div className="flex flex-col items-center justify-center text-center">
          <div className="bg-blue-600 p-3 rounded-full text-white mb-4">
            <GraduationCap size={35} />
          </div>
          <h1 className="text-2xl font-bold">UASistencia</h1>
          <p className="mt-2 text-gray-600">
            Sistema de Control de Asistencia Docente
          </p>
        </div>
      </header>
      <main className="mt-6 mx-auto w-full max-w-xl px-8">
        <Form {...methods}>
          <form className="space-y-6" onSubmit={methods.handleSubmit}>
            <FormField
              control={methods.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="admin@ejemplo.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={methods.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contraseña</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="********" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            

            <Button
              className="w-full bg-blue-500 hover:bg-blue-600 text-white cursor-pointer"
              disabled={isLoading}
            >
              {isLoading ? <Spinner /> : null}
              Iniciar Sesión
            </Button>
          </form>
        </Form>
        <div className="text-center cursor-pointer mt-3">
          <a className="mt-4 text-sm text-blue-400 hover:underline" href="/auth/register">
            ¿No tienes una cuenta? Regístrate aquí.
          </a>
        </div>
      </main>
    </Card>
  );
};

export default Login;

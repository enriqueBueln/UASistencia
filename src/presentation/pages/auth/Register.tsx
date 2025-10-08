import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../components/ui/form";
import { Input } from "../../components/ui/input";
import { GraduationCap, School, User } from "lucide-react";
import { useRegisterForm } from "../../hooks/auth/useRegisterForm";

const Register = () => {
  const methods = useRegisterForm();
  return (
    <Card>
      <header>
        <div className="flex flex-col items-center justify-center text-center">
          <div className="bg-blue-600 p-3 rounded-full text-white mb-4">
            <GraduationCap size={35} />
          </div>
          <h1 className="text-2xl font-bold">Registro de Institución</h1>
          <p className="mt-2 text-gray-600">
            Registra tu escuela y crea una cuenta de administrador
          </p>
        </div>
      </header>
      <main className="mt-6 mx-auto w-full max-w-3xl px-8">
        <Form {...methods}>
          <form className="space-y-6" onSubmit={methods.handleSubmit}>
            <div className="border-b border-gray-300 pb-2 mb-4">
              <div className="title flex items-center space-x-2">
                <School size={24} className="text-blue-600" />
                <h2 className="text-lg font-semibold">
                  Información de la Institución
                </h2>
              </div>
            </div>
            <FormField
              control={methods.control}
              name="school_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nombre de la Institución</FormLabel>
                  <FormControl>
                    <Input placeholder="Preparatoria CU Mochis" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="border-b border-gray-300 pb-2 mb-4">
              <div className="title flex items-center space-x-2">
                <User size={24} className="text-blue-600" />
                <h2 className="text-lg font-semibold">
                  Datos del Administrador
                </h2>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <FormField
                control={methods.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre(s)</FormLabel>
                    <FormControl>
                      <Input placeholder="Juan" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={methods.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Apellido(s)</FormLabel>
                    <FormControl>
                      <Input placeholder="Pérez" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={methods.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Correo Electrónico del Administrador</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="admin@ejemplo.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <FormField
                control={methods.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="********"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={methods.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Confirmar Contraseña</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="********"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white cursor-pointer">
              Registrar Institución
            </Button>
          </form>
        </Form>
      </main>
      <div className="text-center cursor-pointer">
        <a
          className="mt-2 text-sm text-blue-400 hover:underline"
          href="/auth/login"
        >
          ¿Ya tienes una cuenta? Inicia sesión aquí.
        </a>
      </div>
    </Card>
  );
};

export default Register;

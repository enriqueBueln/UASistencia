import { HeaderPage } from "../../components/ui/HeaderPage";

const Programas = () => {
  return (
    <div className="p-6 container mx-auto">
      <HeaderPage
        title="Gestión de Programas"
        subtitle="Aquí puedes gestionar los programas de la aplicación."
        buttonArray={[
          {
            text: "Agregar Programa",
            onClick: () => alert("Agregar Programa"),
          },
          {
            text: "Exportar Datos",
            onClick: () => alert("Exportar Datos"),
            disabled: true,
          },
        ]}
      />
    </div>
  );
};

export default Programas;

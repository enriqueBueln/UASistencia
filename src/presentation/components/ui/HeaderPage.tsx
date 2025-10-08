import { Button } from "./button";

type HeaderPageProps = {
  title: string;
  subtitle: string;
  buttonArray: {
    text: string;
    onClick: () => void;
    disabled?: boolean;
  }[];
};
export const HeaderPage = ({
  title,
  subtitle,
  buttonArray,
}: HeaderPageProps) => (
  <header className="header-page flex justify-between items-center mb-4">
    <div className="titles flex flex-col">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-gray-600">{subtitle}</p>
    </div>
    <div className="button-group">
      {buttonArray.map((button, index) => (
        // <button key={index} onClick={button.onClick} disabled={button.disabled}>
        //   {button.text}
        // </button>
        <Button
          onClick={button.onClick}
          disabled={button.disabled}
          key={index}
          className="ml-2 bg-blue-500 hover:bg-blue-600 text-white cursor-pointer p-5"
        >
          {button.text}
        </Button>
      ))}
    </div>
  </header>
);

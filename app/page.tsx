import { BasicCard } from "./Composants/cards";
import { New_Reservation } from "./Composants/db-request";
import { Input } from "./Composants/input";
import { H1, T } from "./Composants/police";

export default function Home() {
  return (
    <div className="grid grid-cols-3 grid-rows-4 min-h-screen">
      <BasicCard className="col-start-2 row-start-2">
        <H1 className="text-center">Nouvelle réservation</H1>
        <form action={New_Reservation} className="grid grid-cols-2 gap-2">
          <Input type="text" name="name" placeholder="Nom">
            Nom
          </Input>
          <Input type="text" name="phone" placeholder="phone">
            Téléphone
          </Input>
          <Input type="number" name="pers" placeholder="0-12">
            Nombre de Personnes
          </Input>
          <Input type="text" name="date" placeholder="dd/mm/yyyy">
            Date
          </Input>
          <button className=" p-1 my-2 col-span-2 border rounded-sm hover:bg-gray-50">
            Sauvegarder
          </button>
        </form>
      </BasicCard>
    </div>
  );
}

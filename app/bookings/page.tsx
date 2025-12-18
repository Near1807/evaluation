"use server";

import { format } from "path";
import { Get_Reservation } from "../Composants/db-request";
import { H2 } from "../Composants/police";
import { BasicCard } from "../Composants/cards";
import { Navigate } from "../Composants/navigation";

export default async function List() {
  const reservations = await Get_Reservation();
  return (
    <ul>
      {reservations.map((elem) => (
        <BasicCard key={elem.id} className="">
          <form
            className="flex flex-row grow-h grid grid-cols-10"
            action={Navigate.bind(null, elem.id)}
            key={elem.id}
          >
            <H2 className="col-start-1">{elem.name}</H2>
            <H2 className="col-start-2">{elem.pers}</H2>
            <H2 className="col-start-3">{elem.phone}</H2>
            <H2 className="col-start-4">{elem.date}</H2>
            <button className="col-start-9 border rounded-sm hover:bg-gray-100 ">
              update
            </button>
          </form>
        </BasicCard>
      ))}
    </ul>
  );
}

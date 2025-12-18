"use client";
import { H1 } from "@/app/Composants/police";
import { useParams } from "next/navigation";

export default function () {
  const params = useParams<{ id: string }>();
  return <H1>{`Insert data from id:${params.id}`}</H1>;
}

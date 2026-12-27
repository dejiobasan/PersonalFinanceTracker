import { Redirect } from "expo-router";
import { selectSessionStatus, useAppSelector } from "@/store";

export default function Index() {
  const status = useAppSelector(selectSessionStatus);
  return (
    <Redirect href={status === "authenticated" ? "/dashboard" : "/login"} />
  );
}

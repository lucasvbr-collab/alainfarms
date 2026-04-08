import { redirect } from "next/navigation";

/** Sem esta página, GET / devolve 404; rotas vivem só em /[locale]. */
export default function RootPage() {
  redirect("/en");
}

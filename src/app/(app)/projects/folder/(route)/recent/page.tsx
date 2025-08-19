import { redirect } from "next/navigation";
import FolderPage from "../[folder]/page";

export default function Page() {
  return <FolderPage params={Promise.resolve({ folder: "recent" })} />;
}

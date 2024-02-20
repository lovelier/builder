import Phone from "./phone";
import Scaffold from "@/widgets/scaffold";

export default function Screen() {
  return (
    <div className="flex flex-col justify-center items-center">
      <Phone>
        <Scaffold />
      </Phone>
    </div>
  );
}

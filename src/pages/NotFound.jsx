import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";

export default function NotFound() {

  return (

    <div className="min-h-[75vh] flex flex-col items-center justify-center bg-[#1C1B17] text-[#F1EADC] px-5 text-center">

      <p className="text-xs tracking-[5px] text-[#A9AD91]">

        URBANX / ERROR

      </p>

      <h1 className="text-[100px] md:text-[180px] font-light leading-none">

        404

      </h1>

      <h2 className="text-2xl md:text-4xl mt-5">

        Lost in Style.

      </h2>

      <p className="text-sm text-white/50 mt-4">

        The page you are looking for does not exist.

      </p>

      <Link
        to="/"
        className="mt-8 bg-[#F1EADC] text-[#1C1B17] px-7 py-4 flex items-center gap-3 text-sm hover:bg-white transition"
      >

        Back to Home

        <FiArrowUpRight size={18} />

      </Link>

    </div>

  );
}
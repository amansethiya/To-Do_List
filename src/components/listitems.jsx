import React from "react";
import ndone_img from "../assets/notcheck.svg";
import done_img from "../assets/check.svg";
import delete_img from "../assets/delete.svg";

const Listitems = ({ text, id, iscomplete, deletet, checked }) => {
  return (
    <>
      <div className="flex justify-between items-center mt-4 gap-5 max-w-full">
        <img
          src={iscomplete ? done_img : ndone_img}
          alt=""
          onClick={() => {
            checked(id);
          }}
          className="w-6 cursor-pointer "
        />
        <p
          className={`text-[#000000] text-xl ${iscomplete ? "line-through " : ""}`}
        >
          {text}
        </p>
        <img
          onClick={() => {
            deletet(id);
          }}
          src={delete_img}
          alt=""
          className="w-6  cursor-pointer"
        />
      </div>
    </>
  );
};

export default Listitems;

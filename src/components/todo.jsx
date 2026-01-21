import React, { useEffect, useRef, useState } from "react";
import todo_img from "../assets/todo.svg";
import Listitems from "./listitems";

const Todo = () => {
  const [todoList, setTodoList] = useState(
    localStorage.getItem("todo")
      ? JSON.parse(localStorage.getItem("todo"))
      : [],
  );
  const inputRef = useRef();
  const add = () => {
    const inputText = inputRef.current.value.trim();
    if (inputText === "") {
      return null;
    }
    const newTodo = {
      id: Date.now(),
      text: inputText,
      iscomplete: false,
    };
    setTodoList((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteTodo = (id) => {
    setTodoList((prevTodo) => {
      return prevTodo.filter((todo) => todo.id !== id);
    });
  };

  const done = (id) => {
    setTodoList((prevTodo) => {
      return prevTodo.map((todo) => {
        if (todo.id === id) {
          return { ...todo, iscomplete: !todo.iscomplete };
        }
        return todo;
      });
    });
  };
  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todoList));
  }, [todoList]);
  return (
    <div
      className="bg-[#525252] place-self-center w-11/12 max-w-md flex flex-col 
     min-h-157.5  p-7 rounded-xl  mt-15 border-4 border-[#5b5b5b]  border-t-40 pt-0"
    >
      {/*titlel */}
      <div className=" flex items-center mt-7 gap-5 ">
        <h1 className=" text-4xl font-bold text-[#d3d3d3]">To-Do List</h1>
        <img src={todo_img} alt="" className="w-15" />
      </div>
      {/*input field  */}
      <div
        className="flex gap-2 mt-5 bg-[#232222] rounded-xl justify-around p-2 border-2
       border-[#fffcfc] mb-5"
      >
        <input
          type="text"
          ref={inputRef}
          placeholder="list your tasks here"
          className="p-1 pl-2 w-75 text-1xl text-[#ffffff] border-2 rounded-xl border-[#6f6f6f]"
        />
        <button
          onClick={add}
          className=" bg-[#3e3e3e] p-1 w-25 text-1xl cursor-pointer text-[#ffffff] 
          border-2 rounded-xl border-[#6f6f6f]"
        >
          List+
        </button>
      </div>
      {/*input field  */}
      <div>
        {todoList.map((item, index) => {
          return (
            <Listitems
              key={index}
              text={item.text}
              id={item.id}
              iscomplete={item.iscomplete}
              deletet={deleteTodo}
              checked={done}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Todo;

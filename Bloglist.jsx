import React, { useContext } from "react";
import { Cont } from "./Blog";
import { useNavigate } from "react-router-dom";
export default function Bloglist() {
    const navigate=useNavigate()
  const { blogs } = useContext(Cont);

  return (
    <div style={{ padding: "20px" }}>
      {blogs.map((blog, index) => (
        <div
          key={index}
          style={{
            border: "1px solid #101010ff",
            margin: "10px",
            padding: "10px",
          }}
        >
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
        </div>
      ))}
      <button onClick={()=>navigate("/blog/new")}>create</button>
    </div>
  );
}



// import React, { useState } from "react";

// export default function BlogApp() {
//   const [blogs, setBlogs] = useState([]);
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   const addBlog = () => {
//     if (title === "" || content === "") {
//       alert("Enter both title and content");
//       return;
//     }

//     const newBlog = { title: title, content: content };
//     setBlogs([...blogs, newBlog]);

//     setTitle("");
//     setContent("");
//   };

//   return (
//     <div>
//       <h2 style={{ textAlign: "center" }}>📝 Simple Blog App</h2>

//       <input
//         type="text"
//         placeholder="Blog Title"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />

//       <textarea
//         placeholder="Write your blog..."
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//       />

//       <button onClick={addBlog}>Add Blog</button>

//       <div>
//         {blogs.length === 0 && <p>No blogs yet</p>}

//         {blogs.map((blog, index) => {
//           return (
//             <div key={index}>
//               <h3>{blog.title}</h3>
//               <p>{blog.content}</p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }






import React, { createContext, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

export const Cont = createContext();

export default function Blog() {
  const [blogs, setBlogs] = useState([]);

  const addBlog = (title, content) => {
    if (title === "" || content === "") {
      alert("Enter both title and content");
      return;
    }
    const newBlog = { title, content };
    setBlogs([...blogs, newBlog]);
  };

  return (
    <Cont.Provider value={{ blogs, addBlog }}>
      <div style={{ padding: "20px" }}>
        <nav style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
          <NavLink to="new">New Blog</NavLink>
          <NavLink to="list">Blog List</NavLink>
        </nav>

        {/* Outlet renders the nested routes (Newblog or Bloglist) */}
        <Outlet />
      </div>
    </Cont.Provider>
  );
}


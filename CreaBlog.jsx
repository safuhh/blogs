import React, { useContext } from 'react';

export default function CreaBlog() {
  const { blogs } = useContext(BlogContext); 

  return (
    <div>
        <ul>
            {
                blogs.map((item,i)=>(
                    <li key={i}>{item}</li>
                ))
            }
        </ul>
    </div>
  );
}


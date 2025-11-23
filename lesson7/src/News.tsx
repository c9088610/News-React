import React from "react";


interface NewsProps {
  title: string;
  content: string;
}

const News:React.FC<NewsProps> = ({ title, content }) => (
  <div>
    <h2>{title}</h2>
    <p>{content}</p>
  </div>
);

export default News;
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          setPost(null);
        } else {
          setPost(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setPost(null);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <h2>Загрузка поста...</h2>;
  if (!post) return <h2>Пост не найден</h2>;

  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </article>
  );
};

export default PostDetail;

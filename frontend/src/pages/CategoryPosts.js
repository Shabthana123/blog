import { useEffect, useState } from "react";
import Post from "../components/posts";
import axios from "axios";
import { useParams } from "react-router-dom";

// use CORS policy- to get response from server

export default function CategoryPosts() {
  // use hook of usestate
  const [posts, setPost] = useState([]);
  const [category, setCategory] = useState([]);

  const { id } = useParams();

  const fetchPosts = async () => {
    const response = await axios.get(
      `http://localhost:8000/api/posts/category/${id}`
    );
    setPost(response.data);
  };

  const featchCategory = async () => {
    const response = await axios.get(
      `http://localhost:8000/api/categories/${id}`
    );
    setCategory(response.data);
  };

  // to get post data from api
  useEffect(() => {
    fetchPosts();
    featchCategory();
  }, []);

  if (!category) {
    return <p>Loading...</p>;
  }

  return (
    <>
      {/* <Header /> */}
      <main>
        <div class="container mt-4">
          <div class="row">
            <div class="col-lg-8">
              <h1 class="mb-4">{category.name}</h1>

              {posts.length > 0 ? (
                posts.map((post) => <Post post={post} />)
              ) : (
                <h4>No Posts Available</h4>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* <Footer /> */}
    </>
  );
}

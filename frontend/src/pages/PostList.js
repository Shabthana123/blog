import { useEffect, useState } from "react";
import Post from "../components/posts";
import axios from "axios";
import { Link } from "react-router-dom";

// use CORS policy- to get response from server

export default function PostList() {
  // use hook of usestate
  const [posts, setPost] = useState([]);
  const [categories, setCategories] = useState([]);

  const fetchPosts = async () => {
    const response = await axios.get("http://localhost:8000/api/posts");
    setPost(response.data);
  };

  const featchCategories = async () => {
    const response = await axios.get("http://localhost:8000/api/categories");
    setCategories(response.data);
  };

  // to get post data from api
  useEffect(() => {
    fetchPosts();
    featchCategories();
  }, []);

  return (
    <>
      {/* <Header /> */}
      <main>
        <div class="container mt-4">
          <div class="row">
            <div class="col-lg-8">
              <h1 class="mb-4">Latest Posts</h1>
              {posts.length > 0 ? (
                posts.map((post) => <Post post={post} />)
              ) : (
                <h4>No Posts Available</h4>
              )}
            </div>
            <div class="col-lg-4">
              <div class="card mb-4">
                <div class="card-body">
                  <h5 class="card-title">About Me</h5>
                  <p class="card-text">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                </div>
              </div>

              <div class="card mb-4">
                <div class="card-body">
                  <h5 class="card-title">Categories</h5>
                  <ul class="list-group">
                    {categories.map((category) => (
                      <li class="list-group-item">
                        <Link
                          to={`/posts/category/${category._id}`}
                          class="text-black"
                        >
                          {category.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* <Footer /> */}
    </>
  );
}

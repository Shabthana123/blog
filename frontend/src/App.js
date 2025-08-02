// import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import CategoryPosts from "./pages/CategoryPosts";
import PostDetails from "./pages/PostDetail";
import PostList from "./pages/PostList";

// set react router (npm i react-router-dom)
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
function App() {
  return (
    <div className="App">
      {/* <PostList /> */}
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<PostList />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="/posts/category/:id" element={<CategoryPosts />} />
          <Route
            path="/posts/category/:id/posts/:id"
            element={<PostDetails />}
          />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;

import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./assets/components/Layout";
import Loader from "./assets/components/Loader";

const Home = lazy(() => import("./assets/pages/Home"));
const About = lazy(() => import("./assets/pages/About"));
const Posts = lazy(() => import("./assets/pages/Posts"));
const PostDetail = lazy(() => import("./assets/pages/PostDetail"));
const NotFound = lazy(() => import("./assets/pages/NotFound"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="posts" element={<Posts />} />
            <Route path="posts/:id" element={<PostDetail />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;

import { Suspense, useEffect, useState } from "react";
import { getPosts } from "./api/article-api";
import { Route, Routes } from "react-router-dom";
import { lazy } from "react";
import HomePage from "./pages/HomePage";
import ArticlesPage from "./pages/ArticlesPage";
import ArticleDetailsPage from "./pages/ArticleDetailsPage";
import AboutPage from "./pages/AboutPage";

// const HomePage = lazy(() => import("./pages/HomePage"));
// const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
// const ArticleDetailsPage = lazy(() => import("./pages/ArticleDetailsPage"));
// const AboutPage = lazy(() => import("./pages/AboutPage"));

function App() {
  const [posts, setPosts] = useState([]);
  return (
    <div>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Routes>
          <Route to="/" element={<HomePage/>}/>
          <Route to="/articles" element={<ArticlesPage/>}/>
          <Route to="/articles/:articleId" element={<ArticleDetailsPage/>}/>
          <Route to="/about" element={<AboutPage/>}/>
          <Route to="*" element={<p>Not found</p>}/>
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
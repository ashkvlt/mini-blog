import { Routes, Route } from "react-router-dom";
import Layout from "./layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Articles from "./pages/Articles";
import Article from "./pages/Article";
import ArticleComments from "./pages/ArticleComments";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import ProtectedRoute from "./routes/ProtectedRoute";
import Help from "./pages/Help";
import ProfileLayout from "./pages/ProfileLayout";
import ProfileInfo from "./pages/ProfileInfo";
import ProfilePosts from "./pages/ProfilePosts";
import Editor from "./pages/Editor";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />

        {/* ARTICLES */}
        <Route path="articles" element={<Articles />}>
          <Route index element={<p>Sélectionnez un article</p>} />
          <Route path=":id" element={<Article />} />
          <Route path=":id/comments" element={<ArticleComments />} />
          <Route path="*" element={<p>Section Articles : page introuvable.</p>} />
        </Route>

        {/* LOGIN / ADMIN */}
        <Route path="login" element={<Login />} />
        <Route path="admin" element={
          <ProtectedRoute>
            <Admin />
          </ProtectedRoute>
        } />

        {/* HELP */}
        <Route path="help" element={<Help />} />

        {/* PROFILE */}
        <Route path="profile" element={<ProfileLayout />}>
          <Route index element={<p>Choisissez une section</p>} />
          <Route path="info" element={<ProfileInfo />} />
          <Route path="posts" element={<ProfilePosts />} />
        </Route>

        {/* EDITOR (rôle) */}
        <Route path="editor" element={<Editor />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

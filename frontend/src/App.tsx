import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { ProfileProvider } from '@/context/ProfileContext';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { AuthProvider, RequireAuth } from '@/admin/AuthContext';
import Home from '@/pages/Home';
import { ResourcePage } from '@/admin/ResourcePage';
import { experiencesCfg, postsCfg, projectsCfg, skillCategoriesCfg, skillsCfg } from '@/admin/resources';

const About = lazy(() => import('@/pages/About'));
const Skills = lazy(() => import('@/pages/Skills'));
const Projects = lazy(() => import('@/pages/Projects'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Experience = lazy(() => import('@/pages/Experience'));
const Blog = lazy(() => import('@/pages/Blog'));
const PostDetail = lazy(() => import('@/pages/PostDetail'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));
const Ataaba = lazy(() => import('@/pages/Ataaba'));
const SenStarNet = lazy(() => import('@/pages/SenStarNet'));
const SurveillanceMaritime = lazy(() => import('@/pages/SurveillanceMaritime'));
const OpensslCryptographie = lazy(() => import('@/pages/OpensslCryptographie'));

const AdminLayout = lazy(() => import('@/admin/AdminLayout'));
const Login = lazy(() => import('@/admin/Login'));
const Dashboard = lazy(() => import('@/admin/Dashboard'));
const MessagesPage = lazy(() => import('@/admin/MessagesPage'));
const MediaPage = lazy(() => import('@/admin/MediaPage'));
const ProfilePage = lazy(() => import('@/admin/ProfilePage'));

function ProfilePageWithProvider() {
  return <ProfileProvider><ProfilePage /></ProfileProvider>;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/admin/*" element={
              <AuthProvider>
                <Routes>
                  <Route path="login" element={<Login />} />
                  <Route element={<RequireAuth><AdminLayout /></RequireAuth>}>
                    <Route index element={<Dashboard />} />
                    <Route path="projects" element={<ResourcePage cfg={projectsCfg} />} />
                    <Route path="skill-categories" element={<ResourcePage cfg={skillCategoriesCfg} />} />
                    <Route path="skills" element={<ResourcePage cfg={skillsCfg} />} />
                    <Route path="experiences" element={<ResourcePage cfg={experiencesCfg} />} />
                    <Route path="posts" element={<ResourcePage cfg={postsCfg} />} />
                    <Route path="messages" element={<MessagesPage />} />
                    <Route path="media" element={<MediaPage />} />
                    <Route path="profile" element={<ProfilePageWithProvider />} />
                  </Route>
                </Routes>
              </AuthProvider>
            } />
            <Route path="/ataaba" element={<Ataaba />} />
            <Route path="/sen-star-net" element={<SenStarNet />} />
            <Route path="/surveillance-maritime" element={<SurveillanceMaritime />} />
            <Route path="/openssl-cryptographie" element={<OpensslCryptographie />} />
            <Route element={<ProfileProvider><PublicLayout /></ProfileProvider>}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="skills" element={<Skills />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/:slug" element={<ProjectDetail />} />
              <Route path="experience" element={<Experience />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<PostDetail />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  );
}

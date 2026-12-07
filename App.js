import { useEffect, useState } from "react";
import { Routes, Route, Navigate, Link, useLocation, useNavigate, useParams } from "react-router-dom";
import SideNav from "./components/SideNav";
import AuthBar from "./components/AuthBar";
import BackButton from "./components/BackButton";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Quiz from "./pages/Quiz";
import ForYou from "./pages/ForYou";
import Home from "./pages/Home";
import SchoolDirectory from "./pages/SchoolDirectory";
import SchoolDetails from "./pages/SchoolDetails";
import CoursesPage from "./pages/CoursesPage";
import AdmissionPage from "./pages/AdmissionPage";
import TuitionFees from "./pages/TuitionFees";
import Scholarships from "./pages/Scholarships";
import SchoolComparison from "./pages/SchoolComparison";
import { getSchools, getSchoolById } from "./services/schoolService";

function useSchool() {
  const { id } = useParams();
  const [school, setSchool] = useState(null);
  useEffect(() => {
    let ignore = false;
    setSchool(null);
    getSchoolById(id).then((found) => {
      if (!ignore) setSchool(found);
    });
    return () => { ignore = true; };
  }, [id]);
  return school;
}

function DirectoryRoute() {
  const navigate = useNavigate();
  const [schools, setSchools] = useState([]);
  useEffect(() => {
    getSchools().then(setSchools);
  }, []);
  return <SchoolDirectory schools={schools} onViewDetails={(s) => navigate(`/schools/${s.id}`)} />;
}

function DetailsRoute() {
  const navigate = useNavigate();
  const { id } = useParams();
  const school = useSchool();
  return (
    <SchoolDetails
      school={school}
      onViewCourses={() => navigate(`/schools/${id}/courses`)}
      onViewAdmission={() => navigate(`/schools/${id}/admission`)}
    />
  );
}

function CoursesRoute() {
  const school = useSchool();
  return <CoursesPage school={school} courses={school?.courses || []} />;
}

function AdmissionRoute() {
  const school = useSchool();
  return (
    <AdmissionPage
      school={school}
      requirements={school?.requirements || []}
      steps={school?.admissionSteps || []}
    />
  );
}

// Where a person lands right after logging in or signing up:
// first time -> the questions; otherwise -> their picks (or the page they were trying to open).
function AfterAuth() {
  const { user } = useAuth();
  const { state } = useLocation();
  const from = state?.from;
  let target = "/for-you";
  if (!user.quizDone) target = "/quiz";
  else if (from && from !== "/") target = from;
  return <Navigate to={target} replace />;
}

function Shell() {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait until the server says whether there's a session, so a refresh doesn't flash the log in page
  if (loading) {
    return <main><p className="muted" role="status">Loading...</p></main>;
  }

  // Logged out: the only things anyone can see are Log in and Sign up
  if (!user) {
    return (
      <>
        <header className="topbar">
          <Link to="/login" className="top-logo">Aka<span>Campus</span></Link>
        </header>
        <main>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<Navigate to="/login" replace state={{ from: location.pathname }} />} />
          </Routes>
        </main>
      </>
    );
  }

  // Every page gets a Back button, except Home (the starting point) and the quiz (it has its own Back)
  const showBack = !["/", "/quiz"].includes(location.pathname);

  return (
    <>
      <SideNav />
      <AuthBar />
      <main>
        {showBack && <BackButton />}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<AfterAuth />} />
          <Route path="/signup" element={<AfterAuth />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/for-you" element={<ForYou />} />
          <Route path="/schools" element={<DirectoryRoute />} />
          <Route path="/schools/:id" element={<DetailsRoute />} />
          <Route path="/schools/:id/courses" element={<CoursesRoute />} />
          <Route path="/schools/:id/admission" element={<AdmissionRoute />} />
          <Route path="/tuition-fees" element={<TuitionFees />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/compare" element={<SchoolComparison />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}

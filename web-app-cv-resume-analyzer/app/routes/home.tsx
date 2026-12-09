import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import ResumeCard from "~/components/ResumeCard";
import {usePuterStore} from "~/lib/puter";
import {Link, useNavigate} from "react-router";
import {useEffect, useState} from "react";
import resume from "~/routes/resume";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResumindAE" },
    { name: "description", content: "Resumen inteligente para el trabajo deseado!" },
  ];
}

export default function Home() {
    const { isLoading, auth, kv } = usePuterStore();
    const navigate = useNavigate();
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loadingResumes, setLoadingResumes] = useState(false);


    useEffect(() =>{
        if (!auth.isAuthenticated) navigate('/auth?next=/');
    }, [auth.isAuthenticated])

    useEffect(() => {
        const loadResumes = async () => {
            setLoadingResumes(true);

            const resumes = (await kv.list('resume:*', true)) as KVItem[];

            const parsedResumes = resumes?.map((resume) => (
                JSON.parse(resume.value) as Resume
            ))
            console.log("Parsed Resumes", parsedResumes);
            setResumes(parsedResumes || []);
            setLoadingResumes(false);
        }

        loadResumes();
    }, []);


    return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar/>

      <section className="main-section">
          <div className="page-heading py-16">
            <h1>Sigue tus puestos y resume ratings</h1>

              {!loadingResumes && resumes?.length === 0 ? (
                <h2>No hay CV's encontrados. Sube tu primer CV para obtener tu retroalimentación</h2>

              ): (
                <h2>Revisa tus vacantes y sorpréndete con la retroalimentación de la IA</h2>
              )}
          </div>

          {loadingResumes && (
              <div className="flex flex-col items-center justify-center">
                  <img src="/images/resume-scan-2.gif" className="w-[200px]"/>
              </div>
          )}


      {!loadingResumes && resumes.length > 0 && (
      <div className="resumes-section">
          {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume}/>
          ))}
      </div>
      )}

          {!loadingResumes && resumes.length === 0 && (
              <div className="flex flex-col items-center justify-center mt-10 gap-4">
                <Link to="/upload" className="primary-button w-fit text-xl font-semibold">
                    Subir CV
                </Link>
              </div>
          )}

      </section>
  </main>;
}

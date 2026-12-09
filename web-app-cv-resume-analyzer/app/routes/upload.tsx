import {type FormEvent, useState} from 'react'
import Navbar from "~/components/Navbar";
import FileUploader from "~/components/FileUploader";
import {usePuterStore} from "~/lib/puter";
import {useNavigate} from "react-router";
import {convertPdfToImage} from "~/lib/pdf2img";
import {generateUUID} from "~/lib/format";
import {prepareInstructions} from "../../constants";


const Upload = () => {
    const { auth, isLoading, fs, ai, kv } = usePuterStore();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState('');
    const [file, setFile] = useState<File | null>(null);


    const handleFileSelect = (file: File | null) => {
        setFile(file);
    }

    const handleAnalyze = async ({ companyName, jobTitle, jobDescription, file } : { companyName : string, jobTitle : string, jobDescription : string, file : File }) => {
        setIsProcessing(true);
        setStatusText('Subiendo tu CV...');
        const uploadedFile = await fs.upload([file])

        if(!uploadedFile) return setStatusText('Error al subir el CV');

        setStatusText('Convirtiendo a imagen...');
        const imageFile = await convertPdfToImage(file);
        if (!imageFile.file) {
            const msg = imageFile.error || 'Error al convertir el PDF a imagen';
            console.error('PDF conversion error:', msg, imageFile);
            setStatusText(msg);
            setIsProcessing(false);
            return;
        }

        setStatusText('Subiendo la imagen...');
        const uploadedImage = await fs.upload([imageFile.file]);
        if(!uploadedImage) return setStatusText('Error al subir la imagen');

        setStatusText('Preparando datos...');
        const uuid = generateUUID()
        const data = {
            id: uuid,
            resumePath: uploadedFile.path,
            imagePath: uploadedImage.path,
            companyName, jobTitle, jobDescription,
            feedback: '',
        }

        await kv.set(`resume:${uuid}`, JSON.stringify(data));
        setStatusText('Analizando...');

        const feedback = await ai.feedback(
            uploadedFile.path,
            prepareInstructions({jobTitle, jobDescription})
        )

        if (!feedback) {
            setStatusText('Error al analizar el CV');
            setIsProcessing(false);
            return;
        }

        const rawContent = feedback.message?.content as any;
        const feedbackText = typeof rawContent === 'string' ? rawContent : rawContent?.[0]?.text;

        try {
            data.feedback = JSON.parse(feedbackText);
        } catch (e) {
            setStatusText('Error al procesar la respuesta de la IA');
            console.error('AI feedback parse error', e, { feedback });
            setIsProcessing(false);
            return;
        }

        await kv.set(`resume:${uuid}`, JSON.stringify(data));
        setStatusText('Análisis completado, redireccionando...');
        console.log(data);
        navigate(`/resume/${uuid}`);
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        const form = e.currentTarget.closest('form');
        if (!form) return;
        const formData = new FormData(form);

        const companyName = formData.get('company-name') as string;
        const jobTitle = formData.get('job-title') as string;
        const jobDescription = formData.get('job-description') as string;

        if(!file) return;

        handleAnalyze( {companyName, jobTitle, jobDescription, file})
    }

    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <Navbar/>
            <section className="main-section">
                <div className="page-heading py-16">
                    <h1>Retroalimentación inteligente para el trabajo de tus sueños</h1>
                    {isProcessing ? (
                        <>
                            <h2>{statusText}</h2>
                            <img src="/images/resume-scan.gif" className="w-full" />
                        </>
                    ) : (
                        <h2>Pon tu CV para un análisis de puntaje y consejos para mejorar</h2>
                    )}
                    {!isProcessing && (
                        <form id="upload-form" onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
                            <div className="form-div">
                                <label htmlFor="company-name">Nombre de la empresa</label>
                                <input type="text" name="company-name" placeholder="Nombre de la empresa" id="company-name" />
                            </div>
                            <div className="form-div">
                                <label htmlFor="job-title">Nombre de la vacante</label>
                                <input type="text" name="job-title" placeholder="Nombre de la vacante" id="job-title" />
                            </div>
                            <div className="form-div">
                                <label htmlFor="job-description">Descripción de la vacante</label>
                                <textarea rows={5} name="job-description" placeholder="Descripción de la vacante" id="job-description" />
                            </div>
                            <div className="form-div">
                                <label htmlFor="uploader">Subir CV</label>
                                <FileUploader onFileSelect={handleFileSelect} />
                            </div>

                            <button className="primary-button" type="submit">
                                Analizar CV
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </main>
    )
}
export default Upload

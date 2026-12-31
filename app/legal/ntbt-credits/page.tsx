import Link from 'next/link';
import SecondaryPageShell from '@/app/components/SecondaryUI';

export const metadata = {
    title: 'Créditos de NTBT | Conecta+',
    description: 'Atribución y licencia de la Nueva Traducción BibliaTodo incluida en Conecta+.',
};

export default function NTBTCreditsPage() {
    return (
        <SecondaryPageShell>
            <main className="container py-5" style={{ maxWidth: 780 }}>
                <Link href="/dashboard/bible" className="btn btn-outline-secondary rounded-pill mb-4">
                    Volver a la Biblia
                </Link>

                <article className="card ui-surface border-0 shadow-sm rounded-4">
                    <div className="card-body p-4 p-md-5">
                        <p className="text-uppercase small fw-bold text-primary mb-2" style={{ letterSpacing: '0.08em' }}>
                            Créditos y licencia
                        </p>
                        <h1 className="h2 fw-bold mb-3">Nueva Traducción BibliaTodo (NTBT)</h1>
                        <p className="lead">Texto español NTBT © BibliaTodo LLC, en lo relativo a sus aportaciones propias. Publicado por BibliaTodo Bible Society.</p>

                        <div className="alert alert-info border-0 rounded-4 mt-4">
                            Conecta+ incluye la NTBT para lectura digital y sin conexión conforme al acuerdo gratuito de uso y distribución proporcionado con la edición.
                        </div>

                        <h2 className="h5 mt-4">Atribución oficial</h2>
                        <p>
                            La traducción y su edición pertenecen a BibliaTodo. Consulta la{' '}
                            <a href="https://www.bibliatodo.org/es/ntbt/" target="_blank" rel="noreferrer">
                                página oficial de la NTBT de BibliaTodo Bible Society
                            </a>.
                        </p>

                        <h2 className="h5 mt-4">Integridad y alcance</h2>
                        <p className="mb-2">Conecta+ no modifica el texto bíblico ni presenta a BibliaTodo como patrocinador, socio o certificador de la aplicación.</p>
                        <p className="mb-0">Los comentarios, diseños y funciones de Conecta+ son propios y se mantienen diferenciados del texto de la traducción.</p>

                        <div className="d-flex flex-wrap gap-2 mt-4">
                            <a className="btn btn-primary rounded-pill" href="https://www.bibliatodo.org/es/ntbt/" target="_blank" rel="noreferrer">
                                Ver NTBT en BibliaTodo
                            </a>
                            <a className="btn btn-outline-secondary rounded-pill" href="mailto:info@bibliatodo.org">
                                Contactar a BibliaTodo
                            </a>
                        </div>
                    </div>
                </article>
            </main>
        </SecondaryPageShell>
    );
}

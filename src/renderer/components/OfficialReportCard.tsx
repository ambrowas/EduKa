// JSX runtime automatic - no React import needed
import { ReportCard, Student } from '../types';
import { SimulatedQR } from './SimulatedQR';
import { MOCK_SUBJECTS } from '../constants';

interface OfficialReportCardProps {
  report: ReportCard;
  student: Student;
  isPreview?: boolean;
}

export const OfficialReportCard: React.FC<OfficialReportCardProps> = ({ report, student, isPreview = false }) => {
  const getSubjectName = (id: string) => MOCK_SUBJECTS.find(s => s.id === id)?.name || id;

  const calculateAverage = () => {
    if (report.grades.length === 0) return "0.0";
    const sum = report.grades.reduce((acc, curr) => acc + curr.score, 0);
    return (sum / report.grades.length).toFixed(1);
  };

  const avg = calculateAverage();
  const isPassing = parseFloat(avg) >= 5;

  return (
    <div
      className={`bg-white text-black font-serif relative overflow-hidden ${isPreview ? 'shadow-lg scale-90 origin-top' : ''}`}
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '20mm',
        margin: '0 auto',
        border: isPreview ? '1px solid #e2e8f0' : 'none'
      }}
    >
      {/* Watermark with updated color */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none z-0">
        <div className="w-96 h-96 rounded-full border-[20px] border-guinea-green"></div>
      </div>

      {/* Header */}
      <div className="text-center z-10 relative mb-8 border-b-2 border-guinea-green pb-4">
        <h1 className="text-xl font-bold uppercase tracking-widest text-slate-800">República de Guinea Ecuatorial</h1>
        <h2 className="text-sm font-semibold uppercase text-guinea-red">Ministerio de Educación, Ciencia y Deportes</h2>
        <div className="flex justify-center my-4 space-x-0 overflow-hidden rounded border border-gray-100 w-32 mx-auto">
          {/* Bandera Horizontal: Verde, Blanco, Rojo, y Azul (simbólico) */}
          <div className="w-8 h-2 bg-guinea-green"></div>
          <div className="w-8 h-2 bg-white border-y border-gray-100"></div>
          <div className="w-8 h-2 bg-guinea-red"></div>
          <div className="w-8 h-2 bg-guinea-blue"></div>
        </div>
        <h3 className="text-2xl font-bold mt-2 font-serif text-slate-900">BOLETÍN DE NOTAS UNIFICADO</h3>
        <p className="text-sm text-slate-500">Documento Oficial - Edu.K</p>
      </div>

      {/* Student Info */}
      <div className="grid grid-cols-2 gap-6 mb-8 text-sm z-10 relative">
        <div className="border p-4 rounded-sm border-slate-200">
          <p className="text-slate-500 uppercase text-xs">Alumno/a</p>
          <p className="font-bold text-lg">{student.lastName1} {student.lastName2}, {student.firstName}</p>
          <p className="text-slate-600 mt-1">Matrícula: <span className="font-mono text-guinea-blue font-bold">{student.matricula}</span></p>
        </div>
        <div className="border p-4 rounded-sm border-slate-200">
          <p className="text-slate-500 uppercase text-xs">Centro Educativo</p>
          <p className="font-bold text-lg">Instituto Nacional Rey Malabo</p>
          <p className="text-slate-600 mt-1">Curso: 2024-2025 | Trimestre: {report.term}º</p>
        </div>
      </div>

      {/* Grades Table */}
      <table className="w-full text-left text-sm mb-8 z-10 relative border-collapse">
        <thead>
          <tr className="bg-slate-100 border-b-2 border-slate-800">
            <th className="p-3 uppercase tracking-wider text-xs font-bold">Asignatura</th>
            <th className="p-3 text-right uppercase tracking-wider text-xs font-bold w-32">Calificación</th>
            <th className="p-3 uppercase tracking-wider text-xs font-bold w-48">Estado</th>
          </tr>
        </thead>
        <tbody>
          {report.grades.map((grade) => (
            <tr key={grade.subjectId} className="border-b border-slate-200 hover:bg-slate-50">
              <td className="p-3 font-medium">{getSubjectName(grade.subjectId)}</td>
              <td className="p-3 text-right font-mono font-bold text-lg">
                {grade.score.toFixed(1)}
              </td>
              <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${grade.score >= 5 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {grade.score >= 5 ? 'Apto' : 'Suspenso'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="bg-slate-50 border-t-2 border-slate-800">
            <td className="p-4 font-bold uppercase text-right">Promedio Global</td>
            <td className="p-4 text-right font-mono font-bold text-xl">{avg}</td>
            <td className="p-4 font-bold">
              {isPassing ? 'PROMOCIONA' : 'REQUIERE RECUPERACIÓN'}
            </td>
          </tr>
        </tfoot>
      </table>

      {/* Behavioral & Footer */}
      <div className="flex justify-between items-end mt-12 mb-12 z-10 relative">
        <div className="text-sm">
          <h4 className="font-bold border-b border-slate-300 mb-2 pb-1">Evaluación Conductual</h4>
          <div className="flex space-x-8">
            <div>Conducta: <span className="font-mono font-bold">{report.conduct}/10</span></div>
            <div>Puntualidad: <span className="font-mono font-bold">{report.punctuality}/10</span></div>
          </div>
        </div>
      </div>

      {/* Verification Footer */}
      <div className="mt-auto border-t-2 border-slate-200 pt-8 flex items-center justify-between z-10 relative">
        <div className="flex items-center space-x-4">
          <SimulatedQR value={`https://edu.k/verify/${report.id}`} size={96} />
          <div className="text-xs text-slate-500 max-w-[200px]">
            <p className="font-bold mb-1 text-guinea-green">Verificación Oficial</p>
            <p>Escanee este codigo para validar la autenticidad en Edu.K.</p>
            <p className="font-mono mt-1 text-[10px]">{report.id}</p>
          </div>
        </div>

        <div className="text-center">
          {report.status === 'LOCKED' ? (
            <div className="flex flex-col items-center">
              <div className="font-script text-3xl text-guinea-blue mb-2 transform -rotate-6">Firma Digital</div>
              <div className="h-px w-40 bg-slate-400"></div>
              <p className="text-xs uppercase mt-1 text-slate-500">Director del Centro</p>
              <p className="text-[10px] font-mono text-slate-400 mt-1">Hash: {report.teacherSignature}</p>
            </div>
          ) : (
            <div className="text-red-500 font-bold border-2 border-red-500 p-2 transform -rotate-12 opacity-50">
              BORRADOR NO VÁLIDO
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import { useState } from 'react';
import { MapContainer, TileLayer, Marker, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { SCHOOL_LOCATIONS } from '../constants';
import { SchoolGeoData } from '../types';
import { Icons } from '../components/Icons';

// Fix for default Leaflet icon issues in React
const createCustomIcon = (status: string) => {
    let colorClass = 'text-guinea-blue';
    if (status === 'alert') colorClass = 'text-guinea-red';
    if (status === 'offline') colorClass = 'text-slate-500';

    // We use a divIcon to render Lucide icons as markers
    return L.divIcon({
        className: 'custom-marker',
        html: `<div class="bg-white p-1.5 rounded-full shadow-lg border-2 border-white ${colorClass} transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8">
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
           </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32]
    });
};

export const SchoolMap = () => {
    const [selectedSchool, setSelectedSchool] = useState<SchoolGeoData | null>(null);
    const [viewMode, setViewMode] = useState<'map' | 'table'>('map');

    // Initial center between Bioko and Continent (approximate)
    const mapCenter: [number, number] = [2.5, 9.8];
    const defaultZoom = 8;

    const renderDetailsSidebar = () => {
        if (!selectedSchool) return null;

        return (
            <div className={`w-96 bg-white rounded-xl shadow-xl border border-gray-200 transition-all duration-300 flex flex-col h-full transform translate-x-0 shrink-0`}>
                <div className="bg-guinea-blue/5 p-4 border-b border-guinea-blue/10 flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-guinea-blue">{selectedSchool.district}</span>
                            {selectedSchool.code && <span className="bg-guinea-blue/10 text-guinea-blue text-[10px] px-1.5 py-0.5 rounded font-mono">{selectedSchool.code}</span>}
                        </div>
                        <h3 className="font-bold text-lg text-slate-800 leading-tight mt-1">{selectedSchool.name}</h3>
                    </div>
                    <button onClick={() => setSelectedSchool(null)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 shadow-sm border border-gray-100">
                        <Icons.Close className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-5 space-y-6 flex-1 overflow-y-auto">
                    {/* Contact Info */}
                    {(selectedSchool.phone || selectedSchool.email) && (
                        <div className="space-y-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                            {selectedSchool.phone && (
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Icons.Phone className="w-4 h-4 text-slate-400" />
                                    <span>{selectedSchool.phone}</span>
                                </div>
                            )}
                            {selectedSchool.email && (
                                <div className="flex items-center gap-3 text-sm text-slate-600">
                                    <Icons.Mail className="w-4 h-4 text-slate-400" />
                                    <span>{selectedSchool.email}</span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Director */}
                    <div>
                        <label className="text-xs text-slate-500 uppercase font-semibold">Dirección</label>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                                <Icons.Users className="w-4 h-4" />
                            </div>
                            <span className="font-medium text-slate-800">{selectedSchool.directorName}</span>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <label className="text-xs text-slate-500">Matrícula</label>
                            <p className="text-xl font-bold text-slate-800">{selectedSchool.studentsCount}</p>
                            <div className="flex gap-2 mt-1 text-[10px] text-slate-500 font-medium">
                                <span>M: {selectedSchool.girlsCount || Math.floor(selectedSchool.studentsCount / 2)}</span>
                                <span>H: {selectedSchool.boysCount || Math.ceil(selectedSchool.studentsCount / 2)}</span>
                            </div>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex flex-col justify-between">
                            <label className="text-xs text-slate-500">Nivel</label>
                            <p className="text-sm font-bold text-slate-800">{selectedSchool.level}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <label className="text-xs text-slate-500">Profesores</label>
                            <p className="text-lg font-bold text-slate-800">{selectedSchool.teachersCount || 0}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <label className="text-xs text-slate-500">Admin/Servicios</label>
                            <p className="text-lg font-bold text-slate-800">{selectedSchool.adminStaffCount || 0}</p>
                        </div>
                    </div>

                    {/* Status Box */}
                    <div>
                        <label className="text-xs text-slate-500 uppercase font-semibold">Estado del Sistema</label>
                        <div className={`mt-2 p-3 rounded-lg border flex items-center gap-3 ${selectedSchool.status === 'active' ? 'bg-green-50 border-green-100 text-green-800' :
                            selectedSchool.status === 'alert' ? 'bg-red-50 border-red-100 text-red-800' :
                                'bg-gray-50 border-gray-200 text-gray-800'
                            }`}>
                            {selectedSchool.status === 'active' && <Icons.Check className="w-5 h-5" />}
                            {selectedSchool.status === 'alert' && <Icons.Alert className="w-5 h-5" />}
                            {selectedSchool.status === 'offline' && <Icons.Lock className="w-5 h-5" />}
                            <div className="text-sm font-medium">
                                {selectedSchool.status === 'active' && 'Operativo - Sincronizado'}
                                {selectedSchool.status === 'alert' && 'Revisión Requerida'}
                                {selectedSchool.status === 'offline' && 'Modo Offline Activado'}
                            </div>
                        </div>
                    </div>

                    {/* Performance Tracking */}
                    {selectedSchool.performanceRating !== undefined && (
                        <div>
                            <label className="text-xs text-slate-500 uppercase font-semibold">Rendimiento Escolar</label>
                            <div className={`mt-2 p-3 rounded-lg border flex justify-between items-center ${selectedSchool.performanceRating < 5 ? 'bg-guinea-red/10 border-guinea-red/20' : selectedSchool.performanceRating < 7 ? 'bg-orange-500/10 border-orange-500/20' : 'bg-guinea-green/10 border-guinea-green/20'}`}>
                                <div className="flex flex-col">
                                    <span className="text-xs font-bold text-slate-600">Índice General</span>
                                    <span className="text-[10px] text-slate-400">Evaluación media anual</span>
                                </div>
                                <div className={`text-2xl font-black ${selectedSchool.performanceRating < 5 ? 'text-guinea-red' : selectedSchool.performanceRating < 7 ? 'text-orange-500' : 'text-guinea-green'}`}>
                                    {selectedSchool.performanceRating}/10
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-100">
                        <button className="w-full py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 transition flex items-center justify-center gap-2">
                            <Icons.Search className="w-4 h-4" />
                            Ver Boletines Emitidos
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="space-y-4 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-slate-800">Centros Escolares</h2>
                <div className="flex gap-2">
                    <button
                        onClick={() => { setViewMode('map'); setSelectedSchool(null); }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${viewMode === 'map'
                            ? 'bg-guinea-green text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        <Icons.Map className="w-4 h-4" />
                        Mapa
                    </button>
                    <button
                        onClick={() => { setViewMode('table'); setSelectedSchool(null); }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${viewMode === 'table'
                            ? 'bg-guinea-green text-white shadow-sm'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                            }`}
                    >
                        <Icons.Report className="w-4 h-4" />
                        Tabla
                    </button>
                </div>
            </div>

            <div className="flex h-[calc(100vh-12rem)] gap-4">
                {viewMode === 'map' ? (
                    <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative z-0">
                        <MapContainer
                            center={mapCenter}
                            zoom={defaultZoom}
                            zoomControl={false}
                            scrollWheelZoom={true}
                            className="h-full w-full"
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />
                            <ZoomControl position="bottomright" />

                            {SCHOOL_LOCATIONS.map((school) => (
                                <Marker
                                    key={school.id}
                                    position={[school.lat, school.lng]}
                                    icon={createCustomIcon(school.status)}
                                    eventHandlers={{
                                        click: () => setSelectedSchool(school),
                                    }}
                                >
                                </Marker>
                            ))}
                        </MapContainer>

                        {/* Legend Overlay */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-md border border-gray-100 z-[1000] text-xs pointer-events-none">
                            <h4 className="font-bold mb-2 text-slate-700">Estado de Centros</h4>
                            <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-guinea-blue"></div>
                                    <span>Activo / Sincronizado</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-guinea-red"></div>
                                    <span>Alerta / Fraude Detectado</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                                    <span>Offline / Sin Conexión</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                        <div className="overflow-y-auto flex-1">
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-gray-200 sticky top-0 z-10">
                                    <tr>
                                        <th className="px-6 py-4">Centro Educativo</th>
                                        <th className="px-6 py-4">Distrito</th>
                                        <th className="px-6 py-4">Director/a</th>
                                        <th className="px-6 py-4 text-right">Alumnos</th>
                                        <th className="px-6 py-4">Estado</th>
                                        <th className="px-6 py-4 text-center">Nivel</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {SCHOOL_LOCATIONS.map((school) => (
                                        <tr
                                            key={school.id}
                                            onClick={() => setSelectedSchool(school)}
                                            className={`border-b last:border-0 hover:bg-slate-50 transition-colors cursor-pointer ${selectedSchool?.id === school.id ? 'bg-guinea-blue/5' : ''}`}
                                        >
                                            <td className="px-6 py-4 font-medium text-slate-800">
                                                {school.name}
                                                {school.code && <div className="text-[10px] text-slate-400 font-mono mt-0.5">{school.code}</div>}
                                            </td>
                                            <td className="px-6 py-4">{school.district}</td>
                                            <td className="px-6 py-4 text-slate-600">{school.directorName}</td>
                                            <td className="px-6 py-4 text-right font-medium">{school.studentsCount}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${school.status === 'active' ? 'bg-green-100 text-green-800' :
                                                    school.status === 'alert' ? 'bg-red-100 text-red-800' :
                                                        'bg-slate-100 text-slate-800'
                                                    }`}>
                                                    {school.status === 'active' && 'Activo'}
                                                    {school.status === 'alert' && 'Alerta'}
                                                    {school.status === 'offline' && 'Offline'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-semibold">
                                                    {school.level}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {selectedSchool && renderDetailsSidebar()}
            </div>
        </div>
    );
};
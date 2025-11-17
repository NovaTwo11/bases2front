"use client";
import React, { useState, useEffect } from 'react';
import { useApi } from '../../../src/hooks/useApi';
import { reportService } from '../../../src/api/reportService';
import { LoadingSpinner } from '../../../src/hooks/LoadingSpinner'; // Ajusta la ruta si es necesario
import { ErrorAlert } from '../../../src/hooks/ErrorAlert'; // Ajusta la ruta si es necesario
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Data de ejemplo (esto vendría de tu API)
const MOCK_DATA = [
    { name: 'Sin Riesgo', value: 400 },
    { name: 'Riesgo 1', value: 78 },
    { name: 'Riesgo 2', value: 50 },
    { name: 'Riesgo 3', value: 32 },
    { name: 'Riesgo 4', value: 15 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#F44336'];

const RiskByPeriodReport: React.FC = () => {
    // const { data, loading, error, execute } = useApi();

    // useEffect(() => {
    //   // execute(() => reportService.getRiskByPeriod({ periodId: '2024-1' }));
    // }, [execute]);

    // --- Usando data mockeada por ahora ---
    const data = MOCK_DATA;
    const loading = false;
    const error = null;
    // --- Fin de la data mockeada ---

    return (
        <div>
            <h1 className="mb-6 text-3xl font-bold text-slate-900">Reporte: Riesgo por Periodo</h1>

            {/* TODO: Añadir filtros para periodo, programa y sede aquí */}

            {error && <ErrorAlert message={error} />}

            <div className="rounded-lg bg-white p-6 shadow">
                <h2 className="mb-4 text-xl font-semibold text-slate-900">Distribución de Riesgo Académico</h2>
                {loading ? (
                    <LoadingSpinner />
                ) : (
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                                    outerRadius={150}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RiskByPeriodReport;


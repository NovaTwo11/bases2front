import { NextResponse } from 'next/server';

const DEMO_USERS = {
    'student@uni.edu': { id: 's1', nombre: 'Estudiante Demo', rol: 'student' },
    'teacher@uni.edu': { id: 't1', nombre: 'Profesor Demo', rol: 'teacher' },
    'admin@uni.edu': { id: 'a1', nombre: 'Admin Demo', rol: 'admin' },
};

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        // Lógica de autenticación simulada
        // @ts-ignore
        const user = DEMO_USERS[email];

        if (user && password === 'pass123') {
            // Éxito: devuelve el usuario y un token falso
            return NextResponse.json({
                user: user,
                token: 'mock-jwt-token-for-demo-purposes',
            });
        } else {
            // Falla: credenciales incorrectas
            return NextResponse.json(
                { message: 'Email o contraseña incorrectos' },
                { status: 401 } // 401 Unauthorized
            );
        }
    } catch (error) {
        return NextResponse.json(
            { message: 'Un error ocurrió en el servidor' },
            { status: 500 }
        );
    }
}
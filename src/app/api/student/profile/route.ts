import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// For a simple prototype, we'll store data in a JSON file
const DB_PATH = path.join(process.cwd(), 'data', 'students.json');

// Helper to read DB
function readDb() {
    if (!fs.existsSync(DB_PATH)) {
        return [];
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
}

// Helper to write DB
function writeDb(data: any[]) {
    // Ensure directory exists
    const dir = path.dirname(DB_PATH);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
            firstName,
            lastName,
            email,
            password,
            linkedin,
            github,
            skills,
            projects,
            experience,
            coverLetter
        } = body;

        // Validate
        if (!email || !firstName || !lastName || !password) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const students = readDb();

        if (students.find((s: any) => s.email === email)) {
            return NextResponse.json(
                { error: 'Email already registered' },
                { status: 400 }
            );
        }

        const newStudent = {
            id: Date.now(),
            firstName,
            lastName,
            email,
            password, // In prod, hash this!
            linkedin,
            github,
            skills,
            projects,
            experience,
            coverLetter,
            createdAt: new Date().toISOString(),
            role: 'student'
        };

        students.push(newStudent);
        writeDb(students);

        const response = NextResponse.json({ success: true, student: newStudent }, { status: 201 });
        // Set cookie for auto-login
        response.cookies.set('auth_role', 'student', { path: '/', maxAge: 86400, sameSite: 'lax' });
        response.cookies.set('auth_email', email, { path: '/', maxAge: 86400, sameSite: 'lax' });
        return response;

    } catch (error) {
        console.error('Database Error:', error);
        return NextResponse.json(
            { error: 'Failed to create profile' },
            { status: 500 }
        );
    }
}

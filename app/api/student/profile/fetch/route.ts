import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { cookies } from 'next/headers';

const DB_PATH = path.join(process.cwd(), 'data', 'students.json');

function readDb() {
    if (!fs.existsSync(DB_PATH)) return [];
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

export async function GET() {
    try {
        const cookieStore = await cookies();
        const email = cookieStore.get('auth_email')?.value;

        if (!email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const students = readDb();
        const student = students.find((s: any) => s.email === email);

        if (!student) {
            return NextResponse.json({ error: 'Student not found' }, { status: 404 });
        }

        // Don't send the password back
        const { password, ...safeUser } = student;
        return NextResponse.json({ user: safeUser });
    } catch (error) {
        console.error('Fetch Profile Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

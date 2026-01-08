import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'students.json');

function readDb() {
    if (!fs.existsSync(DB_PATH)) return [];
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const students = readDb();
        const student = students.find((s: any) => s.id.toString() === id);

        if (!student) {
            return NextResponse.json({ error: 'Student not found' }, { status: 404 });
        }

        // Don't send the password back
        const { password, ...safeUser } = student;
        return NextResponse.json({ user: safeUser });
    } catch (error) {
        console.error('Fetch Profile By ID Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

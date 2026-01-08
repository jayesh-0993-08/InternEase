import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { cookies } from 'next/headers';

const DB_PATH = path.join(process.cwd(), 'data', 'students.json');

function readDb() {
    if (!fs.existsSync(DB_PATH)) return [];
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
}

function writeDb(data: any[]) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export async function PATCH(request: Request) {
    try {
        const cookieStore = await cookies();
        const email = cookieStore.get('auth_email')?.value;

        if (!email) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const students = readDb();
        const studentIndex = students.findIndex((s: any) => s.email === email);

        if (studentIndex === -1) {
            return NextResponse.json({ error: 'Student not found' }, { status: 404 });
        }

        // Specifically check for username (user id) uniqueness if being changed
        if (body.username && body.username !== students[studentIndex].username) {
            const usernameExists = students.some((s: any) => s.username === body.username);
            if (usernameExists) {
                return NextResponse.json({ error: 'Username already taken' }, { status: 400 });
            }
        }

        // Update fields
        students[studentIndex] = {
            ...students[studentIndex],
            ...body,
            updatedAt: new Date().toISOString()
        };

        writeDb(students);

        return NextResponse.json({ success: true, user: students[studentIndex] });
    } catch (error) {
        console.error('Update Profile Error:', error);
        return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
    }
}

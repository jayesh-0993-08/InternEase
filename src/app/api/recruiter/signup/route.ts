import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'recruiters.json');

function readDb() {
    if (!fs.existsSync(DB_PATH)) {
        return [];
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
}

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
            name,
            email,
            mobile,
            companyName,
            jobTitle,
            jobDescription,
            password
        } = body;

        if (!email || !password || !name || !companyName) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        const recruiters = readDb();

        if (recruiters.find((r: any) => r.email === email)) {
            return NextResponse.json(
                { error: 'Email already registered' },
                { status: 400 }
            );
        }

        const newRecruiter = {
            id: Date.now(),
            name,
            email,
            mobile,
            companyName,
            password, // In prod, hash this!
            jobs: [
                {
                    id: Date.now() + 1,
                    title: jobTitle,
                    description: jobDescription,
                    postedAt: new Date().toISOString()
                }
            ],
            createdAt: new Date().toISOString(),
            role: 'recruiter'
        };

        recruiters.push(newRecruiter);
        // Create success response with cookies
        const response = NextResponse.json({ success: true, recruiter: newRecruiter }, { status: 201 });
        response.cookies.set('auth_role', 'recruiter', { path: '/', maxAge: 86400, sameSite: 'lax' });
        response.cookies.set('auth_email', email, { path: '/', maxAge: 86400, sameSite: 'lax' });

        return response;

    } catch (error) {
        console.error('Database Error:', error);
        return NextResponse.json(
            { error: 'Failed to create recruiter profile' },
            { status: 500 }
        );
    }
}

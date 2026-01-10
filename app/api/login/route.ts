import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function readJsonFile(filename: string) {
    const filePath = path.join(process.cwd(), 'data', filename);
    if (!fs.existsSync(filePath)) return [];
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export async function POST(request: Request) {
    try {
        const { email, password, isSocial, provider } = await request.json();

        // Handle Social Login Mock
        if (isSocial) {
            // Return a mock student for demo purposes
            const mockSocialUser = {
                name: `${provider} User`,
                email: email || `demo.${provider.toLowerCase()}@example.com`,
                firstName: provider,
                lastName: 'User',
                role: 'student'
            };

            const response = NextResponse.json({ success: true, user: mockSocialUser, role: 'student' });
            response.cookies.set('auth_role', 'student', { path: '/', maxAge: 86400, sameSite: 'lax' });
            response.cookies.set('auth_email', mockSocialUser.email, { path: '/', maxAge: 86400, sameSite: 'lax' });
            return response;
        }

        if (!email || !password) {
            return NextResponse.json({ error: 'Missing credentials' }, { status: 400 });
        }

        // Check Students
        const students = readJsonFile('students.json');
        const student = students.find((s: any) => s.email === email && s.password === password);

        if (student) {
            const response = NextResponse.json({ success: true, user: student, role: 'student' });
            response.cookies.set('auth_role', 'student', { path: '/', maxAge: 86400, sameSite: 'lax' });
            response.cookies.set('auth_email', student.email, { path: '/', maxAge: 86400, sameSite: 'lax' });
            return response;
        }

        // Check Recruiters
        const recruiters = readJsonFile('recruiters.json');
        const recruiter = recruiters.find((r: any) => r.email === email && r.password === password);

        if (recruiter) {
            const response = NextResponse.json({ success: true, user: recruiter, role: 'recruiter' });
            response.cookies.set('auth_role', 'recruiter', { path: '/', maxAge: 86400, sameSite: 'lax' });
            response.cookies.set('auth_email', recruiter.email, { path: '/', maxAge: 86400, sameSite: 'lax' });
            return response;
        }

        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

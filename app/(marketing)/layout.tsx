import { Navbar } from '@/components/layout/Navbar';

export default function MarketingLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            <main style={{ paddingTop: '80px', minHeight: '100vh' }}>
                {children}
            </main>
        </>
    );
}

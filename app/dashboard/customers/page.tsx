import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'customers',
    description: 'List of customers registered in the Acme Dashboard.',
    keywords: ["customers", "dashboard", "acme", "client list"],
    robot: { index: true, follow: true, },
};

export default function Page() {
    return <p>Customers Page</p>;
}
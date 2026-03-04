import { redirect } from 'next/navigation';

export default function Home() {
  // In a real app, check auth here. For now, redirect to login.
  redirect('/login');
}
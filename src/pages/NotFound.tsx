import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
export default function NotFound(){return <main className="not-found"><Leaf size={42}/><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>This page isn’t here.</h1><p>The page may have moved or the address may be incorrect.</p><Link className="button button-primary" to="/">Return to homepage</Link></main>;}
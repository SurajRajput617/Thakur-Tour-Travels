import type { Metadata } from "next";
import { LoginForm } from "@/components/AdminPanels";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default function AdminLogin() {
  return (<><PageHead title="Admin login" /><section className="section" style={{ paddingTop: 0 }}><div className="wrap" style={{ maxWidth: 420 }}><LoginForm /></div></section></>);
}

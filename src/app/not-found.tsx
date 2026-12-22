import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Button, Eyebrow, Giant, ui } from "@/components/ui";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Eyebrow>404</Eyebrow>
          <Giant size="long">Not found</Giant>
          <p className={ui.muted}>This page does not exist.</p>
          <div className={ui.buttons}>
            <Button href="/" primary>
              Back home
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Bio, Btn, Hello, Title, ui } from "@/components/ui";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className={ui.wrap}>
        <section className={ui.pageHead}>
          <Hello>404</Hello>
          <Title>Not found</Title>
          <Bio>This page does not exist.</Bio>
          <div className={ui.links}>
            <Btn href="/" main>
              Back home
            </Btn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

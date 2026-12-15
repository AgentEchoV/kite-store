import { Header } from "@/components/Header";
import { LinkButton, Title, Wrap } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="min-h-[60vh] pt-10 md:pt-14">
        <Wrap>
          <Title>This one got away</Title>
          <p className="mt-4 text-lg">There is no page at this address.</p>
          <LinkButton href="/shop/" className="mt-7">All kites</LinkButton>
        </Wrap>
      </main>
    </>
  );
}

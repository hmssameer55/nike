import {
  Hero,
  PopularProducts,
  SuperQuality,
  Services,
  SpecialOffers,
  Subscribe,
  CustomerReviews,
} from "@/components/sections";

export default function Home() {
  return (
    <main className="relative">
      <section className="xl:padding-l wide:padding-r padding-b" id="home">
        <Hero />
      </section>
      <section className="padding" id="products">
        <PopularProducts />
      </section>
      <section className="padding" id="about-us">
        <SuperQuality />
      </section>
      <section className="padding-x py-10">
        <Services />
      </section>
      <section className="padding">
        <SpecialOffers />
      </section>
      <section className="padding bg-pale-blue">
        <CustomerReviews />
      </section>
      <section className="padding" id="contact-us">
        <Subscribe />
      </section>
    </main>
  );
}

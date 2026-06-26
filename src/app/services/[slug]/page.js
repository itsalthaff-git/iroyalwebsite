import Service from './service';

export async function generateStaticParams() {
  const services = await import('../data/services.json');
  const params = [];

  services.default.forEach((service) => {
    service.treatments.forEach((treatment) => {
      params.push({ slug: treatment.slug });
    });
  });

  return params;
}

export default function Page({ params }) {
  return <Service slug={params.slug} />;
}

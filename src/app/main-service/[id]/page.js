import MainServicePage from './main-service';

export async function generateStaticParams() {
  const services = await import('../../services/data/services.json');
  const params = services.default.map((service) => ({ id: service.id }));

  return params;
}

export default function Page({ params }) {
  return <MainServicePage id={params.id} />;
}

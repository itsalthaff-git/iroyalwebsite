import Package from './package';

export async function generateStaticParams() {
  const packages = await import('../data/packages.json');
  const params = [];

  packages.default.forEach((pkg) => {
    params.push({ slug: pkg.slug });
  });

  return params;
}

export default function Page({ params }) {
  return <Package slug={params.slug} />;
}

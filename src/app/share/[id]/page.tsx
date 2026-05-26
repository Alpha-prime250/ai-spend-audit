type Props = {
  params: {
    id: string;
  };
};

export default function SharePage({ params }: Props) {
  return (
    <main>
      <h1>Share ID: {params.id}</h1>
    </main>
  );
}
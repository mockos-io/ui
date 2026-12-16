export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;

  return (
    <main className="p-10">
      <h1 className="text-(--primary-color) text-3xl">{projectId}</h1>
    </main>
  );
}

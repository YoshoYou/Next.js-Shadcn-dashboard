
type PageProps={
  params:Promise<{id:any}>
}
export default async function Page({params}:PageProps) {
    const {id}=await params;

  return <div>{id}</div>;
}


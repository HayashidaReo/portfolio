import { useLocation } from "react-router";
export function Meta({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  const title = name + " | 林田 怜大";
  const { pathname } = useLocation();
  const origin = import.meta.env.VITE_SITE_URL;
  const url = origin && new URL(pathname, origin).href;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      {url && (
        <>
          <link rel="canonical" href={url} />
          <meta property="og:url" content={url} />
        </>
      )}
    </>
  );
}

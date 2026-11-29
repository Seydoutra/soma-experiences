import SomaSite from "@/components/soma-site";
import { SITE } from "@/lib/site";

const VIBES_HOME = "/fr/vibes/";

export default function Home() {
  if (SITE === "vibes") {
    return (
      <>
        <meta httpEquiv="refresh" content={`0; url=${VIBES_HOME}`} />
        <link rel="canonical" href={VIBES_HOME} />
        <p style={{ padding: "2rem", textAlign: "center" }}><a href={VIBES_HOME}>VIBES by SŌMA</a></p>
      </>
    );
  }
  return <SomaSite />;
}

import Navbar from "./Navbar";
import Hero from "./Hero";
import Seo from "./Seo";

const Landing = () => {
  return (
    <>
      <Seo
        title="TaskFlow"
        description="TaskFlow is a private, user-specific task workspace with progress tracking, productivity stats, and fast task management."
        path="/"
      />
      <Navbar />
      <Hero />
    </>
  );
};

export default Landing;

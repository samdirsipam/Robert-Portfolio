import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

// ✅ Import your local images (place these inside: src/assets/)
import thumb1 from "../assets/thumb1.png";
import thumb2 from "../assets/thumb2.png";
import thumb3 from "../assets/thumb3.png";
import thumb4 from "../assets/thumb4.jpg";

const Portfolio = () => {
  const categories = ["All", "Ads", "Short Films", "YouTube Edits"];
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const projects = [
    {
      id: 1,
      title: "KONA BAY - Product Ad",
      category: "Ads",
      thumbnail: thumb1,
      duration: "5:38",
      videoUrl: "https://www.youtube.com/embed/aqEhnWtz24c",
    },
    {
      id: 2,
      title: "BITS PHILANI SAP",
      category: "Short Films",
      thumbnail: thumb2,
      duration: "2:51",
      videoUrl: "https://www.youtube.com/embed/zYV3SBwNO84",
    },
    {
      id: 3,
      title: "Program Overview - Data Science",
      category: "YouTube Edits",
      thumbnail: thumb3,
      duration: "7:09",
      videoUrl:
        "https://drive.google.com/file/d/1AxM7P-8ocWKNdd3vm4nbOwcBkuZLjOBK/preview",
    },
    {
      id: 4,
      title: "Good Friday Song",
      category: "YouTube Edits",
      thumbnail: thumb4,
      duration: "7:09",
      videoUrl: "https://www.youtube.com/embed/QhH41RIPekk",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore my diverse range of projects across different genres and formats.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "bg-gradient-accent hover:shadow-glow"
                  : "border-border hover:border-primary"
              }
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              onClick={() => setSelectedVideo(project.videoUrl)}
              className="group relative overflow-hidden cursor-pointer bg-gradient-card border-border hover:border-primary transition-all hover:shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform">
                    <Play className="h-8 w-8 text-background fill-background" />
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
                  {project.duration}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold mb-1">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {project.category}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-11/12 md:w-3/4 lg:w-1/2"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={selectedVideo}
              className="w-full aspect-video rounded-lg"
              allowFullScreen
              title="Portfolio Video"
            ></iframe>
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute top-2 right-2 text-white text-3xl hover:text-primary"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;

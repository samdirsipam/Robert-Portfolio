import { Card } from "@/components/ui/card";
import aboutImage from "@/assets/about-image.jpeg";

const About = () => {
  const skills = [
    "Adobe Premiere Pro",
    "After Effects",
    "Color Grading",
    "Motion Graphics",
    "Sound Design",
  ];

  return (
    <section id="about" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <img
              src={aboutImage}
              alt="Professional editing workspace"
              className="rounded-lg shadow-card w-full h-[500px] object-cover"
            />
          </div>

          <div className="space-y-6 animate-fade-in-up">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              About <span className="text-primary">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
               With over 2 years of experience in video editing, I specialize in crafting
  visually engaging and emotionally driven stories through seamless editing and
  creative storytelling. My goal is to turn ordinary footage into captivating
  visuals that resonate with audiences.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From commercial ads to short films, music videos to corporate content, I bring
              technical expertise and creative vision to every project. My meticulous
              attention to detail and commitment to excellence ensures each frame tells
              the story perfectly.
            </p>

            <div className="pt-4">
              <h3 className="font-display text-2xl font-bold mb-4">
                Technical Proficiency
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {skills.map((skill) => (
                  <Card
                    key={skill}
                    className="p-4 bg-gradient-card border-border hover:border-primary transition-all hover:shadow-glow"
                  >
                    <p className="text-sm font-medium text-center">{skill}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
